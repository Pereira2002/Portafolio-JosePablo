import React from 'react';
import { Link as ScrollLink } from 'react-scroll';

const Projects = () => {
  const projects = [
    {
      name: 'JPA Loyalty',
      subtitle: 'Programa de lealtad digital para negocios pequeños y grandes',
      period: 'Producto propio',
      description:
        'Producto con tarjetas de sellos, puntos, cupones y membresías en Apple Wallet y Google Wallet. Incluye app móvil, panel web y acceso por roles.',
      tags: ['React Native', 'Apple Wallet', 'Google Wallet', 'Panel web'],
      link: { label: 'Ver en App Store', href: 'https://apps.apple.com/cr/app/jpa-loyalty-comercios/id6840682150' },
    },
    {
      name: 'MenúsDigitalesCR',
      subtitle: 'Menús digitales con QR para restaurantes y cafeterías',
      period: 'Producto propio',
      description:
        'Plataforma SaaS que desarrollé solo: el cliente escanea un QR y ve el menú, y el dueño lo edita desde un panel. API en ASP.NET Core (.NET 10) por capas con EF Core, JWT y SQL Server, panel en React y TypeScript, 73 pruebas automatizadas y despliegue con Docker.',
      tags: ['.NET 10', 'React', 'TypeScript', 'SQL Server', 'Docker', 'xUnit'],
      link: { label: 'Ver sitio', href: 'https://menusdigitalescr.com' },
    },
    {
      name: 'TaskIcosoft',
      subtitle: 'Gestión de tickets de soporte',
      period: '2024 - 2025',
      description:
        'Aplicación para gestionar incidencias de soporte con actualizaciones en tiempo real, acceso por roles y métricas de productividad.',
      tags: ['React', '.NET', 'API REST', 'SignalR'],
    },
    {
      name: 'VehixControl',
      subtitle: 'Proyecto universitario de logística y flota',
      period: '2023 - 2024',
      description:
        'Sistema para logística, inventario y mantenimiento vehicular, desde el levantamiento de requerimientos hasta el soporte a usuarios.',
      tags: ['React', 'Spring Boot', 'SQL Server'],
    },
  ];

  return (
    <section name="Proyectos" className="relative w-full text-white py-14 md:py-20">
      <div className="max-w-screen-lg mx-auto px-4">
        <div className="pb-8">
          <h2 className="text-4xl sm:text-5xl font-bold inline border-b-4 border-primary-color/40">Proyectos</h2>
          <p className="py-6 text-gray-300">Algunos proyectos que he desarrollado.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <article key={p.name} className="flex flex-col rounded-xl border border-primary-color/20 bg-black/25 p-5 shadow-lg shadow-black/20">
              <h3 className="text-xl font-semibold text-primary-color">{p.name}</h3>
              <p className="text-gray-200">{p.subtitle}</p>
              <p className="text-sm text-gray-400 mt-1">{p.period}</p>
              <p className="mt-4 text-gray-300 flex-1">{p.description}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <li key={t} className="text-xs rounded-md bg-primary-color/15 px-2 py-1 text-gray-200">{t}</li>
                ))}
              </ul>
              {p.link && (
                <a href={p.link.href} target="_blank" rel="noreferrer" className="mt-5 w-fit rounded-md bg-gradient-to-t from-green-400 to-primary-color px-4 py-2 text-sm font-semibold text-black hover:scale-105 duration-300">
                  {p.link.label}
                </a>
              )}
            </article>
          ))}
        </div>
      </div>

      <ScrollLink to="Skills" smooth duration={500} className="absolute bottom-2 left-1/2 -translate-x-1/2 cursor-pointer hover:text-primary-color">
        <i className="bx bx-chevron-down text-7xl text-gray-400 animate-bounce"></i>
      </ScrollLink>
    </section>
  );
};

export default Projects;
