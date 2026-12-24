import { Link } from "react-router";
import {
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaWikipediaW,
} from "react-icons/fa";

function Footer() {
  return (
    <>
      <div className="w-full mt-10">
        <div className="grid md:grid-cols-4 grid-cols-1 bg-slate-300 border-t border-slate-900 md:p-3 p-1 gap-4">
          <div className="flex flex-col items-center text-center">
            <img
              src="/favicon.png"
              alt="Logo"
              className="w-20 h-auto object-cover rounded-3xl"
            />
            <p className="text-slate-900 text-sm">
              Find your property online! <br />
              Student Full-Stack Demo Project
            </p>
          </div>

          <div className="grid grid-cols-3 md:contents">
            <div className="flex flex-col items-center text-center">
              <h3 className="flex font-medium text-slate-900 text-2xl">
                <span className="hidden md:block mr-2">Quick</span>{" "}
                <span>Links</span>
              </h3>
              <div className="flex flex-col">
                <Link
                  to="/search"
                  className="text-slate-600 cursor-pointer hover:text-blue-700 hover:underline"
                >
                  Search
                </Link>
                <Link
                  to="/login"
                  className="text-slate-600 cursor-pointer hover:text-blue-700 hover:underline"
                >
                  Login
                </Link>
                <Link
                  to="/"
                  className="text-slate-600 cursor-pointer hover:text-blue-700 hover:underline"
                >
                  Home
                </Link>
              </div>
            </div>

            <div className="flex flex-col text-center">
              <h3 className="font-medium text-slate-900 text-2xl">Support</h3>
              <div className="flex flex-col items-center">
                <Link
                  to="/about"
                  className="text-slate-600 hover:text-blue-600 hover:underline flex justify-start cursor-pointer"
                >
                  About
                </Link>
                <Link
                  to="/search"
                  className="text-slate-600 hover:text-blue-600 hover:underline flex justify-start cursor-pointer"
                >
                  Listings
                </Link>
                <a
                  target="_blank"
                  href="https://fastwithkamran.vercel.app"
                  rel="noopener noreferrer"
                  className="text-slate-600 hover:text-blue-600 hover:underline flex justify-start cursor-pointer"
                >
                  Developer
                </a>
              </div>
            </div>

            <div className="flex flex-col items-center mb-2">
              <h3 className="font-medium text-slate-900 text-2xl">Connect</h3>
              <div className="flex flex-row gap-2 mt-2">
                <a href="https://www.instagram.com">
                  <FaInstagram className="w-8 h-8 object-cover rounded-2xl" />
                </a>

                <a href="https://fastwithkamran.vercel.app">
                  <FaWikipediaW className="w-8 h-8 object-cover rounded-2xl" />
                </a>
              </div>

              <div className="flex flex-row gap-2 mt-2">
                <a href="https://www.linkedin.com/in/fastwithkamran/">
                  <FaGithub className="w-8 h-8 object-cover rounded-2xl" />
                </a>
                <a href="https://github.com/fastwithkamran">
                  <FaLinkedin className="w-8 h-8 object-cover rounded-2xl" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="text-sm border-t border-slate-400 text-center bg-slate-600 text-slack-300">
        © 2026 PakLands •{" "}
        <a
          target="_blank"
          href="https://fastwithkamran.vercel.app"
          rel="noopener noreferrer"
          className="font-medium text-blue-500"
        >
          fastwithkamran
        </a>
      </div>
    </>
  );
}

export default Footer;
