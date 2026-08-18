import React from 'react'
import { useAssignments } from '../../store/assignments'
import HomeworkCard from '../HomeworkCard/HomeworkCard'

export default function Dashboard() {
  const { state } = useAssignments()
    console.log(state)
  return (
    <section style={{padding:'24px 0'}}>
      <h2 style={{margin:'0 0 12px'}}>Your Upcoming Homework</h2>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:16}}>
        {state.assignments.map(a => (
          <HomeworkCard key={a.id} assignment={a} />
        ))}
      </div>
    </section>
  )
}
