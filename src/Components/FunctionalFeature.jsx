import React from "react";
import "aos/dist/aos.css";
import Aos from "aos";
import {
  FaChalkboardTeacher,
  FaUsers,
  FaProjectDiagram,
  FaGraduationCap,
  FaTrophy,
  FaBookOpen,
} from "react-icons/fa";
import { useDarkMode } from "../Context/ThemeContext/DarkmodeContext"; 

const FunctionalFeaturesSection = () => {
  React.useEffect(() => {
    Aos.init({
      duration: 1000,
      once: true,
    });
  }, []);

  const { isDarkMode } = useDarkMode(); 

  const features = [
    {
      title: "User-Friendly Dashboard",
      description:
        "Manage your assignments, progress, and academic resources through a sleek and intuitive dashboard.",
      icon: <FaChalkboardTeacher />,
    },
    {
      title: "Collaborative Learning",
      description:
        "Collaborate on assignments with peers in real-time, fostering a collaborative learning environment.",
      icon: <FaUsers />,
    },
    {
      title: "Interactive Assignments",
      description:
        "Complete interactive assignments with real-time feedback and tracking of progress.",
      icon: <FaProjectDiagram />,
    },
    {
      title: "Expert Tutoring",
      description:
        "Access one-on-one tutoring sessions with subject matter experts for personalized support.",
      icon: <FaGraduationCap />,
    },
    {
      title: "Progress Tracking",
      description:
        "Monitor your academic journey with detailed progress tracking and performance analytics.",
      icon: <FaTrophy />,
    },
    {
      title: "Comprehensive Resources",
      description:
        "Access a wide variety of academic resources, including study guides, past assignments, and research materials.",
      icon: <FaBookOpen />,
    },
  ];

  return (
    <div
      className={`p-10 ${
        isDarkMode
          ? "bg-[#31003c] text-white"
          : "bg-gradient-to-b from-[#f49c96] to-[#8f2b24]"
      }`}
    >
      <h2
        className={`text-4xl font-extrabold text-center mb-10 ${
          isDarkMode ? "text-white" : "text-[#1A202C]"
        }`}
        data-aos="fade-down"
      >
        Features of Our Website
      </h2>
      <p
        className={`text-center font-medium mb-12 ${
          isDarkMode ? "text-gray-300" : "text-gray-800"
        }`}
        data-aos="fade-down"
      >
        Explore the key features designed to enhance your experience
      </p>
      <div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 justify-items-center"
        data-aos="fade-up"
      >
        {features.map((feature, index) => (
          <div
            key={index}
            className={`relative w-60 h-60 shadow-2xl bg-red-300 clip-hexagon2 text-[#3f2883] rounded-lg flex flex-col items-center justify-center transform transition-transform duration-300 hover:scale-110 ${
              isDarkMode ? "bg-[#2d3748] text-white" : "bg-red-300"
            }`}
            data-aos="zoom-in"
            data-aos-delay={`${index * 100}`}
          >
            <div
              className={`absolute w-11/12 h-56 bg-blur bg-opacity-80 clip-hexagon ${
                isDarkMode ? "bg-[#4a5568]" : "bg-[#f4e1e1]"
              } -z-10`}
            ></div>
            <div className="text-3xl mb-2">{feature.icon}</div>
            <h3 className="text-center font-semibold text-sm px-5">
              {feature.title}
            </h3>
            <p
              className={`text-center text-xs px-8 ${
                isDarkMode ? "text-gray-400" : "text-gray-700"
              }`}
            >
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FunctionalFeaturesSection;
