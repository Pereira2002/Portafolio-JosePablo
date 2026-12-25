import React from 'react';
import { FaCode, FaLanguage, FaUsers, FaLightbulb, FaTasks, FaBug, FaDatabase, FaHeadset } from 'react-icons/fa';
import { MdSchool } from 'react-icons/md';

const Skills = () => {
  const skills = [
    { name: 'Desarrollo .NET y React', icon: <FaCode />, description: 'Desarrollo de módulos web y móviles con C#, .NET Core, React y React Native, consumiendo y creando APIs REST.' },
    { name: 'QA funcional y de APIs', icon: <FaBug />, description: 'Pruebas funcionales, de regresión y de API con Postman; reproducción y documentación de defectos con evidencia.' },
    { name: 'SQL Server', icon: <FaDatabase />, description: 'Consultas, procedimientos y correcciones de datos para validar información y diagnosticar incidencias.' },
    { name: 'Soporte de aplicaciones', icon: <FaHeadset />, description: 'Soporte N1/N2 a clientes de un sistema POS: diagnóstico, seguimiento y escalamiento hasta el cierre.' },
    { name: 'Git y Scrum', icon: <FaTasks />, description: 'Trabajo en equipo con Git y GitHub y participación en ceremonias Scrum.' },
    { name: 'Comunicación y trabajo en equipo', icon: <FaUsers />, description: 'Coordinación entre usuarios, QA y desarrollo para resolver problemas.' },
    { name: 'Fácil aprendizaje', icon: <MdSchool />, description: 'Capacidad para aprender rápidamente nuevas tecnologías y herramientas.' },
    { name: 'Inglés A2', icon: <FaLanguage />, description: 'Lectura técnica de documentación; actualmente mejorando el nivel en el Centro Cultural Costarricense.' },
    { name: 'Orientación al usuario', icon: <FaLightbulb />, description: 'Entiendo cómo el usuario final vive el sistema y lo aplico al desarrollar y probar.' },
  ];

  return (
    <section name="Skills" className="w-full bg-gray-800 text-white py-10">
      <div className="max-w-screen-lg mx-auto p-4 flex flex-col justify-center w-full h-full">
        <div className="pb-8">
          <h2 className="text-4xl font-bold inline border-b-4 border-primary-color">Habilidades</h2>
          <p className="py-6 text-lg">Estas son algunas de las habilidades que he desarrollado a lo largo de mi formación académica y profesional.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-center">
          {skills.map((skill, index) => (
            <div key={index} className="flex flex-col items-center bg-gray-700 p-4 rounded-lg shadow-md hover:scale-105 transition-transform">
              <div className="text-primary-color text-4xl mb-4">{skill.icon}</div>
              <h3 className="text-xl font-bold">{skill.name}</h3>
              <p className="text-sm text-gray-300 mt-2">{skill.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
