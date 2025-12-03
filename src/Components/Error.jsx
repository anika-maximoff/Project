import React from "react";
import { useNavigate } from "react-router-dom";
import { useDarkMode } from "../Context/ThemeContext/DarkmodeContext";

const ErrorComponent = () => {
  const navigate = useNavigate();
  const { isDarkMode } = useDarkMode();

  const handleGoBack = () => {
    navigate(-1);
  };

  const handleGoHome = () => {
    navigate("/");
  };

  return (
    <div
      className={`flex flex-col items-center justify-center min-h-screen ${
        isDarkMode ? "bg-gray-900 text-gray-200" : "bg-gray-100 text-gray-900"
      } text-center p-6`}
    >
      <div
        className={`max-w-md w-full ${
          isDarkMode ? "bg-gray-800 text-gray-200" : "bg-white"
        } shadow-md rounded-lg p-8`}
      >
        <img
          src="https://media.giphy.com/media/j6Z9zE3sJDUuFJj0Yg/giphy.gif"
          alt="Cute Error"
          className="w-64 mx-auto mb-4"
        />
        <h1
          className={`text-3xl font-bold ${
            isDarkMode ? "text-pink-400" : "text-pink-600"
          } mb-4`}
        >
          Oops!
        </h1>
        <p className={`${isDarkMode ? "text-gray-300" : "text-gray-600"} mb-4`}>
          We couldn't find what you're looking for, but don’t worry! Things will
          be alright. 🌈
        </p>
        <div className="flex justify-center gap-4">
          <button
            onClick={handleGoBack}
            className={`${
              isDarkMode
                ? "bg-blue-600 hover:bg-blue-700"
                : "bg-blue-500 hover:bg-blue-600"
            } text-white px-4 py-2 rounded-md shadow transition`}
          >
            Go Back
          </button>
          <button
            onClick={handleGoHome}
            className={`${
              isDarkMode
                ? "bg-green-600 hover:bg-green-700"
                : "bg-green-500 hover:bg-green-600"
            } text-white px-4 py-2 rounded-md shadow transition`}
          >
            Go Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default ErrorComponent;
