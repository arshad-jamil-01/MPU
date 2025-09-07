import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from "./pages/Home"
import About from "./pages/About"
import Academic from "./pages/Academic"
import Examination from "./pages/Examination"
import Admission from "./pages/Admission"
import Placement from "./pages/Placement"
import Contact from "./pages/Contact"
import Nav from './components/Nav'
import Nav1 from "./components/Navbar/Nav1"
import Nav2 from "./components/Navbar/Nav2"
import Nav3 from "./components/Navbar/Nav3"

const App = () => {
  return (
  <>
  <Router>
    <Nav1/>
    <Nav2/>
    <Nav3/>
   <Routes>
    <Route path="/" element={<Home/>}/>
     <Route path="/about" element={<About/>}/>
      <Route path="/academic" element={<Academic/>}/>
     <Route path="/exam" element={<Examination/>}/>
      <Route path="/" element={<Home/>}/>
     <Route path="/admission" element={<Admission/>}/>
      <Route path="Placement" element={<Placement/>}/>
     <Route path="/Contact" element={<Contact/>}/>
   </Routes>
  </Router>
  </>
  )
}

export default App
