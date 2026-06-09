import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaPython,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiMysql,
  SiOpencv,
} from "react-icons/si";

function Skills() {
  const skills = [
    { name: "HTML", icon: <FaHtml5 size={40} /> },
    { name: "CSS", icon: <FaCss3Alt size={40} /> },
    { name: "JavaScript", icon: <FaJs size={40} /> },
    { name: "React.js", icon: <FaReact size={40} /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss size={40} /> },
    { name: "SQL", icon: <SiMysql size={40} /> },
    { name: "MySQL", icon: <SiMysql size={40} /> },
    { name: "Python", icon: <FaPython size={40} /> },
    { name: "Git", icon: <FaGitAlt size={40} /> },
    { name: "GitHub", icon: <FaGithub size={40} /> },
    { name: "OpenCV", icon: <SiOpencv size={40} /> },
    { name: "C Programming", icon: <span className="text-4xl font-bold">C</span> },
  ];

  return (
    <section
      id="skills"
      className="py-24 px-6 max-w-7xl mx-auto"
    >
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
        Skills
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="
              bg-zinc-900
              border
              border-zinc-700
              rounded-2xl
              p-6
              flex
              flex-col
              items-center
              justify-center
              gap-4
              hover:-translate-y-2
              hover:border-blue-500
              hover:shadow-blue-500/20
              hover:shadow-xl
              transition-all
              duration-300
            "
          >
            <div className="text-blue-400">
              {skill.icon}
            </div>

            <h3 className="font-semibold text-center">
              {skill.name}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;