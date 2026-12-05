
import {
  FaCertificate,
  FaExternalLinkAlt,
  FaCheckCircle,
} from "react-icons/fa";

const Certificate= () => {
  return (
    <section
      id="certificaton"
      className="bg-[#080b12] text-white py-24 px-5 md:px-10"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="mb-14">
          <p className="text-blue-400 uppercase tracking-[4px] text-sm mb-3">
            My Achievements
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Certifications<span className="text-blue-500">.</span>
          </h2>

          <div className="w-16 h-1 bg-blue-500 mt-5"></div>
        </div>

        {/* Certification Card */}
        <div className="max-w-3xl border border-slate-800 bg-[#0d121d] p-7 md:p-9 hover:border-blue-500/50 transition duration-300">

          <div className="flex flex-col sm:flex-row gap-6">

            <div className="w-16 h-16 shrink-0 flex items-center justify-center bg-blue-500/10 rounded-xl">
              <FaCertificate className="text-blue-400 text-3xl" />
            </div>

            <div className="flex-1">

              <div className="flex items-center gap-2 mb-3">
                <FaCheckCircle className="text-green-400" />
                <span className="text-xs text-green-400 uppercase tracking-wider">
                  Professional Training
                </span>
              </div>

              <h3 className="text-xl md:text-2xl font-semibold mb-3">
                Full Stack MERN Development
              </h3>

              <p className="text-blue-400 font-medium mb-3">
                Soft Yatri Academy
              </p>

              <p className="text-slate-400 leading-7 text-sm mb-5">
                Training focused on full-stack web development
                using MongoDB, Express.js, React.js, and Node.js,
                including frontend development, backend APIs,
                database management, and application development.
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {["MongoDB", "Express.js", "React.js", "Node.js", "JavaScript"].map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-3 py-2 bg-slate-800 text-slate-300 rounded"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <a
                href="https://www.linkedin.com/company/softyatri-official/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition text-sm"
              >
                View Organization
                <FaExternalLinkAlt className="text-xs" />
              </a>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Certificate;
