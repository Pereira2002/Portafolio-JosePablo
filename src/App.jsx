import ParticlesBackground from "./components/ParticlesBackground"
import { Route, Routes } from "react-router-dom"
import AboutPage from "./components/pages/AboutPage"
import HomePage from "./components/pages/HomePage"
import SocialLinks from "./components/SocialLinks"
import GeneralFooter from "./components/GeneralFooter"
import IntroOverlay from "./components/IntroOverlay"

import AllTechsPage from "./components/pages/AllTechsPage"

function App() {

  return (
    <>
      <IntroOverlay />
      <ParticlesBackground />
      <SocialLinks />
      
      <Routes>
        <Route path="/" element={<HomePage />} />
        
        <Route path="/acerca de Mi" element={<AboutPage />}/>

        <Route path="/tecnologias" element={<AllTechsPage />}/>

      </Routes>

      <GeneralFooter />
        
      
    </>
  )
}

export default App
