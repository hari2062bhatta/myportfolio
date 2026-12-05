import Footer from "./components/Footer"
import Navbar from "./components/Navbar"
import About from "./pages/About"
import Certificate from "./pages/Certificate"
import Contact from "./pages/Contact"
import Home from "./pages/Home"
import Projects from "./pages/Projects"

const App=()=>{

  return <div>
    <Navbar/>
    <Home/>
    <About/>
    <Certificate/>
    <Projects/>
    <Contact/>

    <Footer/>
   
  </div>
}

export default App