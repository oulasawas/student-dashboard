import mongoose, { Schema, Document } from 'mongoose'

export interface IStudent extends Document {
  name: string
  email: string
  grade: string
}

const StudentSchema = new Schema<IStudent>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    grade: { type: String, required: true },
  },
  { timestamps: true }
)

export const Student = mongoose.model<IStudent>('Student', StudentSchema)
