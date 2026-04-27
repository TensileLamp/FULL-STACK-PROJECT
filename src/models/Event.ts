import mongoose, { Schema, model, models } from 'mongoose';

const RoleSchema = new Schema({
  roleName: { type: String, required: true },
  maxSlots: { type: Number, required: true },
  filledSlots: { type: Number, default: 0 },
});

const EventSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  date: { type: Date, required: true },
  location: { type: String, required: true },
  createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  roles: [RoleSchema],
}, { timestamps: true });

const Event = models.Event || model('Event', EventSchema);

export default Event;
