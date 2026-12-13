
import About from './Components/About'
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
      <Projects/>
    </>
  )
}

export default App
