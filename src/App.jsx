
import About from './Components/About'
import Certificates from './Components/Certification'
import Contact from './Components/Contact'
import Education from './Components/Education'
import Footer from './Components/Foooter'
import GitHubActivity from './Components/GitHubActivity'
import Hero from './Components/Hero'
import Navbar from './Components/Navbar'
import Projects from './Components/Project'
import ScrollTop from './Components/ScrollTop'
import Skills from './Components/Skills'

function App() {


  return (
    <>
      <ScrollTop/>
      <Navbar/>
      <Hero></Hero>
      <About/>
      <Skills/>
      <Projects />
      <Certificates />
      <GitHubActivity />
      <Education />
      <Contact />
      <Footer/>
    </>
  )
}

export default App
