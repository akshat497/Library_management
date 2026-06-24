import React from 'react'
import { useLocation } from 'react-router-dom'
import Sidebar from '../Sidebar'

export default function Home() {
    let location=useLocation()

    console.log(location)
  return (
    <>
        <Sidebar/>
    </>
  )
}
