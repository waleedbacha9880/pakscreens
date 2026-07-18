import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext.jsx'
import Home from './pages/Home.jsx'
import PostAd from './pages/PostAd.jsx'
import Store from './pages/Store.jsx'
import RepairShop from './pages/RepairShop.jsx'
import Help from './pages/Help.jsx'

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/post-ad" element={<PostAd />} />
          <Route path="/store" element={<Store />} />
          <Route path="/repair-shop" element={<RepairShop />} />
          <Route path="/help" element={<Help />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}
