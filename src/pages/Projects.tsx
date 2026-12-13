
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    number: "01",
    title: "Everest Momo",
    category: "MERN Stack E-commerce",
    description:
      "A full-stack momo restaurant website that allows customers to explore food items, view the menu, and place orders online. Built with a responsive interface and backend API integration with deployments.",
    technologies: [
      "React",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
    ],
    github: "https://github.com/hari2062bhatta/everest_momo_frontend",
    live: "https://everest-momo-frontend-hari.vercel.app/",
    status: "Completed",
  },
  {
    number: "02",
    title: "Cyberbullying Detection System",
    category: "MERN Stack + Machine Learning",
    description:
      "A social media-style web application developed as a final-year project to detect cyberbullying in user-generated text. I handled the MERN stack development, including frontend interfaces, backend APIs, database integration, and application functionality. The system uses TF-IDF feature extraction and Logistic Regression for text classification to identify potentially harmful content.",
    technologies: [
      "React",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Python",
      "FastAPI",
      "Scikit-learn",
      "Logistic Regression",
      "Tailwind CSS",
    ],
    github: "https://github.com/hari2062bhatta/final_yeaer_project",
    live: "",
    status: "Completed",
  },
  {
    number: "03",
    title: "Electronic Store",
    category: "Full Stack E-commerce",
    description:
      "An electronics e-commerce application where users can browse products, view product details, manage their shopping cart, and place orders. Includes authentication and product management.",
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Tailwind CSS",
    ],
    github: "https://github.com/hari2062bhatta/electronic_store_backend-neon",
    live: "",
    status: "In Progress",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="bg-[#080b12] text-white py-24 px-5 md:px-10"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-14">
          <p className="text-blue-500 text-sm font-semibold tracking-[0.25em] uppercase mb-3">
            My Work
          </p>

          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Featured Projects
            <span className="text-blue-500">.</span>
          </h2>

          <p className="text-slate-400 max-w-2xl leading-relaxed">
            Here are some of the projects I've developed using modern
            technologies and full-stack development practices.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <article
              key={project.number}
              className="group border border-slate-800 bg-slate-900/40 p-7 md:p-9 hover:border-blue-500/60 transition duration-300 flex flex-col"
            >
              {/* Project Number, Status and Links */}
              <div className="flex justify-between items-center mb-10 gap-3">
                <span className="text-blue-500 font-semibold text-sm">
                  PROJECT {project.number}
                </span>

                <div className="flex items-center gap-4">
                  {/* Status Badge */}
                  <span
                    className={`text-xs font-medium px-3 py-1 rounded-full border whitespace-nowrap ${
                      project.status === "Completed"
                        ? "bg-green-500/10 text-green-400 border-green-500/30"
                        : "bg-yellow-500/10 text-yellow-400 border-yellow-500/30"
                    }`}
                  >
                    {project.status}
                  </span>

                  {/* Project Links */}
                  <div className="flex gap-4">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} GitHub`}
                        className="text-slate-400 hover:text-blue-400 transition"
                      >
                        <FaGithub size={21} />
                      </a>
                    )}

                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} live demo`}
                        className="text-slate-400 hover:text-blue-400 transition"
                      >
                        <FaExternalLinkAlt size={18} />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Project Details */}
              <p className="text-blue-400 text-xs uppercase tracking-widest mb-3">
                {project.category}
              </p>

              <h3 className="text-2xl md:text-3xl font-bold mb-5 group-hover:text-blue-400 transition">
                {project.title}
              </h3>

              <p className="text-slate-400 leading-7 text-sm md:text-base mb-9 grow">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="border-t border-slate-800 pt-6">
                <p className="text-xs text-slate-500 uppercase tracking-widest mb-4">
                  Technologies Used
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs text-slate-300 bg-slate-800 px-3 py-2"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
