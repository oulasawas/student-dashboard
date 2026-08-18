import { Router, Request, Response } from 'express'
import { Homework } from '../models/Homework'

const router = Router()

// GET /api/homework/:studentId
router.get('/:studentId', async (req: Request, res: Response) => {
  try {
    const homework = await Homework.find({ studentId: req.params.studentId }).sort({ createdAt: -1 })
    res.json(homework)
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch homework' })
  }
})

// GET /api/homework (all)
router.get('/', async (_req: Request, res: Response) => {
  try {
    const homework = await Homework.find().populate('studentId', 'name email grade').sort({ createdAt: -1 })
    res.json(homework)
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch homework' })
  }
})

export default router
