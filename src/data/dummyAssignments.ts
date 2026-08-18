import { Assignment } from '../types'

export const dummyAssignments: Assignment[] = [
  {
    id: 'a1',
    title: 'Math: Dino Counting',
    dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 2).toISOString(),
    statement: 'Count the number of dinosaurs in the picture and write down the answer. Try to find the hidden T-Rex!',
  },
  {
    id: 'a2',
    title: 'Science: Lava Lamp Report',
    dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 5).toISOString(),
    statement: 'Create a mini lava lamp and describe what happens when you shake it. Take a photo or short video.',
  },
  {
    id: 'a3',
    title: 'Art: Rocket Sticker',
    dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 1).toISOString(),
    statement: 'Design a rocket and paste a photo of it here. Use bright colors and sparkles!',
  },
  {
    id: 'a4',
    title: 'Reading: Fairy Tale Summary',
    dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7).toISOString(),
    statement: 'Read a short fairy tale and write a 3-sentence summary. What did you like most?',
  },
  {
    id: 'a5',
    title: 'Coding: Friendly Bot',
    dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 3).toISOString(),
    statement: 'Sketch a simple chatbot conversation on paper or in a doc. What should it say to cheer someone up?',
  },
]
