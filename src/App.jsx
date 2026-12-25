import './App.css'
import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './ui/Layout'
import HomePage from './pages/HomePage'
import HomeDarkPage from './pages/HomeDarkPage'
import FeaturesPage from './pages/FeaturesPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import { navItems, headerCta, footer } from './data/site'

function App() {
  return (
    <Routes>
      <Route element={<Layout navItems={navItems} cta={headerCta} footer={footer} />}>
        <Route index element={<HomePage />} />
        <Route path="home-dark" element={<HomeDarkPage />} />
        <Route path="features" element={<FeaturesPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default App
