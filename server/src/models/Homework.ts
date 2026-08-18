import mongoose, { Schema, Document, Types } from 'mongoose'

export interface IHomework extends Document {
  studentId: Types.ObjectId
  fileName: string
  completionStatus: 'pending' | 'submitted' | 'graded'
}

const HomeworkSchema = new Schema<IHomework>(
  {
    studentId: { type: Schema.Types.ObjectId, ref: 'Student', required: true },
    fileName: { type: String, required: true },
    completionStatus: {
      type: String,
      enum: ['pending', 'submitted', 'graded'],
      default: 'pending',
    },
  },
  { timestamps: true }
)

export const Homework = mongoose.model<IHomework>('Homework', HomeworkSchema)
