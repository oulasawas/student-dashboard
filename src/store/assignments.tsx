import React, { createContext, useContext, useEffect, useReducer } from 'react'
import { Assignment } from '../types'

type State = { assignments: Assignment[] }

type Action =
  | { type: 'load'; payload: Assignment[] }
  | { type: 'submit'; payload: { id: string; fileName: string } }

const initial: State = { assignments: [] }

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'load':
      return { assignments: action.payload }
    case 'submit':
      return {
        assignments: state.assignments.map(a =>
          a.id === action.payload.id
            ? { ...a, submitted: true, submissionFileName: action.payload.fileName }
            : a
        ),
      }
    default:
      return state
  }
}

const ctx = createContext<{
  state: State
  dispatch: React.Dispatch<Action>
} | null>(null)

export function AssignmentsProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initial)

  useEffect(() => {
    const raw = localStorage.getItem('assignments')
    if (raw) dispatch({ type: 'load', payload: JSON.parse(raw) })
    else {
      // seed with fun sample assignments
      const seed: Assignment[] = [
        {
          id: 'a1',
          title: 'Math: Dino Counting',
          dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 2).toISOString(),
          statement: 'Count the number of dinosaurs in the picture and write down the answer.',
        },
        {
          id: 'a2',
          title: 'Science: Lava Lamp Report',
          dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 5).toISOString(),
          statement: 'Create a mini lava lamp and describe what happens when you shake it.',
        },
        {
          id: 'a3',
          title: 'Art: Rocket Sticker',
          dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 1).toISOString(),
          statement: 'Design a rocket and paste a photo of it here.',
        },
      ]
      dispatch({ type: 'load', payload: seed })
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('assignments', JSON.stringify(state.assignments))
  }, [state.assignments])

  return <ctx.Provider value={{ state, dispatch }}>{children}</ctx.Provider>
}

export function useAssignments() {
  const c = useContext(ctx)
  if (!c) throw new Error('useAssignments must be used inside provider')
  return c
}
