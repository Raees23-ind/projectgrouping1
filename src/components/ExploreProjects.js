import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import { API_URL } from '../api'

export default function ExploreProjects(){
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    fetchProjects()
  }, [])

  const fetchProjects = async ()=>{
    try{
      const res = await axios.get(`${API_URL}/projects/`)
      setProjects(res.data)
    }catch(err){
      console.error(err)
    }finally{
      setLoading(false)
    }
  }

  if(loading) return <div className="container"><p>Loading...</p></div>

  return (
    <div className="container">
      <h2>Explore Projects</h2>
      <div className="card-grid">
        {projects.map(p => (
          <div className="card" key={p.id}>
            <h3>{p.title}</h3>
            <p><small>Cluster: {p.cluster !== null ? p.cluster : '—'}</small></p>
            <Link to={`/projects/${p.id}`}>View</Link>
          </div>
        ))}
        {projects.length === 0 && <p>No projects found yet.</p>}
      </div>
    </div>
  )
}