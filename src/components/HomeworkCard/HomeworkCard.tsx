import React from 'react'
import { Assignment } from '../../types'
import { formatDate } from '../../utils/formatDate'
import UploadForm from '../UploadForm/UploadForm'

export default function HomeworkCard({ assignment }: { assignment: Assignment }) {
  return (
    <article style={{background:'#fff',padding:16,borderRadius:12,boxShadow:'0 6px 18px rgba(0,0,0,0.06)'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <h3 style={{margin:0}}>{assignment.title}</h3>
        <div style={{color:'#666',fontSize:12}}>{formatDate(assignment.dueDate)}</div>
      </div>
      <p style={{color:'#444'}}>{assignment.statement}</p>
      {assignment.submitted ? (
        <div style={{marginTop:8,color:'green'}}>Submitted: {assignment.submissionFileName}</div>
      ) : (
        <UploadForm id={assignment.id} />
      )}
    </article>
  )
}
