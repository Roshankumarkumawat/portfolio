import {
  FaTrophy,
  FaCode,
  FaLaptopCode,
  FaDatabase,
  FaLightbulb,
} from "react-icons/fa";

function Achievements() {
  const achievements = [
    {
      icon: <FaCode />,
      title: "Face Recognition Attendance System",
      description:
        "Developed a smart attendance system using Python, OpenCV, Flask and MySQL with Admin Dashboard, Student Dashboard and Parent Email Notifications.",
    },
    {
      icon: <FaLaptopCode />,
      title: "React Portfolio Website",
      description:
        "Designed and developed a fully responsive portfolio website using React.js, Tailwind CSS and modern UI principles.",
    },
    {
      icon: <FaTrophy />,
      title: "Frontend Development",
      description:
        "Strong foundation in HTML, CSS, JavaScript, React.js, Tailwind CSS, Git and GitHub.",
    },
    {
      icon: <FaDatabase />,
      title: "Database Management",
      description:
        "Hands-on experience with SQL and MySQL database design, queries and integration in real-world projects.",
    },
    {
      icon: <FaLightbulb />,
      title: "Problem Solving",
      description:
        "Continuously improving analytical thinking, programming skills and software development practices.",
    },
  ];

  return (
    <section
      id="achievements"
      className="py-24 px-6 max-w-7xl mx-auto"
    >
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
        Achievements
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {achievements.map((item, index) => (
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
              hover:shadow-blue-500/20
              hover:shadow-xl
              transition-all
              duration-300
            "
          >
            {/* Achievement Number */}
            <div className="flex justify-between items-center mb-4">
              <span className="text-blue-400 font-semibold">
                Achievement 0{index + 1}
              </span>

              <span className="text-2xl text-blue-400">
                {item.icon}
              </span>
            </div>

            {/* Title */}
            <h3 className="text-xl font-bold mb-3">
              {item.title}
            </h3>

            {/* Description */}
            <p className="text-gray-400 leading-7">
              {item.description}
            </p>
          </div>
        ))}
      </div>

      {/* Achievement Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
        <div className="bg-zinc-900 border border-zinc-700 rounded-2xl p-6 text-center">
          <h3 className="text-3xl font-bold text-blue-400">3+</h3>
          <p className="text-gray-400">Projects</p>
        </div>

        <div className="bg-zinc-900 border border-zinc-700 rounded-2xl p-6 text-center">
          <h3 className="text-3xl font-bold text-blue-400">2+</h3>
          <p className="text-gray-400">Internships</p>
        </div>

        <div className="bg-zinc-900 border border-zinc-700 rounded-2xl p-6 text-center">
          <h3 className="text-3xl font-bold text-blue-400">10+</h3>
          <p className="text-gray-400">Skills</p>
        </div>

        <div className="bg-zinc-900 border border-zinc-700 rounded-2xl p-6 text-center">
          <h3 className="text-3xl font-bold text-blue-400">2026</h3>
          <p className="text-gray-400">Graduate</p>
        </div>
      </div>
    </section>
  );
}

export default Achievements;