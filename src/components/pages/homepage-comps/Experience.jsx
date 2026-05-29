import React from 'react';
import { Link as ScrollLink } from 'react-scroll';

const Experience = () => {
  const experiences = [
    {
      company: 'Icosoft',
      role: 'Full Stack Developer',
      period: 'May 2025 - Actualidad',
      location: 'Costa Rica',
      highlights: [
        'Desarrollo de modulos web y moviles con C# / .NET, React, y React Native.',
        'Implementacion de endpoints REST e integraciones con sistemas internos y externos.',
        'Gestion de SQL Server con consultas, y validacion de datos.',
        'Revision de codigo, deteccion de bugs y mejoras de integracion en equipo.',
      ],
    },
    {
      company: 'Icosoft',
      role: 'Full Stack Developer (Practica Supervisada)',
      period: 'Feb 2025 - May 2025',
      location: 'Costa Rica',
      highlights: [
        'Apoyo en desarrollo de features siguiendo lineamientos tecnicos del equipo senior.',
        'Pruebas funcionales y documentacion de requerimientos para nuevos modulos.',
        'Participacion en seguimiento de avances junto al equipo de QA y desarrollo.',
      ],
    },
    {
      company: 'VehixControl | Proyecto Universitario',
      role: 'Full Stack Developer',
      period: 'Jun 2023 - Juli 2024',
      location: 'Costa Rica',
      highlights: [
        'Desarrollo end-to-end de aplicacion web para logistica, inventario y mantenimiento vehicular.',
        'Levantamiento de requerimientos, modelado de datos y diseno de la solucion.',
        'Implementacion de modulos CRUD con SQL Server y soporte funcional a usuarios.',
      ],
    },
  ];

  return (
    <section name="Experiencia" className="relative w-full text-white py-14 md:py-20">
      <div className="max-w-screen-lg mx-auto px-4">
        <div className="pb-8">
          <h2 className="text-4xl sm:text-5xl font-bold inline border-b-4 border-primary-color/40">Experiencia</h2>
          <p className="py-6 text-gray-300">Recorrido profesional en desarrollo de software y analisis de sistemas.</p>
        </div>

        <div className="space-y-6">
          {experiences.map((item) => (
            <article key={`${item.company}-${item.role}`} className="rounded-xl border border-primary-color/20 bg-black/25 p-5 md:p-6 shadow-lg shadow-black/20">
              <header className="flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
                <h3 className="text-xl font-semibold text-primary-color">{item.role}</h3>
                <p className="text-sm text-gray-300">{item.period}</p>
              </header>

              <p className="text-gray-200 mt-1">
                {item.company} | {item.location}
              </p>

              <ul className="mt-4 space-y-2 text-gray-300 list-disc list-inside">
                {item.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>

      <ScrollLink
        to="Skills"
        smooth
        duration={500}
        className="absolute bottom-2 left-1/2 -translate-x-1/2 cursor-pointer hover:text-primary-color"
      >
        <i className="bx bx-chevron-down text-7xl text-gray-400 animate-bounce"></i>
      </ScrollLink>
    </section>
  );
};

export default Experience;