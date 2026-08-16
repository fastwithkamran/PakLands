import { Lottie } from "lottie-react";

function Loader() {
  return (
    <>
      <div className="w-full h-screen flex items-center justify-center">
        <div className="w-72 h-72">
          <Lottie src="/animations/LoaderHome.json" autoplay loop />
        </div>
      </div>
    </>
  );
}

export default Loader;
