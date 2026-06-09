import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 pt-28 relative overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div>

      <div className="text-center z-10 max-w-5xl">
        {/* Profile */}
        <motion.img
          src="/profile.jpg"
          alt="Roshan Kumar Kumawat"
          className="w-44 h-44 rounded-full mx-auto mb-8 border-4 border-blue-500 object-cover shadow-2xl"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        />

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-extrabold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent"
        >
          Roshan Kumar Kumawat
        </motion.h1>

        {/* Typing Animation */}
        <div className="text-2xl md:text-3xl font-semibold text-blue-400 mb-6 h-12">
          <TypeAnimation
            sequence={[
              "React Developer",
              2000,
              "Frontend Developer",
              2000,
              "Full Stack Learner",
              2000,
              "B.Tech CSE Student",
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
          />
        </div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-gray-400 text-lg max-w-3xl mx-auto leading-8 mb-10"
        >
          Passionate about building responsive web applications using
          React.js, JavaScript, Python, SQL and modern technologies.
          Currently pursuing B.Tech in Computer Science Engineering and
          continuously improving my Full Stack Development skills.
        </motion.p>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-zinc-900/80 border border-zinc-700 rounded-2xl p-6 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300">
            <h3 className="text-4xl font-bold text-blue-400">2+</h3>
            <p className="text-gray-400">Internships</p>
          </div>

          <div className="bg-zinc-900/80 border border-zinc-700 rounded-2xl p-6 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300">
            <h3 className="text-4xl font-bold text-blue-400">3+</h3>
            <p className="text-gray-400">Projects</p>
          </div>

          <div className="bg-zinc-900/80 border border-zinc-700 rounded-2xl p-6 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300">
            <h3 className="text-4xl font-bold text-blue-400">2026</h3>
            <p className="text-gray-400">Graduate</p>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <a
            href="#projects"
            className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-xl font-semibold transition"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="border border-white hover:bg-white hover:text-black px-8 py-3 rounded-xl font-semibold transition"
          >
            Contact Me
          </a>

          <a
            href="/resume.pdf"
            download
            className="bg-green-600 hover:bg-green-700 px-8 py-3 rounded-xl font-semibold transition"
          >
            Download Resume
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex justify-center gap-8 text-3xl">
          <a
            href="https://github.com/Roshankumarkumawat"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue-400 hover:scale-125 transition"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/roshan-kumar-kumawat/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue-400 hover:scale-125 transition"
          >
            <FaLinkedin />
          </a>

          <a
            href="mailto:roshankumawat2022@gmail.com"
            className="hover:text-blue-400 hover:scale-125 transition"
          >
            <FaEnvelope />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;