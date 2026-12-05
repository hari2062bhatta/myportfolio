
import { useState } from "react";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import { FaDownload } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    {name:"Certification",href:"#certificaton"},
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-slate-950/95 backdrop-blur-md border-b border-slate-800">

      <div className="max-w-7xl mx-auto px-5 md:px-10 py-4 flex items-center justify-between">

        {/* Logo */}
        <a href="#home" className="text-2xl font-bold text-white">
          Portfolio<span className="text-blue-500">.</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-slate-300 hover:text-blue-400 transition duration-300 text-sm font-medium"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop Download CV */}
        <a
          href="/Hari-Bhatta-CV.pdf"
          download="Hari-Bhatta-CV.pdf"
          className="hidden md:flex items-center gap-2 border border-slate-600 hover:border-blue-500 hover:text-blue-400 text-white px-5 py-2.5 text-sm font-medium transition"
        >
          <FaDownload />
          Download CV
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white text-2xl"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <HiOutlineX /> : <HiOutlineMenu />}
        </button>

      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <nav className="md:hidden bg-slate-900 border-t border-slate-800 px-5 py-5 flex flex-col gap-4">

          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-slate-300 hover:text-blue-400 transition font-medium py-1"
            >
              {link.name}
            </a>
          ))}

          {/* Mobile Download CV */}
          <a
            href="/Hari-Bhatta-CV.pdf"
            download="Hari-Bhatta-CV.pdf"
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 font-medium transition"
          >
            <FaDownload />
            Download CV
          </a>

        </nav>
      )}

    </header>
  );
};

export default Navbar;
