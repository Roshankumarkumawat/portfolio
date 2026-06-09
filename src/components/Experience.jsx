import {
  FaBriefcase,
  FaGraduationCap,
  FaLaptopCode,
} from "react-icons/fa";

function Experience() {
  const timeline = [
    {
      year: "2022",
      icon: <FaGraduationCap />,
      title: "Started B.Tech CSE",
      company: "University of Engineering & Management, Jaipur",
      description:
        "Started Bachelor of Technology in Computer Science Engineering.",
    },
    {
      year: "2024 - Present",
      icon: <FaLaptopCode />,
      title: "Self Learning & Development",
      company: "Independent Learning",
      description:
        "Learning React.js, JavaScript, Python, SQL, Tailwind CSS and Full Stack Development through projects and continuous practice.",
    },
    {
      year: "Jul 2025 - Sep 2025",
      icon: <FaBriefcase />,
      title: "AI-ML Virtual Internship",
      company: "EduSkills | Google for Developers | AICTE",
      description:
        "Worked on Artificial Intelligence and Machine Learning concepts and practical applications.",
    },
    {
      year: "Oct 2025 - Dec 2025",
      icon: <FaBriefcase />,
      title: "Java Full Stack Developer Internship",
      company: "EduSkills | AICTE",
      description:
        "Learned Java Full Stack Development, Database Integration and Web Development.",
    },
    {
      year: "2026",
      icon: <FaGraduationCap />,
      title: "Expected Graduation",
      company: "B.Tech Computer Science Engineering",
      description:
        "Expected completion of B.Tech in Computer Science Engineering.",
    },
  ];

  return (
    <section
      id="experience"
      className="py-24 px-6 max-w-6xl mx-auto"
    >
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
        Experience & Journey
      </h2>

      <div className="relative">

        {/* Timeline Line */}
        <div className="absolute left-6 top-0 h-full w-1 bg-blue-500"></div>

        {timeline.map((item, index) => (
          <div
            key={index}
            className="relative flex items-start gap-8 mb-12"
          >
            {/* Timeline Dot */}
            <div
              className="
                relative z-10
                w-12
                h-12
                rounded-full
                bg-blue-600
                flex
                items-center
                justify-center
                text-white
                shadow-lg
              "
            >
              {item.icon}
            </div>

            {/* Content Card */}
            <div
              className="
                flex-1
                bg-zinc-900
                border
                border-zinc-700
                rounded-2xl
                p-6
                hover:border-blue-500
                hover:-translate-y-1
                transition-all
                duration-300
              "
            >
              <span className="text-blue-400 font-semibold">
                {item.year}
              </span>

              <h3 className="text-2xl font-bold mt-2">
                {item.title}
              </h3>

              <p className="text-gray-400 mt-2">
                {item.company}
              </p>

              <p className="text-gray-300 mt-4 leading-7">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;