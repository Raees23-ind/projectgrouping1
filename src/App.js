import React from 'react'
import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import SubmitProject from './components/SubmitProject'
import ExploreProjects from './components/ExploreProjects'
import ProjectDetail from './components/ProjectDetail'

function Home() {
  return (
    <div style={{ padding: 20 }}>
      <h2>Welcome to Project Submission App</h2>
      <p>Use the navigation to submit a project or explore projects.</p>
    </div>
  )
}

export default function App() {
  return (
    <div>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/submit" element={<SubmitProject />} />
        <Route path="/explore" element={<ExploreProjects />} />
        <Route path="/projects/:id" element={<ProjectDetail />} />
      </Routes>
    </div>
  )
}