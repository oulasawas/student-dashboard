import React, { createContext, useContext, useEffect, useReducer } from 'react'
import { Assignment } from '../types'
import { dummyAssignments } from '../data/dummyAssignments'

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
    try {
      const raw = localStorage.getItem('assignments')
      if (raw) {
        const parsed = JSON.parse(raw)
        // if parsed is a non-empty array, load it; otherwise seed dummy data
        if (Array.isArray(parsed) && parsed.length > 0) {
          dispatch({ type: 'load', payload: parsed })
        } else {
          dispatch({ type: 'load', payload: dummyAssignments })
          localStorage.setItem('assignments', JSON.stringify(dummyAssignments))
        }
      } else {
        dispatch({ type: 'load', payload: dummyAssignments })
        localStorage.setItem('assignments', JSON.stringify(dummyAssignments))
      }
    } catch (err) {
      // on parse error, seed fresh data
      console.error('Failed to read assignments from localStorage, seeding dummy data', err)
      dispatch({ type: 'load', payload: dummyAssignments })
      localStorage.setItem('assignments', JSON.stringify(dummyAssignments))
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
