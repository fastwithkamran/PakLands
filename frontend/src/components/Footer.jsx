import { Link } from "react-router";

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

          <div className="flex flex-col text-center">
            <h3 className="font-medium text-slate-900 text-2xl">Quick Links</h3>
            <div className="flex flex-col">
              <Link
                to="/search"
                className="text-slate-600 cursor-pointer hover:text-blue-700 hover:underline"
              >
                Home
              </Link>
              <Link
                to="/login"
                className="text-slate-600 cursor-pointer hover:text-blue-700 hover:underline"
              >
                Login
              </Link>
              <Link
                to="/profile"
                className="text-slate-600 cursor-pointer hover:text-blue-700 hover:underline"
              >
                Profile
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
                <img
                  className="w-8 h-8 rounded-2xl"
                  src="https://img.freepik.com/premium-vector/instagram-logo_976174-11.jpg?semt=ais_hybrid&w=740&q=80"
                />
              </a>

              <a href="https://www.facebook.com">
                <img
                  className="w-8 h-8 rounded-2xl"
                  src="https://play-lh.googleusercontent.com/KCMTYuiTrKom4Vyf0G4foetVOwhKWzNbHWumV73IXexAIy5TTgZipL52WTt8ICL-oIo"
                />
              </a>
            </div>

            <div className="flex flex-row gap-2 mt-2">
              <a href="https://www.linkedin.com">
                <img
                  className="w-8 h-8 object-cover rounded-2xl"
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0bGEl9v47XieEtHyj0TqTr1tOXJmib-KHtw&s"
                />
              </a>
              <a href="https://www.twitter.com">
                <img
                  className="w-8 h-8 rounded-2xl"
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/X_%28formerly_Twitter%29_logo_late_2025.svg/250px-X_%28formerly_Twitter%29_logo_late_2025.svg.png"
                />
              </a>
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
