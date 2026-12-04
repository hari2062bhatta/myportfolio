
import { useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaPaperPlane,
} from "react-icons/fa";

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {

  e.preventDefault();

  const form = e.currentTarget; // Store form before await

  setLoading(true);
  setStatus("");

  try {
    await emailjs.sendForm(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      form,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    );

    setStatus("Your message has been sent successfully!");
    setIsError(false);

    form.reset(); // Now works

  } catch (error) {
    console.error("Email sending failed:", error);
    setStatus("Something went wrong. Please try again.");
    setIsError(true);

  } finally {
    setLoading(false);
  }
};
  return (
    <section
      id="contact"
      className="bg-[#080b12] text-white py-24 px-5 md:px-10"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="mb-16">
          <p className="text-blue-400 uppercase tracking-[4px] text-sm mb-3">
            Get in touch
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Let's <span className="text-blue-500">Connect.</span>
          </h2>

          <div className="w-16 h-1 bg-blue-500 mt-5"></div>

          <p className="text-slate-400 mt-5 max-w-xl leading-7">
            Have a project in mind, a job opportunity, or just want to
            say hello? Feel free to send me a message.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">

          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-semibold mb-8">
              Contact Information
            </h3>

            <div className="space-y-8">

              <div className="flex items-center gap-5">
                <div className="bg-slate-900 border border-slate-800 p-4">
                  <FaEnvelope color="text-blue-400 text-xl" />
                </div>

                <div>
                  <h4 className="font-medium mb-1">Email Address</h4>
                  <a
                    href="mailto:mrharibhatta2005@gmail.com"
                    className="text-slate-400 hover:text-blue-400 transition break-all"
                  >
                    mrharibhatta2005@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <div className="bg-slate-900 border border-slate-800 p-4">
                  <FaMapMarkerAlt color="text-blue-400 text-xl" />
                </div>

                <div>
                  <h4 className="font-medium mb-1">Location</h4>
                  <p className="text-slate-400">Bhaktapur, Nepal</p>
                </div>
              </div>

            </div>

            {/* Social Links */}
            <div className="mt-12">
              <h4 className="font-semibold mb-5">Follow Me</h4>

              <div className="flex gap-5">
                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="text-slate-400 hover:text-blue-400 transition"
                >
                  <FaGithub size={25} />
                </a>

                <a
                  href="https://linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="text-slate-400 hover:text-blue-400 transition"
                >
                  <FaLinkedin size={25} />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-slate-900/40 border border-slate-800 p-6 md:p-8">

            <h3 className="text-xl font-semibold mb-7">
              Send Me a Message
            </h3>

            <form onSubmit={(e)=>handleSubmit(e)} className="space-y-5">

              <div>
                <label className="block text-sm text-slate-300 mb-2">
                  Your Name
                </label>

                <input
                  type="text"
                  name="from_name"
                  placeholder="Enter your name"
                  required
                  maxLength={100}
                  className="w-full bg-[#080b12] border border-slate-700 px-4 py-3 text-white outline-none focus:border-blue-500 transition"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-300 mb-2">
                  Your Email
                </label>

                <input
                  type="email"
                  name="from_email"
                  placeholder="Enter your email"
                  required
                  maxLength={150}
                  className="w-full bg-[#080b12] border border-slate-700 px-4 py-3 text-white outline-none focus:border-blue-500 transition"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-300 mb-2">
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  placeholder="Enter subject"
                  required
                  maxLength={150}
                  className="w-full bg-[#080b12] border border-slate-700 px-4 py-3 text-white outline-none focus:border-blue-500 transition"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-300 mb-2">
                  Message
                </label>

                <textarea
                  name="message"
                  rows={5}
                  placeholder="Write your message..."
                  required
                  maxLength={3000}
                  className="w-full bg-[#080b12] border border-slate-700 px-4 py-3 text-white outline-none focus:border-blue-500 transition resize-none"
                />
              </div>

              {/* Success / Error Message */}
              {status && (
                <p className={`text-sm ${isError ? "text-red-400" : "text-green-400"}`}>
                  {status}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white py-3.5 font-semibold transition"
              >
                {loading ? "Sending..." : "Send Message"}
                {!loading && <FaPaperPlane />}
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
