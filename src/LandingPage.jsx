import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Studio from './components/Studio'
import HealthBar from './components/HealthBar'
import LocalPositioning from './components/LocalPositioning'
import SocialProof from './components/SocialProof'
import BookCTA from './components/BookCTA'
import FAQ from './components/FAQ'
import InstagramStrip from './components/InstagramStrip'
import Footer from './components/Footer'

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Studio />
        <HealthBar />
        <LocalPositioning />
        <SocialProof />
        <BookCTA />
        <FAQ />
        <InstagramStrip />
      </main>
      <Footer />
    </>
  )
}
