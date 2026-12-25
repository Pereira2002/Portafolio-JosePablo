import React from 'react'
import { Link as ScrollLink } from 'react-scroll';

const About = () => {
    return (
        <section name="Sobre mi" 
        className='relative w-full md:h-screen text-white h-unset'>

            <div className='max-w-screen-lg p-4 mx-auto flex flex-col justify-center w-full h-full text-lg'>

                    <div className='pb-8'>
                        <h2 className='text-4xl sm:text-5xl font-bold inline border-b-4 border-primary-color/40'>Sobre mí</h2>
                    </div>

                    <p className="mb-4 py-6">Soy Ingeniero en Sistemas (Universidad Nacional) enfocado en desarrollo de software y QA funcional. Construyo aplicaciones web y móviles con .NET (C#), React y React Native, y me aseguro de que funcionen bien antes de llegar al usuario.</p>
                    <div className='pb-8'>
                    <p>En Icosoft desarrollé y mantuve LOGRA360 y Aracazú, validé entregas con pruebas funcionales, de regresión y de API con Postman, y documenté defectos con evidencia. También di soporte N1/N2 a clientes del sistema POS LOGRA, con consultas y correcciones en SQL Server.</p>
                    </div>

                    <p>Esa combinación me da una visión completa: entiendo el código, cómo probarlo y cómo lo vive el usuario final. Busco roles de desarrollo junior (.NET) o QA, y estoy abierto a soporte de aplicaciones e implementación de sistemas.</p>
                    
                
            </div>

            <ScrollLink to="Experiencia" smooth duration={500} className='absolute bottom-2 -left-full md:left-1/2 md:-translate-x-1/2 cursor-pointer hover:text-primary-color'>
                <i className='bx bx-chevron-down text-7xl text-gray-400 animate-bounce font hover:text-primary-color'></i>
            </ScrollLink>
            
        </section>
        
    )
}

export default About
