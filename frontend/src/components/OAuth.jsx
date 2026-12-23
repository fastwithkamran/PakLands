import { GoogleAuthProvider, getAuth, signInWithPopup } from "firebase/auth";
import { toast } from "react-hot-toast";
import { app } from "../firebase.js";
import { useDispatch } from "react-redux";
import { loginSuccess, loginFailure } from "../redux/user/userSlice.js";
import { useNavigate } from "react-router";
import { FcGoogle } from "react-icons/fc";

function OAuth() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleGoogleClick = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const auth = getAuth(app);

      const result = await signInWithPopup(auth, provider);

      const response = await fetch(
        `${import.meta.env.VITE_FRONTEND_URL}/user/google`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-type": "application/json",
          },
          body: JSON.stringify({
            fullName: result.user.displayName,
            email: result.user.email,
            avator: result.user.photoURL,
          }),
        },
      );
      const data = await response.json();
      dispatch(loginSuccess(data));
      navigate("/");
      toast.success("Welcome to PAKLANDS!");
    } catch (error) {
      dispatch(loginFailure(error.message));
    }
  };
  return (
    <button
      type="button"
      onClick={handleGoogleClick}
      className="flex items-center justify-center gap-2 bg-slate-300 text-slate-700 font-bold p-3 flex-nowrap rounded-lg uppercase hover:opacity-65"
    >
      <FcGoogle className="text-xl" />
      Continue with Google
    </button>
  );
}

export default OAuth;
