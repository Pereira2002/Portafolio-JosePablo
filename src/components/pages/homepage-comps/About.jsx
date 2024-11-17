import React from 'react'
import { MdOutlineKeyboardArrowRight } from 'react-icons/md'
import { Link } from 'react-router-dom'
import { Link as ScrollLink } from 'react-scroll';

const About = () => {
    return (
        <section name="Sobre mi" 
        className='relative w-full md:h-screen text-white h-unset'>

            <div className='max-w-screen-lg p-4 mx-auto flex flex-col justify-center w-full h-full text-lg'>

                    <div className='pb-8'>
                        <h2 className='text-4xl sm:text-5xl font-bold inline border-b-4 border-primary-color/40'>Sobre mi</h2>
                    </div>

                    <p className="mb-4 py-6">Hola! Soy estudiante de Ingeniería en Sistemas en la Universidad Nacional, con un fuerte interés en el desarrollo de software y la optimización de procesos tecnológicos. A lo largo de mi formación académica, he adquirido habilidades en programación, desarrollo web y gestión de bases de datos, buscando siempre integrar la teoría con la práctica para solucionar problemas de manera eficiente.
                    </p>
                    <div className='pb-8'>
                    <p>Me apasiona la creación de soluciones innovadoras que mejoren la experiencia del usuario y la eficiencia operativa de las organizaciones. Siempre estoy en búsqueda de aprender nuevas tecnologías y metodologías que me permitan seguir creciendo tanto profesional como personalmente.</p>
                    </div>
                    
                    <p>Además, me interesa el trabajo en equipo y la colaboración en proyectos, lo que me permite combinar diferentes perspectivas y habilidades para obtener resultados de alta calidad. Estoy preparado para enfrentar nuevos desafíos y aportar mis conocimientos a proyectos de desarrollo tecnológico.</p>
                    
                
            </div>

            <ScrollLink to="Projects" smooth duration={500} className='absolute bottom-2 -left-full md:left-1/2 md:-translate-x-1/2 cursor-pointer hover:text-primary-color'>
                <i className='bx bx-chevron-down text-7xl text-gray-400 animate-bounce font hover:text-primary-color'></i>
            </ScrollLink>
            
        </section>
        
    )
}

export default About
