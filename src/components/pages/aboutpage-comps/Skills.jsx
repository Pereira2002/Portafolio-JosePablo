import React from 'react';
import { FaCode, FaLanguage, FaUsers, FaLightbulb, FaTasks } from 'react-icons/fa';
import { MdSchool } from 'react-icons/md';

const Skills = () => {
  const skills = [
    { name: 'Inglés A2', icon: <FaLanguage />, description: 'Capacidad para comunicarme en un nivel básico/intermedio de inglés, actualmente me encuentro mejorando esta habilidad en el centro cultural costarricense.' },
    { name: 'Control de versiones con Git', icon: <FaCode />, description: 'Experiencia usando Git y GitHub para gestionar proyectos.' },
    { name: 'Trabajo en Equipo', icon: <FaUsers />, description: 'Habilidades para colaborar y trabajar eficientemente en grupo.' },
    { name: 'Comunicación', icon: <FaLightbulb />, description: 'Buenas habilidades interpersonales para intercambiar ideas y resolver problemas.' },
    { name: 'Fácil aprendizaje', icon: <MdSchool />, description: 'Capacidad para aprender rápidamente nuevas tecnologías y herramientas.' },
    { name: 'Metodologías Ágiles y SCRUM', icon: <FaTasks />, description: 'Conocimiento básico en el uso de metodologías ágiles para proyectos.' },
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
