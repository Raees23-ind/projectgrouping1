import React, { useState } from 'react'
import axios from 'axios'
import { API_URL } from '../api'

export default function SubmitProject(){
  const [title,setTitle] = useState('')
  const [description,setDescription] = useState('')
  const [technologies,setTechnologies] = useState('')
  const [videoFile,setVideoFile] = useState(null)
  const [message,setMessage] = useState('')

  const submit = async (e) =>{
    e.preventDefault()
    if(!title || !description || !technologies){
      setMessage('Please fill all required fields')
      return
    }
    const formData = new FormData()
    formData.append('title', title)
    formData.append('description', description)
    formData.append('technologies', technologies)
    if(videoFile) formData.append('video', videoFile)

    try{
      const res = await axios.post(`${API_URL}/projects/`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      setMessage('Project submitted successfully!')
      setTitle('')
      setDescription('')
      setTechnologies('')
      setVideoFile(null)
    }catch(err){
      console.error(err)
      setMessage('Submission failed. See console for details')
    }
  }

  return (
    <div className="container">
      <h2>Submit Project</h2>
      <form onSubmit={submit} encType="multipart/form-data">
        <div className="form-row">
          <label>Title *</label>
          <input type="text" value={title} onChange={e => setTitle(e.target.value)} required />
        </div>
        <div className="form-row">
          <label>Description *</label>
          <textarea rows={5} value={description} onChange={e => setDescription(e.target.value)} required />
        </div>
        <div className="form-row">
          <label>Technologies Used * (comma separated)</label>
          <input type="text" value={technologies} onChange={e => setTechnologies(e.target.value)} required />
        </div>
        <div className="form-row">
          <label>Video (MP4) - optional</label>
          <input type="file" accept="video/mp4" onChange={e => setVideoFile(e.target.files[0])} />
          <small>Only MP4 recommended for compatibility</small>
        </div>
        <div>
          <button type="submit">Submit</button>
        </div>
      </form>
      {message && <p style={{ marginTop: 12 }}>{message}</p>}
    </div>
  )
}