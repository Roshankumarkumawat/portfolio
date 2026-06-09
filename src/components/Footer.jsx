import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="border-t border-zinc-800 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Top Section */}
        <div className="grid md:grid-cols-3 gap-10 mb-10">

          {/* About */}
          <div>
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Roshan Kumar Kumawat
            </h3>

            <p className="text-gray-400 leading-7">
              React Developer, Frontend Developer and
              B.Tech Computer Science Engineering student
              passionate about building modern web applications.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4">
              Quick Links
            </h3>

            <div className="flex flex-col gap-2 text-gray-400">
              <a href="#about" className="hover:text-blue-400 transition">
                About
              </a>

              <a href="#skills" className="hover:text-blue-400 transition">
                Skills
              </a>

              <a href="#projects" className="hover:text-blue-400 transition">
                Projects
              </a>

              <a href="#contact" className="hover:text-blue-400 transition">
                Contact
              </a>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4">
              Connect With Me
            </h3>

            <div className="flex gap-4">

              <a
                href="https://github.com/Roshankumarkumawat"
                target="_blank"
                rel="noreferrer"
                className="bg-zinc-900 border border-zinc-700 p-3 rounded-xl hover:border-blue-500 hover:-translate-y-1 transition-all"
              >
                <FaGithub size={22} />
              </a>

              <a
                href="https://www.linkedin.com/in/roshan-kumar-kumawat/"
                target="_blank"
                rel="noreferrer"
                className="bg-zinc-900 border border-zinc-700 p-3 rounded-xl hover:border-blue-500 hover:-translate-y-1 transition-all"
              >
                <FaLinkedin size={22} />
              </a>

              <a
                href="mailto:roshankumawat2022@gmail.com"
                className="bg-zinc-900 border border-zinc-700 p-3 rounded-xl hover:border-blue-500 hover:-translate-y-1 transition-all"
              >
                <FaEnvelope size={22} />
              </a>

            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-zinc-800 pt-6">

          <div className="flex flex-col md:flex-row items-center justify-between gap-4">

            <p className="text-gray-500 text-sm text-center md:text-left">
              © 2026 Roshan Kumar Kumawat. All Rights Reserved.
            </p>

            <p className="text-gray-600 text-sm">
              Built with React.js & Tailwind CSS
            </p>

            {/* Back To Top */}
            <a
              href="#home"
              className="
                bg-blue-600
                hover:bg-blue-700
                p-3
                rounded-full
                transition-all
                hover:scale-110
              "
            >
              <FaArrowUp />
            </a>

          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;