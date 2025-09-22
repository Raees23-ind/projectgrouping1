import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'
import { API_URL } from '../api'

export default function ProjectDetail(){
  const { id } = useParams()
  const [project, setProject] = useState(null)
  const [similar, setSimilar] = useState([])

  useEffect(()=>{
    fetchDetail()
  }, [id])

  const fetchDetail = async ()=>{
    try{
      const res = await axios.get(`${API_URL}/projects/${id}/`)
      setProject(res.data)
      if(res.data.cluster !== null){
        fetchSimilar(res.data.cluster, res.data.id)
      }
    }catch(err){
      console.error(err)
    }
  }

  const fetchSimilar = async (cluster, selfId) =>{
    try{
      const res = await axios.get(`${API_URL}/projects/?cluster=${cluster}`)
      const others = res.data.filter(p => p.id !== selfId)
      setSimilar(others)
    }catch(err){
      console.error(err)
    }
  }

  if(!project) return <div className="container"><p>Loading...</p></div>

  return (
    <div className="container">
      <h2>{project.title}</h2>
      <p><strong>Technologies:</strong> {project.technologies}</p>
      <div className="card">
        <h4>Description</h4>
        <p>{project.description}</p>
        {project.video_url && (
          <div style={{ marginTop: 10 }}>
            <video width="480" controls>
              <source src={project.video_url} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        )}
      </div>

      <div style={{ marginTop: 20 }}>
        <h3>Similar Projects</h3>
        <div className="card-grid">
          {similar.length === 0 && <p>No similar projects found.</p>}
          {similar.map(s => (
            <div className="card" key={s.id}>
              <h4>{s.title}</h4>
              <p><small>Cluster: {s.cluster}</small></p>
              <Link to={`/projects/${s.id}`}>View</Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}