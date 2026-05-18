import mongoose, { Document, Schema } from 'mongoose';

export interface IReport extends Document {
  name: string;
  email: string;
  site: string;
  department: string;
  message: string;
  language: 'en' | 'ar';
  timestamp: Date;
  file?: {
    name: string;
    data: Buffer;
    contentType: string;
    size: number;
  };
}

const ReportSchema = new Schema<IReport>({
  name:       { type: String, required: true, default: 'Anonymous' },
  email:      { type: String, default: 'Anonymous' },
  site:       { type: String, required: true },
  department: { type: String, default: 'Anonymous' },
  message:    { type: String, required: true },
  language:   { type: String, enum: ['en', 'ar'], default: 'en' },
  timestamp:  { type: Date, default: Date.now },
  file: {
    name:        String,
    data:        Buffer,
    contentType: String,
    size:        Number,
  },
});

export default mongoose.model<IReport>('Report', ReportSchema);
