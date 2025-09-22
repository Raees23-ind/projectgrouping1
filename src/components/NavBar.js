import React from 'react'
import { Link } from 'react-router-dom'

export default function NavBar(){
  return (
    <nav className="nav">
      <Link to="/">Home</Link>
      <Link to="/submit">Submit Project</Link>
      <Link to="/explore">Explore Projects</Link>
    </nav>
  )
}