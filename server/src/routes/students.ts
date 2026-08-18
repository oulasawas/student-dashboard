import { Router, Request, Response } from 'express'
import { Student } from '../models/Student'

const router = Router()

// GET /api/students
router.get('/', async (_req: Request, res: Response) => {
  try {
    const students = await Student.find().sort({ name: 1 })
    res.json(students)
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch students' })
  }
})

// GET /api/students/:id
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const student = await Student.findById(req.params.id)
    if (!student) {
      return res.status(404).json({ message: 'Student not found' })
    }
    res.json(student)
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch student' })
  }
})

export default router
