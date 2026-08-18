import React, { useState } from 'react'
import { useAssignments } from '../../store/assignments'

export default function UploadForm({ id }: { id: string }) {
  const { dispatch } = useAssignments()
  const [fileName, setFileName] = useState<string | null>(null)

  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]
    if (!f) return
    setFileName(f.name)
    // simulate upload and dispatch
    setTimeout(() => {
      dispatch({ type: 'submit', payload: { id, fileName: f.name } })
    }, 600)
  }

  return (
    <div style={{marginTop:12}}>
      <label style={{display:'inline-block',background:'#ffefd6',padding:'8px 12px',borderRadius:8,cursor:'pointer'}}>
        Upload Solution
        <input style={{display:'none'}} type="file" onChange={onFile} />
      </label>
      {fileName && <div style={{marginTop:8,fontSize:13}}>Ready: {fileName}</div>}
    </div>
  )
}
