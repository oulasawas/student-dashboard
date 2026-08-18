import mongoose from 'mongoose'
import dotenv from 'dotenv'
import { Student } from '../models/Student'
import { Homework } from '../models/Homework'

dotenv.config()

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/student-dashboard'

const students = [
  { name: 'Alice Johnson', email: 'alice@school.edu', grade: 'A' },
  { name: 'Bob Martinez', email: 'bob@school.edu', grade: 'B+' },
  { name: 'Carol Lee', email: 'carol@school.edu', grade: 'A-' },
]

const homeworkTemplates = [
  { fileName: 'math_dino_counting.pdf', completionStatus: 'graded' as const },
  { fileName: 'science_lava_lamp.pdf', completionStatus: 'submitted' as const },
  { fileName: 'art_rocket_sticker.png', completionStatus: 'graded' as const },
  { fileName: 'reading_fairy_tale.docx', completionStatus: 'pending' as const },
  { fileName: 'coding_friendly_bot.pdf', completionStatus: 'submitted' as const },
]

async function seed() {
  await mongoose.connect(MONGO_URI)
  console.log('Connected to MongoDB')

  await Student.deleteMany({})
  await Homework.deleteMany({})

  for (const studentData of students) {
    const student = await Student.create(studentData)
    console.log(`Created student: ${student.name} (${student._id})`)

    for (const hw of homeworkTemplates) {
      await Homework.create({ studentId: student._id, ...hw })
    }
    console.log(`  Seeded ${homeworkTemplates.length} homework entries`)
  }

  console.log('Seed complete')
  await mongoose.disconnect()
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})
