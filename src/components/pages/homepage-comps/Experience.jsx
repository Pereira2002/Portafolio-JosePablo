import React from 'react';
import { Link as ScrollLink } from 'react-scroll';

const Experience = () => {
  const experiences = [
    {
      company: 'Icosoft',
      role: 'Desarrollador de software y Especialista de Soporte (N1 y N2)',
      period: 'May 2025 - Oct 2026',
      location: 'Costa Rica',
      highlights: [
        'Desarrollo y mantenimiento de LOGRA360 y Aracazú con .NET Core, JavaScript y React Native, en equipo Scrum con Git.',
        'Pruebas funcionales, de regresión y de API con Postman para verificar correcciones y validar entregas.',
        'Reproducción y documentación de defectos con evidencia para el equipo de desarrollo.',
        'Consultas y correcciones en SQL Server para validar y reparar datos.',
        'Soporte N1 y N2 a clientes del sistema POS LOGRA: diagnóstico, seguimiento y escalamiento de incidencias.',
      ],
    },
    {
      company: 'Icosoft',
      role: 'Desarrollador Full Stack (Práctica supervisada)',
      period: 'Feb 2025 - May 2025',
      location: 'Costa Rica',
      highlights: [
        'Apoyo en desarrollo de funcionalidades siguiendo los lineamientos técnicos del equipo senior.',
        'Pruebas funcionales y documentación de requerimientos para nuevos módulos.',
        'Seguimiento de avances junto al equipo de QA y desarrollo.',
      ],
    },
    {
      company: 'VehixControl | Proyecto Universitario',
      role: 'Desarrollador Full Stack',
      period: 'Jun 2023 - Jul 2024',
      location: 'Costa Rica',
      highlights: [
        'Desarrollo de punta a punta de una aplicación web para logística, inventario y mantenimiento vehicular con React y Spring Boot.',
        'Levantamiento de requerimientos, modelado de datos y diseño de la solución.',
        'Implementación de módulos CRUD con SQL Server y soporte funcional a usuarios.',
      ],
    },
  ];

  return (
    <section name="Experiencia" className="relative w-full text-white py-14 md:py-20">
      <div className="max-w-screen-lg mx-auto px-4">
        <div className="pb-8">
          <h2 className="text-4xl sm:text-5xl font-bold inline border-b-4 border-primary-color/40">Experiencia</h2>
          <p className="py-6 text-gray-300">Recorrido profesional en desarrollo de software, QA funcional y soporte de aplicaciones.</p>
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
        to="Proyectos"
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