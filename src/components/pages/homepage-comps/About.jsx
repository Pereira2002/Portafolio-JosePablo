import React from 'react'
import { Link as ScrollLink } from 'react-scroll';

const About = () => {
    return (
        <section name="Sobre mi" 
        className='relative w-full md:h-screen text-white h-unset'>

            <div className='max-w-screen-lg p-4 mx-auto flex flex-col justify-center w-full h-full text-lg'>

                    <div className='pb-8'>
                        <h2 className='text-4xl sm:text-5xl font-bold inline border-b-4 border-primary-color/40'>Sobre mi</h2>
                    </div>

                    <p className="mb-4 py-6">Soy desarrollador Full Stack con experiencia en proyectos empresariales utilizando .NET (C#) y Java (Spring Boot) en backend y React,  y React Native en frontend. Me enfoco en construir soluciones funcionales, mantenibles y orientadas a resultados.</p>
                    <div className='pb-8'>
                    <p>He trabajado en integraciones con APIs REST, gestion de bases de datos SQL Server y ciclos completos de desarrollo bajo SCRUM, desde requerimientos hasta validacion funcional y despliegue.</p>
                    </div>

                    <p>Disfruto colaborar en equipo, revisar codigo para mejorar calidad tecnica y aportar valor real al negocio con soluciones digitales que optimicen procesos.</p>
                    
                
            </div>

            <ScrollLink to="Experiencia" smooth duration={500} className='absolute bottom-2 -left-full md:left-1/2 md:-translate-x-1/2 cursor-pointer hover:text-primary-color'>
                <i className='bx bx-chevron-down text-7xl text-gray-400 animate-bounce font hover:text-primary-color'></i>
            </ScrollLink>
            
        </section>
        
    )
}

export default About
