import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaPhone,
  FaPaperPlane,
} from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="py-24 px-6 max-w-7xl mx-auto"
    >
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
        Contact Me
      </h2>

      <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
        I'm currently looking for internship and entry-level opportunities.
        Feel free to connect with me through email, LinkedIn or GitHub.
      </p>

      <div className="grid md:grid-cols-2 gap-6">

        {/* Email */}
        <div className="bg-zinc-900 border border-zinc-700 p-6 rounded-3xl hover:border-blue-500 hover:-translate-y-2 transition-all duration-300">
          <div className="flex items-start gap-4">
            <FaEnvelope className="text-3xl text-blue-400 mt-1" />

            <div>
              <h3 className="text-xl font-semibold mb-2">
                Email
              </h3>

              <p className="text-gray-300">
                roshankumawat2022@gmail.com
              </p>

              <p className="text-gray-300">
                kumawatroshan2004@gmail.com
              </p>
            </div>
          </div>
        </div>

        {/* Phone */}
        <div className="bg-zinc-900 border border-zinc-700 p-6 rounded-3xl hover:border-blue-500 hover:-translate-y-2 transition-all duration-300">
          <div className="flex items-start gap-4">
            <FaPhone className="text-3xl text-blue-400 mt-1" />

            <div>
              <h3 className="text-xl font-semibold mb-2">
                Phone
              </h3>

              <p className="text-gray-300">
                +91 7357168894
              </p>
            </div>
          </div>
        </div>

        {/* GitHub */}
        <div className="bg-zinc-900 border border-zinc-700 p-6 rounded-3xl hover:border-blue-500 hover:-translate-y-2 transition-all duration-300">
          <div className="flex items-start gap-4">
            <FaGithub className="text-3xl text-blue-400 mt-1" />

            <div>
              <h3 className="text-xl font-semibold mb-2">
                GitHub
              </h3>

              <a
                href="https://github.com/Roshankumarkumawat"
                target="_blank"
                rel="noreferrer"
                className="text-blue-400 hover:underline"
              >
                github.com/Roshankumarkumawat
              </a>
            </div>
          </div>
        </div>

        {/* LinkedIn */}
        <div className="bg-zinc-900 border border-zinc-700 p-6 rounded-3xl hover:border-blue-500 hover:-translate-y-2 transition-all duration-300">
          <div className="flex items-start gap-4">
            <FaLinkedin className="text-3xl text-blue-400 mt-1" />

            <div>
              <h3 className="text-xl font-semibold mb-2">
                LinkedIn
              </h3>

              <a
                href="https://www.linkedin.com/in/roshan-kumar-kumawat/"
                target="_blank"
                rel="noreferrer"
                className="text-blue-400 hover:underline"
              >
                View LinkedIn Profile
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* CTA */}
      <div className="text-center mt-14">
        <a
          href="mailto:roshankumawat2022@gmail.com"
          className="
            inline-flex
            items-center
            gap-3
            bg-blue-600
            hover:bg-blue-700
            px-8
            py-4
            rounded-xl
            font-semibold
            transition-all
            duration-300
          "
        >
          <FaPaperPlane />
          Let's Connect
        </a>
      </div>
    </section>
  );
}

export default Contact;