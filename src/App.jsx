import { lazy, Suspense } from 'react'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import Chatbot from './components/chatbot/Chatbot'

const About = lazy(() => import('./components/sections/About'))
const WhyAIMatters = lazy(() => import('./components/sections/WhyAIMatters'))
const Technologies = lazy(() => import('./components/sections/Technologies'))
const Applications = lazy(() => import('./components/sections/Applications'))
const Workflow = lazy(() => import('./components/sections/Workflow'))
const Benefits = lazy(() => import('./components/sections/Benefits'))
const Challenges = lazy(() => import('./components/sections/Challenges'))
const Future = lazy(() => import('./components/sections/Future'))
const Statistics = lazy(() => import('./components/sections/Statistics'))
const Gallery = lazy(() => import('./components/sections/Gallery'))
const Student = lazy(() => import('./components/sections/Student'))
const Contact = lazy(() => import('./components/sections/Contact'))

function SectionFallback() {
  return <div className="section-padding-sm" aria-hidden="true" />
}

export default function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Suspense fallback={<SectionFallback />}>
          <About />
          <WhyAIMatters />
          <Technologies />
          <Applications />
          <Workflow />
          <Benefits />
          <Challenges />
          <Future />
          <Statistics />
          <Gallery />
          <Student />
          <Contact />
        </Suspense>
      </main>
      <Footer />
      <Chatbot />
    </>
  )
}
