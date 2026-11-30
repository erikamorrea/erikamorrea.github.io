import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Work from './pages/Work'
import Contact from './pages/Contact'
import SmoothScroll from './components/SmoothScroll'

// Every page opens at the top, also when going back with the browser:
// stop the browser from restoring the old scroll position on its own
if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual'
}

export default function App() {
  const location = useLocation()

  return (
    <>
      <Navbar />
      <SmoothScroll>
        {/* Jump to the top once the old page has faded out, just before the new one appears */}
        <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Work />} />
            <Route path="/work" element={<Home />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </AnimatePresence>
      </SmoothScroll>
    </>
  )
}
