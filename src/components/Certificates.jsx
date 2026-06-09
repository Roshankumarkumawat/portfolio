import { FaCertificate, FaCalendarAlt, FaBuilding } from "react-icons/fa";

function Certificates() {
  const certificates = [
    {
      title: "AI-ML Virtual Internship",
      organization: "EduSkills | Google for Developers | AICTE",
      duration: "July 2025 - September 2025",
      skills: [
        "Artificial Intelligence",
        "Machine Learning",
        "Python",
      ],
    },
    {
      title: "Java Full Stack Developer Virtual Internship",
      organization: "EduSkills | AICTE",
      duration: "October 2025 - December 2025",
      skills: [
        "Java",
        "Full Stack Development",
        "Web Development",
      ],
    },
  ];

  return (
    <section
      id="certificates"
      className="py-24 px-6 max-w-7xl mx-auto"
    >
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
        Internships & Certifications
      </h2>

      <div className="grid md:grid-cols-2 gap-8">
        {certificates.map((certificate, index) => (
          <div
            key={index}
            className="
              bg-zinc-900
              border
              border-zinc-700
              rounded-3xl
              p-6
              hover:-translate-y-2
              hover:border-blue-500
              transition-all
              duration-300
              shadow-lg
            "
          >
            {/* Top */}
            <div className="flex justify-between items-center mb-5">
              <span className="text-blue-400 font-semibold">
                Internship 0{index + 1}
              </span>

              <span className="bg-green-500/20 text-green-400 text-xs px-3 py-1 rounded-full">
                Completed
              </span>
            </div>

            {/* Title */}
            <div className="flex items-center gap-3 mb-4">
              <FaCertificate className="text-3xl text-blue-400" />
              <h3 className="text-xl md:text-2xl font-bold">
                {certificate.title}
              </h3>
            </div>

            {/* Organization */}
            <div className="flex items-center gap-3 mb-3 text-gray-300">
              <FaBuilding />
              <span>{certificate.organization}</span>
            </div>

            {/* Duration */}
            <div className="flex items-center gap-3 mb-5 text-gray-300">
              <FaCalendarAlt />
              <span>{certificate.duration}</span>
            </div>

            {/* Skills */}
            <div className="flex flex-wrap gap-2">
              {certificate.skills.map((skill, skillIndex) => (
                <span
                  key={skillIndex}
                  className="
                    bg-blue-500/10
                    text-blue-400
                    px-3
                    py-1
                    rounded-full
                    text-sm
                  "
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certificates;