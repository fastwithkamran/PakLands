import { GoogleAuthProvider, getAuth, signInWithPopup } from "firebase/auth";
import { toast } from "react-hot-toast";
import { app } from "../firebase.js";
import { useDispatch } from "react-redux";
import { loginSuccess, loginFailure } from "../redux/user/userSlice.js";
import { useNavigate } from "react-router";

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
      className="bg-red-700 text-white p-3 flex-nowrap rounded-lg uppercase hover:opacity-65"
    >
      Continue with Google
    </button>
  );
}

export default OAuth;
