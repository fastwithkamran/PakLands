import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { toast } from "react-hot-toast";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  updateUserStart,
  updateUserSuccess,
  updateUserFailure,
  deleteUserStart,
  deleteUserSuccess,
  deleteUserFailure,
} from "../redux/user/userSlice.js";
import Loader from "../components/Loader.jsx";

function Profile() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { loading, currentUser } = useSelector((state) => state.user);
  const [Loading, setLoading] = useState(false);
  const [avatorURL, setAvatorURL] = useState(
    currentUser.avator.url
      ? currentUser.avator.url
      : "data:image/jpeg;base64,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",
  );
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_FRONTEND_URL}/user/verify-auth`,
          {
            method: "GET",
            credentials: "include",
          },
        );

        const result = await response.json();

        if (!response.ok) {
          navigate("/login");
          dispatch(deleteUserFailure(result.message));
        }
      } catch (error) {
        navigate("/");
        dispatch(deleteUserFailure(error.message));
      }
    };
    fetchData();
  }, [navigate, dispatch]);

  const handleUpdateProfile = async (data) => {
    try {
      const formData = new FormData();

      if (data.fullName) {
        formData.append("fullName", data.fullName);
      }
      if (data.email) {
        formData.append("email", data.email);
      }

      if (data.avator && data.avator.length > 0) {
        formData.append("avator", data.avator[0]);
      }

      dispatch(updateUserStart());

      const response = await fetch(
        `${import.meta.env.VITE_FRONTEND_URL}/profile/profile-update/${currentUser._id}`,
        {
          method: "PATCH",
          body: formData,
          credentials: "include",
        },
      );

      const result = await response.json();

      if (response.ok) {
        dispatch(updateUserSuccess(result));
        toast.success("Profile Updated Successfully!!");

        reset();
      } else {
        dispatch(updateUserFailure(result.message));
      }
    } catch (error) {
      dispatch(updateUserFailure(error.message));
    }
  };

  const handleAccountDelete = async () => {
    try {
      dispatch(deleteUserStart());
      const response = await fetch(
        `${import.meta.env.VITE_FRONTEND_URL}/user/delete/${currentUser._id}`,
        {
          method: "DELETE",
          credentials: "include",
        },
      );

      const result = await response.json();

      if (response.ok) {
        navigate("/");

        setTimeout(() => {
          dispatch(deleteUserSuccess(result));
          toast.success("Account Deleted");
        }, 100);
      } else {
        dispatch(deleteUserFailure(result.message));
      }
    } catch (error) {
      dispatch(deleteUserFailure(error.message));
    }
  };

  const handleUpdatePassword = async (data) => {
    try {
      const formData = new FormData();

      if (!data.password) {
        toast.error("Current Password Not Found");
        return;
      }

      if (!data.newpassword) {
        toast.error("New Password Not Found");
        return;
      }

      setLoading(true);
      formData.append("currentpassword", data.password);
      formData.append("newpassword", data.newpassword);

      const response = await fetch(
        `${import.meta.env.VITE_FRONTEND_URL}/profile/update-password/${currentUser._id}`,
        {
          method: "PATCH",
          body: formData,
          credentials: "include",
        },
      );

      const result = await response.json();

      if (response.ok) {
        toast.success(result.message);
      } else {
        toast.error(result.message);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      toast.error(error.message);
    }
  };

  return (
    <>
      {loading ? (
        <Loader />
      ) : !currentUser ? (
        navigate("/login")
      ) : (
        <>
          <div className="mr-auto ml-2">
            <button
              onClick={() => navigate(-1)}
              className="text-2xl font-medium text-slate-500 hover:text-blue-600"
            >
              Back
            </button>
          </div>

          <h1 className="font-bold text-3xl mb-2">Profile</h1>

          <form
            encType="multipart/form-data"
            onSubmit={handleSubmit(handleUpdateProfile)}
            className="w-full max-w-md gap-1 p-6 flex flex-col"
          >
            <label htmlFor="avator" className="flex justify-center">
              <img
                src={avatorURL}
                alt="Avator"
                className="w-20 h-20 object-cover rounded-full cursor-pointer"
              />
            </label>
            <input
              hidden
              id="avator"
              type="file"
              accept="image/*"
              {...register("avator", {
                onChange: (e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    if (avatorURL.startsWith("blob:"))
                      URL.revokeObjectURL(avatorURL);
                  }
                  setAvatorURL(URL.createObjectURL(file));
                  toast.success("Click Update to Upload Image");
                },
              })}
            />
            <label className="font-bold text-gray-600">
              Full Name: {currentUser.fullName}
            </label>
            <input
              className="border-none bg-amber-50 p-3 rounded-lg w-full"
              type="text"
              {...register("fullName")}
              placeholder="Update your full name"
            />
            <label className="font-bold mt-3 text-gray-600">
              Email: {currentUser.email}
            </label>
            <input
              className="border-none bg-amber-50 p-3 rounded-lg w-full"
              type="text"
              {...register("email", {
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: "Please provide a valid Email",
                },
              })}
              placeholder="Update your email"
            />
            {errors?.email && (
              <p className="text-sm text-center text-red-600">
                {errors.email.message}
              </p>
            )}
            <button
              disabled={Loading}
              type="submit"
              className="bg-slate-700 disabled:opacity-80 text-white font-bold p-3 rounded-lg hover:opacity-95 mt-3"
            >
              {Loading ? "Loading..." : "Update Account"}
            </button>
          </form>

          <form
            encType="multipart/form-data"
            onSubmit={handleSubmit(handleUpdatePassword)}
            className="max-w-md w-full gap-1 p-6 flex flex-col mt-5"
          >
            <label className="font-bold text-gray-600">Current Password</label>
            <input
              className="border-none bg-amber-50 p-3 rounded-lg w-full5"
              type="password"
              {...register("password")}
              placeholder="Enter your current password"
            />
            <label className="font-bold text-gray-600 mt-3">New Password</label>
            <input
              className="border-none bg-amber-50 p-3 rounded-lg w-full"
              type="password"
              {...register("newpassword")}
              placeholder="Enter your new password"
            />

            <button
              disabled={Loading}
              type="submit"
              className="bg-slate-700 disabled:opacity-80 text-white font-bold p-3 rounded-lg hover:opacity-95 mt-3"
            >
              {Loading ? "Loading..." : "Update Password"}
            </button>
          </form>

          <div className="text-2xl mt-5 text-red-600 font-bold">
            Delete Account
          </div>
          <div className="max-w-md w-full gap-1 p-6 flex flex-col mb-5">
            <button
              disabled={Loading}
              onClick={handleAccountDelete}
              type="submit"
              className="bg-red-600 disabled:opacity-80 text-white font-bold p-3 rounded-lg hover:opacity-95"
            >
              {Loading ? "Loading..." : "Delete Account"}
            </button>
          </div>
        </>
      )}
    </>
  );
}

export default Profile;
