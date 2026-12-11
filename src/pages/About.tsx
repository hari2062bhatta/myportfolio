
import {
  FaCode,
  FaGraduationCap,
  FaLaptopCode,
  FaLightbulb,
} from "react-icons/fa";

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

        <div className="grid lg:grid-cols-2 gap-14 items-start">

          {/* Introduction */}
          <div>
            <h3 className="text-2xl md:text-3xl font-semibold leading-snug mb-6">
              I'm Hari Bhatta, a passionate{" "}
              <span className="text-blue-400">
                Full Stack MERN Developer.
              </span>
            </h3>

            <p className="text-slate-400 leading-8 mb-5">
              I am a BSc CSIT undergraduate at Bhaktapur Multiple
              Campus, affiliated with Tribhuvan University, Nepal.
              I enjoy building modern web applications and solving
              real-world problems through technology.
            </p>

            <p className="text-slate-400 leading-8 mb-6">
              My primary focus is full-stack web development using
              JavaScript, TypeScript, React, Node.js, Express.js,
              and MongoDB. I enjoy working on both frontend and
              backend development, building REST APIs, and
              implementing practical application features.
            </p>

            <p className="text-slate-400 leading-8">
              I believe in continuous learning and improving my
              problem-solving skills by building real-world projects
              and exploring new technologies.
            </p>

            {/* Development Focus */}
            <div className="mt-10 flex items-center gap-4 border-l-2 border-blue-500 pl-5">
              <FaLightbulb className="text-blue-400 text-2xl shrink-0" />
              <div>
                <h4 className="font-semibold text-white">
                  Always Learning, Always Building
                </h4>
                <p className="text-sm text-slate-400 mt-1">
                  Focused on writing better code and building useful applications.
                </p>
              </div>
            </div>
          </div>

          {/* Education & Development */}
          <div className="space-y-5">

            {/* Education Card */}
            <div className="border border-slate-800 bg-[#0d121d] p-6 hover:border-blue-500/50 transition duration-300">
              <div className="flex items-center gap-4 mb-5">
                <div className="bg-blue-500/10 p-4 rounded-lg">
                  <FaGraduationCap className="text-blue-400 text-2xl" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold">
                    Education
                  </h4>
                  <p className="text-sm text-slate-500">
                    Academic Background
                  </p>
                </div>
              </div>

              <h5 className="text-white font-semibold text-lg">
                Bachelor of Science in Computer Science and Information Technology
              </h5>

              <p className="text-blue-400 mt-2">
                Bhaktapur Multiple Campus
              </p>

              <p className="text-sm text-slate-400 mt-1">
                Tribhuvan University, Nepal
              </p>

              <div className="mt-4 pt-4 border-t border-slate-800">
                <span className="text-sm text-slate-400">
                  BSc CSIT · 8th Semester
                </span>
              </div>
            </div>

            {/* Development Card */}
            <div className="border border-slate-800 bg-[#0d121d] p-6 hover:border-blue-500/50 transition duration-300">
              <div className="flex items-center gap-4 mb-5">
                <div className="bg-blue-500/10 p-4 rounded-lg">
                  <FaLaptopCode className="text-blue-400 text-2xl" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold">
                    Development
                  </h4>
                  <p className="text-sm text-slate-500">
                    What I Do
                  </p>
                </div>
              </div>

              <h5 className="text-white font-semibold text-lg">
                Full Stack Web Development
              </h5>

              <p className="text-slate-400 text-sm mt-2 leading-7">
                Building responsive user interfaces, developing
                RESTful APIs, managing databases, and implementing
                authentication systems.
              </p>
            </div>

            {/* Technologies */}
            <div className="border border-slate-800 bg-[#0d121d] p-6 hover:border-blue-500/50 transition duration-300">
              <div className="flex items-center gap-3 mb-5">
                <FaCode className="text-blue-400 text-xl" />
                <h4 className="text-xl font-semibold">
                  Technologies I Work With
                </h4>
              </div>

              <div className="flex flex-wrap gap-3">
                {[
                  "JavaScript",
                  "TypeScript",
                  "React.js",
                  "Node.js",
                  "Express.js",
                  "MongoDB",
                  "PostgresSQL",
                  "Tailwind CSS",
                  "Git & GitHub",
                  "REST APIs",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="border border-slate-700 bg-slate-800/30 text-slate-300 px-4 py-2 rounded-md text-sm hover:border-blue-500 hover:text-blue-400 transition"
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
