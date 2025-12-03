import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AuthContext from "../Context/AuthContext";
import { updateProfile } from "firebase/auth";
import { useDarkMode } from "../Context/ThemeContext/DarkmodeContext";

const RegisterPage = () => {
  const { createUser } = useContext(AuthContext);
  const { isDarkMode } = useDarkMode();

  const validatePassword = (password) => {
    const uppercaseRegex = /[A-Z]/;
    const lowercaseRegex = /[a-z]/;
    const lengthRegex = /.{6,}/;

    if (!uppercaseRegex.test(password)) {
      toast.error("Password must have at least one uppercase letter.");
      return false;
    }
    if (!lowercaseRegex.test(password)) {
      toast.error("Password must have at least one lowercase letter.");
      return false;
    }
    if (!lengthRegex.test(password)) {
      toast.error("Password must be at least 6 characters long.");
      return false;
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const photoURL = e.target.photoURL.value;
    const password = e.target.password.value;

    if (!name || !email || !photoURL || !password) {
      toast.error("All fields are required.");
      return;
    }

    if (validatePassword(password)) {
      toast.success("Registration successful!");
      e.target.reset();
    }

    createUser(email, password, name, photoURL).then((result) => {
      const user = result.user;

      updateProfile(user, {
        displayName: name,
        photoURL: photoURL,
      })
        .then(() => {
          console.log("Profile updated successfully");

          const newUser = { email, name, photoURL };
          fetch("https://assignment-11-server-kmj4l66ex-anikaema205s-projects.vercel.app/user", {
            method: "POST",
            headers: {
              "content-type": "application/json",
            },
            body: JSON.stringify(newUser),
          })
            .then((res) => res.json())
            .then((data) => {
              if (data.insertedId) {
                Swal.fire({
                  title: "Congratulations",
                  text: "You have successfully created your account!",
                  icon: "success",
                });
                e.target.reset();
              }
            });
        })
        .catch((error) => {
          console.error("Error updating profile:", error);
          toast.error("Failed to update profile!");
        });
    });
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center ${
        isDarkMode ? "bg-gray-900" : "bg-gray-100"
      }`}
    >
      <div
        className={`bg-white bg-opacity-55 shadow-md rounded px-8 py-6 w-full max-w-md ${
          isDarkMode ? "text-gray-200" : "text-gray-900"
        }`}
      >
        <h2 className="text-2xl font-bold text-center mb-6">Register</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label
              htmlFor="name"
              className={`block text-sm font-medium ${
                isDarkMode ? "text-gray-200" : "text-gray-700"
              }`}
            >
              Name
            </label>
            <input
              type="text"
              name="name"
              className={`mt-1 block w-full px-4 py-2 border-2 ${
                isDarkMode
                  ? "bg-gray-700 text-gray-200 hover:border-[#cf83ff]"
                  : "bg-white hover:border-[#ff7b72]"
              }  border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500`}
              placeholder="Enter your name"
            />
          </div>
          <div className="mb-4">
            <label
              htmlFor="email"
              className={`block text-sm font-medium ${
                isDarkMode ? "text-gray-200" : "text-gray-700"
              }`}
            >
              Email
            </label>
            <input
              type="email"
              name="email"
              className={`mt-1 block w-full px-4 py-2 border-2 ${
                isDarkMode
                  ? "bg-gray-700 text-gray-200 hover:border-[#cf83ff]"
                  : "bg-white hover:border-[#ff7b72]"
              }  border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500`}
              placeholder="Enter your email"
            />
          </div>
          <div className="mb-4">
            <label
              htmlFor="photoURL"
              className={`block text-sm font-medium ${
                isDarkMode ? "text-gray-200" : "text-gray-700"
              }`}
            >
              Photo URL
            </label>
            <input
              type="text"
              name="photoURL"
              className={`mt-1 block w-full px-4 py-2 border-2 ${
                isDarkMode
                  ? "bg-gray-700 text-gray-200 hover:border-[#cf83ff]"
                  : "bg-white hover:border-[#ff7b72]"
              }  border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500`}
              placeholder="Enter your photo URL"
            />
          </div>
          <div className="mb-4">
            <label
              htmlFor="password"
              className={`block text-sm font-medium ${
                isDarkMode ? "text-gray-200" : "text-gray-700"
              }`}
            >
              Password
            </label>
            <input
              type="password"
              name="password"
              className={`mt-1 block w-full px-4 py-2 border-2 ${
                isDarkMode
                  ? "bg-gray-700 text-gray-200 hover:border-[#cf83ff]"
                  : "bg-white hover:border-[#ff7b72]"
              }  border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500`}
              placeholder="Enter your password"
            />
          </div>
          <button
            type="submit"
            className={`w-full py-2 px-4 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 ${
              isDarkMode
                ? "bg-purple-500 hover:bg-purple-600 focus:ring-purple-500"
                : "bg-[#ff7b72] text-white hover:bg-[#ff7369]"
            }`}
          >
            Register
          </button>
        </form>
        <p
          className={`mt-4 text-center text-sm ${
            isDarkMode ? "text-gray-200" : "text-gray-700"
          }`}
        >
          Already have an account?{" "}
          <Link
            to="/login"
            className={`${
              isDarkMode ? "text-purple-200" : "text-[#ff3c2e]"
            } font-bold hover:underline`}
          >
            Login
          </Link>
        </p>
      </div>
      <ToastContainer />
    </div>
  );
};

export default RegisterPage;
