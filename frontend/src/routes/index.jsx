import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from '../components/layout/Layout.jsx'
import Home from '../pages/Home.jsx'
import Landing from '../pages/Landing.jsx'
import ScrollToTop from '../components/shared/ScrollToTop.jsx'

export default function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="landing" element={<Landing />} />
        </Route>
      </Routes>
    </>
  )
}
