import { Navbar } from "./components";
import { Footer } from "./components";
import { Outlet } from "react-router";
import { Toaster } from "react-hot-toast";
import { Loader } from "./components";
import { useSelector } from "react-redux";
import { useEffect } from "react";

function App() {
  const { loading } = useSelector((state) => state.user);

  useEffect(() => {}, [loading]);

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <>
          <div>
            <Toaster position="top-center" />
          </div>
          <div className="flex flex-col min-h-dvh w-full overflow-x-hidden bg-neutral-200">
            <nav className="mb-3">
              <Navbar />
            </nav>
            <main className="flex flex-col grow items-center p-auto">
              <Outlet />
            </main>
            <footer className="mt-3">
              <Footer />
            </footer>
          </div>
        </>
      )}
    </>
  );
}

export default App;
