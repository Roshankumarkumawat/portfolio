import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-black/80 backdrop-blur-md z-50 border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <a
          href="#home"
          className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent"
        >
          Roshan Kumar
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-8 text-sm font-medium">
          <a href="#about" className="hover:text-blue-400 transition">About</a>

          <a href="#skills" className="hover:text-blue-400 transition">Skills</a>

          <a href="#education" className="hover:text-blue-400 transition">
            Education
          </a>

          <a href="#certificates" className="hover:text-blue-400 transition">
            Certificates
          </a>

          <a href="#experience" className="hover:text-blue-400 transition">
            Experience
          </a>

          <a href="#achievements" className="hover:text-blue-400 transition">
            Achievements
          </a>

          <a href="#projects" className="hover:text-blue-400 transition">
            Projects
          </a>

          <a href="#contact" className="hover:text-blue-400 transition">
            Contact
          </a>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-2xl"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-zinc-900 border-t border-zinc-800">
          <div className="flex flex-col text-center py-4 space-y-4">

            <a href="#about" onClick={() => setMenuOpen(false)}>
              About
            </a>

            <a href="#skills" onClick={() => setMenuOpen(false)}>
              Skills
            </a>

            <a href="#education" onClick={() => setMenuOpen(false)}>
              Education
            </a>

            <a href="#certificates" onClick={() => setMenuOpen(false)}>
              Certificates
            </a>

            <a href="#experience" onClick={() => setMenuOpen(false)}>
              Experience
            </a>

            <a href="#achievements" onClick={() => setMenuOpen(false)}>
              Achievements
            </a>

            <a href="#projects" onClick={() => setMenuOpen(false)}>
              Projects
            </a>

            <a href="#contact" onClick={() => setMenuOpen(false)}>
              Contact
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;