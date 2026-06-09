import { FaGithub } from "react-icons/fa";

function Projects() {
  const projects = [
    {
      title: "Face Recognition Attendance System",
      tech: ["Python", "OpenCV", "Flask", "MySQL"],
      description:
        "A smart attendance management system using Face Recognition. Features include Admin Dashboard, Student Dashboard, Live Attendance Tracking, Parent Email Notifications, and MySQL Database Integration.",
      github: "https://github.com/Roshankumarkumawat",
    },
    {
      title: "Personal Portfolio Website",
      tech: ["React.js", "Tailwind CSS", "Vite"],
      description:
        "A modern responsive portfolio website built using React and Tailwind CSS to showcase skills, projects, education, achievements and internships.",
      github: "https://github.com/Roshankumarkumawat",
    },
    {
      title: "Student Management System",
      tech: ["HTML", "CSS", "JavaScript", "SQL"],
      description:
        "A web-based application for managing student information, records and database operations efficiently.",
      github: "https://github.com/Roshankumarkumawat",
    },
  ];

  return (
    <section
      id="projects"
      className="py-24 px-6 max-w-7xl mx-auto"
    >
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
        Projects
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="
              bg-zinc-900
              border
              border-zinc-700
              rounded-3xl
              p-6
              shadow-lg
              hover:-translate-y-2
              hover:border-blue-500
              transition-all
              duration-300
            "
          >
            {/* Project Number & Status */}
            <div className="flex justify-between items-center mb-4">
              <span className="text-blue-400 font-bold">
                Project 0{index + 1}
              </span>

              <span className="bg-green-500/20 text-green-400 text-xs px-3 py-1 rounded-full">
                Completed
              </span>
            </div>

            {/* Title */}
            <h3 className="text-2xl font-bold mb-4 text-white">
              {project.title}
            </h3>

            {/* Description */}
            <p className="text-gray-400 leading-7 mb-5">
              {project.description}
            </p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((tech, techIndex) => (
                <span
                  key={techIndex}
                  className="
                    bg-blue-500/10
                    text-blue-400
                    px-3
                    py-1
                    rounded-full
                    text-sm
                  "
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* GitHub Button */}
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="
                inline-flex
                items-center
                gap-2
                bg-blue-600
                hover:bg-blue-700
                px-5
                py-3
                rounded-xl
                transition
              "
            >
              <FaGithub />
              View Code
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;