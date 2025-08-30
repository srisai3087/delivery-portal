import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  applicantName: { type: String },
  phone: { type: String },
  address: { type: String },
  hub: { type: String },
  deliveryBoy: { type: String },
  status: { type: String, enum: ['pending','approved','rejected'], default: 'pending' },
  attachments: [{ type: String }]
}, { timestamps: true });

export default mongoose.model('Application', applicationSchema);
