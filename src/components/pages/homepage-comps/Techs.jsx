import React from "react";
import html from "../../../assets/html.png";
import css from "../../../assets/css.png";
import javascript from "../../../assets/javascript.png";
import react from "../../../assets/react.png";
import git from "../../../assets/git.png";
import github from "../../../assets/github.png";
import java from "../../../assets/java.png";
import cplus from "../../../assets/c++.png";
import sql from "../../../assets/sql.png";
import springboot from "../../../assets/springboot.png";
import netcore from "../../../assets/netcore.png"
import NetFramework from "../../../assets/NetFramework.png"
import { Link as ScrollLink } from "react-scroll";

const Techs = () => {
  const techs = [
    {
      id: 1,
      src: html,
      title: "HTML",
      style: "shadow-orange-500",
    },
    {
      id: 2,
      src: css,
      title: "CSS",
      style: "shadow-blue-500",
    },
    {
      id: 3,
      src: javascript,
      title: "JavaScript",
      style: "shadow-yellow-400",
    },
    {
      id: 4,
      src: react,
      title: "React",
      style: "shadow-cyan-400",
    },
    {
      id: 13,
      src: react,
      title: "React Native",
      style: "shadow-cyan-400",
    },
    {
      id: 5,
      src: springboot,
      title: "SpringBoot",
      style: "shadow-green-400",
    },
    {
      id: 6,
      src: netcore,
      title: ".NET Core",
      style: "shadow-purple-500",
    },
    {
      id: 7,
      src: java,
      title: "Java",
      style: "shadow-red-700",
    },
    {
      id: 8,
      src: NetFramework,
      title: ".Net Framework",
      style: "shadow-purple-400",
    },
    {
      id: 9,
      src: git,
      title: "Git",
      style: "shadow-orange-600",
    },
    {
      id: 10,
      src: github,
      title: "GitHub",
      style: "shadow-white",
    },
    {
      id: 11,
      src:sql,
      title: "SQL Server / T-SQL",
      style: "shadow-blue-400",
    },
    {
      id: 12,
      src:cplus,
      title: "C++",
      style: "shadow-blue-400",
    },
  ];

  return (
    <section
      name="Tecnologias"
      className="relative w-full md:h-screen h-unset"
    >
      <div className="max-w-screen-lg mx-auto p-4 flex flex-col justify-center w-full h-full text-white">
        <div>
          <h2 className="text-4xl font-bold inline pb-1 border-b-4 border-primary-color/40 sm:text-5xl">
           Herramientas
          </h2>
          <p className="py-6">Estos son algunos lenguajes de programación y herramientas con los que he trabajado</p>
        </div>

        <div className="w-full grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-8 text-center py-8 sm:px-0">
          {techs.map(({ id, src, title, style }) => (
            <div
              key={id}
              className={`flex flex-col justify-between shadow-md hover:scale-105 duration-500 py-2 rounded-lg ${style}`}
            >
              <img className="w-20 mx-auto py-2 md:py-4" src={src} alt="" />
              <p className="mt-4 md:mt-2">{title}</p>
            </div>
          ))}
        </div>
      </div>

      <ScrollLink
        to="Educacion"
        smooth
        duration={500}
        className="absolute bottom-2 -left-full md:left-1/2 md:-translate-x-1/2 cursor-pointer hover:text-primary-color"
      >
        <i className="bx bx-chevron-down text-7xl text-gray-400 animate-bounce font hover:text-primary-color"></i>
      </ScrollLink>
    </section>
  );
};

export default Techs;
