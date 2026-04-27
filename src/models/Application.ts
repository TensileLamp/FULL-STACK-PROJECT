import mongoose, { Schema, model, models } from 'mongoose';

const ApplicationSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  eventId: { type: Schema.Types.ObjectId, ref: 'Event', required: true },
  roleId: { type: Schema.Types.ObjectId, required: true }, // References a role within the event's roles array
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'approved' }, // Instant confirmation as per requirements
}, { timestamps: true });

const Application = models.Application || model('Application', ApplicationSchema);

export default Application;
