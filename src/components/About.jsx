import {
  FaUserGraduate,
  FaMapMarkerAlt,
  FaLaptopCode,
  FaRocket,
} from "react-icons/fa";

function About() {
  return (
    <section
      id="about"
      className="py-24 px-6 max-w-7xl mx-auto"
    >
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
        About Me
      </h2>

      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 md:p-12 shadow-lg">

        {/* About Text */}
        <div className="mb-10">
          <p className="text-lg text-gray-300 leading-8 mb-6">
            Hello! I'm{" "}
            <span className="text-blue-400 font-semibold">
              Roshan Kumar Kumawat
            </span>
            , a passionate Computer Science Engineering student at{" "}
            <span className="text-blue-400 font-semibold">
              University of Engineering & Management (UEM), Jaipur
            </span>
            .
          </p>

          <p className="text-lg text-gray-300 leading-8 mb-6">
            I specialize in React.js, JavaScript, HTML, CSS,
            Tailwind CSS, SQL, Python, Git and GitHub. I enjoy
            building responsive, user-friendly and scalable web
            applications.
          </p>

          <p className="text-lg text-gray-300 leading-8">
            My goal is to become a Full Stack Developer and build
            impactful software solutions. I am continuously improving
            my skills through internships, projects and practical
            learning.
          </p>
        </div>

        {/* Info Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          <div className="bg-black/40 border border-zinc-700 rounded-2xl p-6 text-center hover:border-blue-500 hover:-translate-y-2 transition-all duration-300">
            <FaUserGraduate className="text-4xl text-blue-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">
              Education
            </h3>
            <p className="text-gray-400">
              B.Tech CSE
            </p>
          </div>

          <div className="bg-black/40 border border-zinc-700 rounded-2xl p-6 text-center hover:border-blue-500 hover:-translate-y-2 transition-all duration-300">
            <FaMapMarkerAlt className="text-4xl text-blue-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">
              Location
            </h3>
            <p className="text-gray-400">
              Jaipur, Rajasthan
            </p>
          </div>

          <div className="bg-black/40 border border-zinc-700 rounded-2xl p-6 text-center hover:border-blue-500 hover:-translate-y-2 transition-all duration-300">
            <FaLaptopCode className="text-4xl text-blue-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">
              Experience
            </h3>
            <p className="text-gray-400">
              2 Internships
            </p>
          </div>

          <div className="bg-black/40 border border-zinc-700 rounded-2xl p-6 text-center hover:border-blue-500 hover:-translate-y-2 transition-all duration-300">
            <FaRocket className="text-4xl text-blue-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">
              Goal
            </h3>
            <p className="text-gray-400">
              Full Stack Developer
            </p>
          </div>

        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">

          <div className="text-center">
            <h3 className="text-3xl font-bold text-blue-400">
              3+
            </h3>
            <p className="text-gray-400">
              Projects
            </p>
          </div>

          <div className="text-center">
            <h3 className="text-3xl font-bold text-blue-400">
              2+
            </h3>
            <p className="text-gray-400">
              Internships
            </p>
          </div>

          <div className="text-center">
            <h3 className="text-3xl font-bold text-blue-400">
              10+
            </h3>
            <p className="text-gray-400">
              Skills
            </p>
          </div>

          <div className="text-center">
            <h3 className="text-3xl font-bold text-blue-400">
              2026
            </h3>
            <p className="text-gray-400">
              Graduation
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;