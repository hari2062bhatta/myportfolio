
import hero from "../assets/hero.jpeg";

const Home = () => {
  return (
    <section
      id="home"
      className="min-h-screen bg-slate-950 text-white flex items-center pt-24 pb-12"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10 w-full">

        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12">

          {/* Left Content */}
          <div className="order-2 md:order-1 text-center md:text-left">

            <p className="text-blue-400 font-semibold tracking-widest uppercase mb-4">
              Welcome to my portfolio
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-5">
              Hi, I'm{" "}
              <span className="text-blue-500">Hari Bhatta</span>
            </h1>

            <h2 className="text-xl sm:text-2xl font-semibold text-slate-300 mb-6">
              Full Stack MERN Developer
            </h2>

            <p className="text-slate-400 leading-8 max-w-lg mx-auto md:mx-0 mb-8">
              I am a passionate developer focused on building modern,
              responsive and user-friendly web applications using
              JavaScript, TypeScript, React, Node.js and MongoDB.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap justify-center md:justify-start gap-4">

              <a
                href="#projects"
                className="bg-blue-600 hover:bg-blue-700 px-7 py-3 rounded-lg font-medium transition"
              >
                View My Projects
              </a>

              <a
                href="#contact"
                className="border border-slate-600 hover:border-blue-500 hover:text-blue-400 px-7 py-3 rounded-lg font-medium transition"
              >
                Contact Me
              </a>

            </div>

            {/* Social Links */}
            <div className="flex justify-center md:justify-start gap-5 mt-9 text-slate-400">

              <a href="https://github.com/" target="_blank" rel="noreferrer"
                className="hover:text-blue-400 transition">
                GitHub
              </a>

              <a href="https://linkedin.com/" target="_blank" rel="noreferrer"
                className="hover:text-blue-400 transition">
                LinkedIn
              </a>

            </div>
          </div>

          {/* Right Image */}
          <div className="order-1 md:order-2 flex justify-center">

            <div className="relative">
              <div className="absolute inset-0 bg-blue-600 rounded-full blur-3xl opacity-20"></div>

              <img
                src={hero}
                alt="Hari Bhatta - Full Stack Developer"
                className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 object-cover rounded-full border-4 border-slate-800 shadow-2xl"
              />
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Home;
