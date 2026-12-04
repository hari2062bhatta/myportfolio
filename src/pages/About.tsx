
import about from "../assets/aboutme.jpeg";
import { FaCode, FaGraduationCap, FaLaptopCode } from "react-icons/fa";

const About = () => {
  return (
    <section
      id="about"
      className="bg-[#080b12] text-white py-24 px-5 md:px-10"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="mb-16">
          <p className="text-blue-400 uppercase tracking-[4px] text-sm mb-3">
            Get to know me
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            About <span className="text-blue-500">Me.</span>
          </h2>

          <div className="w-16 h-1 bg-blue-500 mt-5"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-14 items-center">

          {/* Left Image */}
          <div className="relative max-w-md mx-auto w-full">

            <div className="absolute -top-4 -left-4 w-full h-full border border-blue-500/40"></div>

            <img
              src={about}
              alt="Hari Bhatta"
              className="relative w-full h-[400px] md:h-[480px] object-cover"
            />

          </div>

          {/* Right Content */}
          <div>

            <h3 className="text-2xl md:text-3xl font-semibold leading-snug mb-6">
              I'm Hari Bhatta, a passionate{" "}
              <span className="text-blue-400">
                Full Stack MERN Developer.
              </span>
            </h3>

            <p className="text-slate-400 leading-8 mb-5">
              I am a BSc CSIT student at Bhaktapur Multiple Campus,
              affiliated with Tribhuvan University. I enjoy developing
              modern web applications and solving real-world problems
              through technology.
            </p>

            <p className="text-slate-400 leading-8 mb-8">
              My main focus is full-stack web development using
              JavaScript, TypeScript, React, Node.js, Express.js and
              MongoDB. I am continuously learning new technologies
              and improving my development skills through practical projects.
            </p>

            {/* Information Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              <div className="border border-slate-800 p-5 hover:border-blue-500/50 transition">
                <FaGraduationCap color="text-blue-400 text-2xl mb-3" />
                <h4 className="text-white font-semibold mb-1">
                  Education
                </h4>
                <p className="text-sm text-slate-400">
                  BSc CSIT
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Tribhuvan University
                </p>
              </div>

              <div className="border border-slate-800 p-5 hover:border-blue-500/50 transition">
                <FaLaptopCode color="text-blue-400 text-2xl mb-3" />
                <h4 className="text-white font-semibold mb-1">
                  Development
                </h4>
                <p className="text-sm text-slate-400">
                  Full Stack Development
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  MERN Stack & TypeScript
                </p>
              </div>

            </div>

            {/* Skills */}
            <div className="mt-8">
              <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
                <FaCode color="text-blue-400" />
                Technologies I Work With
              </h4>

              <div className="flex flex-wrap gap-3">
                {[
                  "JavaScript",
                  "TypeScript",
                  "React",
                  "Node.js",
                  "Express.js",
                  "MongoDB",
                  "Tailwind CSS",
                  "Git",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="border border-slate-700 text-slate-300 px-4 py-2 text-sm hover:border-blue-500 hover:text-blue-400 transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
