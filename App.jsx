import React, { Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { LanguageProvider } from './i18n/LanguageContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CookieConsent from './components/CookieConsent'

const Home = React.lazy(() => import('./pages/Home'))
const Services = React.lazy(() => import('./pages/Services'))
const Portfolio = React.lazy(() => import('./pages/Portfolio'))
const CaseStudyEcommerce = React.lazy(() => import('./pages/CaseStudyEcommerce'))
const CaseStudyPredictive = React.lazy(() => import('./pages/CaseStudyPredictive'))
const ProjectBrief = React.lazy(() => import('./pages/ProjectBrief'))
const Resources = React.lazy(() => import('./pages/Resources'))
const About = React.lazy(() => import('./pages/About'))
const Contact = React.lazy(() => import('./pages/Contact'))
const PrivacyPolicy = React.lazy(() => import('./pages/PrivacyPolicy'))
const Impressum = React.lazy(() => import('./pages/Impressum'))

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/portfolio/ecommerce-sales-dashboard" element={<CaseStudyEcommerce />} />
        <Route path="/portfolio/predictive-maintenance-system" element={<CaseStudyPredictive />} />
        <Route path="/project-brief" element={<ProjectBrief />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/impressum" element={<Impressum />} />
      </Routes>
    </AnimatePresence>
  )
}

function App() {
  return (
    <LanguageProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <Suspense
              fallback={
                <div className="flex items-center justify-center py-24">
                  <div className="h-8 w-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
                </div>
              }
            >
              <AnimatedRoutes />
            </Suspense>
          </main>
          <Footer />
          <CookieConsent />
        </div>
      </Router>
    </LanguageProvider>
  )
}

export default App

