import React, { useContext } from "react";
import Lottie from "react-lottie";
import { NavLink } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import lottieData from "./../../public/Lottie files/Animation - 1734903724199.json"; // Ensure the correct path to the Lottie JSON file
import AuthContext from "../Context/AuthContext";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import auth from "../Firebase/firebase.init";
import { useDarkMode } from "../Context/ThemeContext/DarkmodeContext";

const LoginPage = () => {
  const { signInUser } = useContext(AuthContext);
  const { isDarkMode } = useDarkMode();

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    if (!email || !password) {
      toast.error("Both Email and Password are required.");
      return;
    }

    signInUser(email, password)
      .then((result) => {
        console.log("sign in ", result.user);
        toast.success("Login successful!");
      })
      .catch((error) => {
        console.log(error);
        toast.error("Log in Unsuccessful");
      });

    // Simulate successful login (replace this with your logic or API call)

    e.target.reset(); // Clear the form after login
  };

  const handleGoogleLogin = () => {
    const provider = new GoogleAuthProvider();
    signInWithPopup(auth, provider)
      .then((result) => {
        const user = result.user;
        console.log(user);

        const newUser = {
          email: user.email,
          name: user.displayName,
          photoURL: user.photoURL,
        };

        fetch("https://assignment-11-server-kmj4l66ex-anikaema205s-projects.vercel.app/user", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(newUser),
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.insertedId) {
              toast.success("User registered and login successful!");
            } else {
              toast.error("Failed to save user data!");
            }
          })
          .catch((error) => {
            console.error("Error saving user data:", error);
            toast.error("Error saving user data!");
          });
      })
      .catch((error) => {
        console.error("Error during Google login:", error);
        toast.error("Google login failed!");
      });
  };

  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: lottieData,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };

  return (
    <div
      className={`flex flex-col md:flex-row items-center justify-center py-10 ${
        isDarkMode ? "bg-gray-900" : "bg-gray-100"
      }`}
    >
      <div className="bg-white bg-opacity-55 shadow-md rounded mx-5 px-10 py-6 w-full max-w-sm">
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>
        <form onSubmit={handleLogin}>
          <div className="mb-4">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Email
            </label>
            <input
              type="email"
              name="email"
              className="mt-1 block w-full px-4 py-2 border-2 hover:border-[#ff7b72] border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter your email"
            />
          </div>
          <div className="mb-4">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700"
            >
              Password
            </label>
            <input
              type="password"
              name="password"
              className="mt-1 block w-full px-4 py-2 border-2 hover:border-[#ff7b72] border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter your password"
            />
          </div>
          <button
            type="submit"
            className={`w-full  btn shadow-lg px-4 rounded  focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 ${
              isDarkMode
                ? "bg-purple-300 hover:bg-purple-400 focus:ring-purple-500"
                : "bg-white focus:ring-red-500 hover:bg-gray-100"
            }`}
          >
            Login
          </button>
        </form>
        <div className="mt-4 flex items-center justify-between">
          <button
            onClick={handleGoogleLogin}
            className={`w-full  btn shadow-lg px-4 rounded  focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 ${
              isDarkMode
                ? "bg-purple-200"
                : "bg-white focus:ring-red-500 hover:bg-gray-100"
            }`}
          >
            <img
              src="https://img.icons8.com/?size=160&id=110580&format=png"
              alt=""
              className="size-12"
            />
            Login with Google
          </button>
        </div>
        <p
          className={`mt-4 text-center text-sm  ${
            isDarkMode ? "text-gray-200" : "text-gray-600"
          }`}
        >
          Don't have an account?{" "}
          <NavLink
            to="/register"
            className={`mt-4 text-center text-sm  ${
              isDarkMode ? "text-purple-200" : "text-red-500"
            }`}
          >
            Register
          </NavLink>
        </p>
      </div>
      {/* Lottie Animation */}
      <div className="w-full hidden lg:flex max-w-md mt-8 md:mt-0 md:ml-8">
        <Lottie options={defaultOptions} height={300} width={300} />
      </div>
      <ToastContainer />
    </div>
  );
};

export default LoginPage;
