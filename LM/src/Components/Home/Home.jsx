import React from 'react'
import { useLocation } from 'react-router-dom'
import Sidebar from '../Sidebar'
import Layout from '../Layout'

export default function Home() {
    let location=useLocation()

    console.log(location)
  return (
    <>
       <Layout>
      <h1>Dashboard</h1>

      <p>Welcome Akshat!</p>

      <div className="card">
        Total Users : 200
      </div>

      <div className="card">
        Total Courses : 20
      </div>
    </Layout>
    </>
  )
}
