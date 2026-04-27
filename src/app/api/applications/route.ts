import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Application from '@/models/Application';
import Event from '@/models/Event';
import { getCurrentUser } from '@/lib/auth';
import mongoose from 'mongoose';

export async function GET(req: Request) {
  try {
    const session = await getCurrentUser();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    const { searchParams } = new URL(req.url);
    const eventId = searchParams.get('eventId');
    
    let filter: any = {};
    
    if (session.role === 'admin') {
      const adminEvents = await Event.find({ createdBy: session.userId }).select('_id');
      const adminEventIds = adminEvents.map(e => e._id);
      
      if (eventId) {
        if (adminEventIds.some(id => id.toString() === eventId)) {
          filter.eventId = eventId;
        } else {
          return NextResponse.json({ applications: [] });
        }
      } else {
        filter.eventId = { $in: adminEventIds };
      }
    } else {
      filter.userId = session.userId;
      // Students can only see their own applications
    }

    const applications = await Application.find(filter)
      .populate('userId', 'name email')
      .populate('eventId', 'title date location')
      .sort({ createdAt: -1 });

    return NextResponse.json({ applications });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const session = await connectDB(); // Ensure DB is connected
  const mongoSession = await mongoose.startSession();
  mongoSession.startTransaction();

  try {
    const currentUser = await getCurrentUser();
    if (!currentUser || currentUser.role !== 'student') {
      return NextResponse.json({ error: 'Only students can apply' }, { status: 401 });
    }

    const { eventId, roleId } = await req.json();

    if (!eventId || !roleId) {
      return NextResponse.json({ error: 'Missing eventId or roleId' }, { status: 400 });
    }

    // Check if already applied
    const existingApplication = await Application.findOne({
      userId: currentUser.userId,
      eventId,
      roleId
    }).session(mongoSession);

    if (existingApplication) {
      await mongoSession.abortTransaction();
      return NextResponse.json({ error: 'You have already applied for this role' }, { status: 400 });
    }

    // Find the event and role, and check slots
    const event = await Event.findById(eventId).session(mongoSession);
    if (!event) {
      await mongoSession.abortTransaction();
      return NextResponse.json({ error: 'Event not found' }, { status: 404 });
    }

    const roleIndex = event.roles.findIndex((r: any) => r._id.toString() === roleId);
    if (roleIndex === -1) {
      await mongoSession.abortTransaction();
      return NextResponse.json({ error: 'Role not found' }, { status: 404 });
    }

    const role = event.roles[roleIndex];
    if (role.filledSlots >= role.maxSlots) {
      await mongoSession.abortTransaction();
      return NextResponse.json({ error: 'No slots available for this role' }, { status: 400 });
    }

    // Atomically increment filledSlots
    event.roles[roleIndex].filledSlots += 1;
    await event.save({ session: mongoSession });

    // Create application
    const application = await Application.create([{
      userId: currentUser.userId,
      eventId,
      roleId,
      status: 'approved'
    }], { session: mongoSession });

    await mongoSession.commitTransaction();
    return NextResponse.json({ message: 'Application successful', application: application[0] }, { status: 201 });

  } catch (error: any) {
    await mongoSession.abortTransaction();
    console.error('Application error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  } finally {
    mongoSession.endSession();
  }
}
