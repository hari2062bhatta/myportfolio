
import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">

      <div className="max-w-7xl mx-auto px-5 md:px-10 py-12">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Logo and Description */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-3">
              Hari<span className="text-blue-500">.</span>
            </h2>

            <p className="text-sm text-slate-400 leading-7 max-w-sm">
              Full Stack MERN Developer passionate about building
              modern, responsive and user-friendly web applications.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 text-sm">
              <a href="#home" className="hover:text-blue-400 transition">Home</a>
              <a href="#about" className="hover:text-blue-400 transition">About</a>
              <a href="#projects" className="hover:text-blue-400 transition">Projects</a>
              <a href="#certification" className="hover:text-blue-400 transition">Certification</a>
              <a href="#contact" className="hover:text-blue-400 transition">Contact</a>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">
              Connect With Me
            </h3>

            <div className="flex gap-4">
              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="p-3 bg-slate-800 rounded-full hover:bg-blue-600 transition"
              >
                <FaGithub size={20} />
              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="p-3 bg-slate-800 rounded-full hover:bg-blue-600 transition"
              >
                <FaLinkedin size={20} />
              </a>

              <a
                href="https://facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="p-3 bg-slate-800 rounded-full hover:bg-blue-600 transition"
              >
                <FaFacebook size={20} />
              </a>

              <a
                href="mailto:your-email@gmail.com"
                aria-label="Email"
                className="p-3 bg-slate-800 rounded-full hover:bg-blue-600 transition"
              >
                <FaEnvelope size={20} />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">

          <p className="text-sm text-slate-500 text-center">
            © {new Date().getFullYear()} Hari Bhatta. All rights reserved.
          </p>

          <a
            href="#home"
            className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition"
          >
            Back to top <FaArrowUp />
          </a>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
