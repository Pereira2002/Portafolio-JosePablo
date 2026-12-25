import React, { useEffect } from 'react'
import Navbar from "./homepage-comps/Navbar"
import Home from "./homepage-comps/Home"
import About from "./homepage-comps/About"
import Experience from './homepage-comps/Experience'
import Projects from './homepage-comps/Projects'
import Techs from "./homepage-comps/Techs"
import Contact from "./homepage-comps/Contact"
import Skills from "./aboutpage-comps/Skills"
import CertificateSlider from './homepage-comps/CertificateSlider'

const HomePage = () => {
    const certificates = [
        
        {image: '/images/certificates/Diplomado.jpeg'},
        {image: '/images/certificates/diploma-bachi.jpg'},
        {image: '/images/certificates/Excel.jpg'},
        {image: '/images/certificates/ScrumFundamentals.jpg'},
        
        
    ];


    useEffect(() => {
        window.scrollTo(0, 0);
    }, [])

    return (
        <>
            <Navbar />
            <Home />
            <About />
            <Experience />
            <Projects />
            <Skills />
            <Techs />
            <CertificateSlider certificates={certificates} />
            <Contact />
        </>
    )
}

export default HomePage