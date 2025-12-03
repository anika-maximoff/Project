// import React from "react";
// import { NavLink } from "react-router-dom";
// import { useDarkMode } from "../Context/ThemeContext/DarkmodeContext";

// const Banner = () => {
//   const { isDarkMode } = useDarkMode();
//   return (
//     <div>
//       <div
//         className="hero min-h-screen"
//         style={{
//           backgroundImage: "url(https://i.imghippo.com/files/bqeX3018jGA.jpg)",
//         }}
//       >
//         <div
//           className={`${
//             isDarkMode
//               ? "bg-purple-900 bg-opacity-80"
//               : "bg-red-300 bg-opacity-70"
//           } hero-overlay`}
//         ></div>
//         <div className="px-10 md:px-20 lg:pr-96 lg:mr-40 placeholder:text-left">
//           <div className=" text-gray-800">
//             <h1
//               className={`text-5xl italic font-extrabold py-10 bg-clip-text text-transparent  animate-text bg-[length:200%_200%] ${
//                 isDarkMode
//                   ? "bg-gradient-to-r from-purple-200  to-purple-600"
//                   : "bg-gradient-to-r from-red-400  to-black"
//               }`}
//             >
//               Welcome To AssignMate
//             </h1>

//             <p
//               className={`mb-5 text-lg italic font-semibold leading-relaxed ${
//                 isDarkMode ? "text-white" : ""
//               }`}
//             >
//               Enhance your learning experience with StudyHub, where you can
//               collaborate with friends, create and manage assignments, and grow
//               together in a secure and engaging environment.
//             </p>
//             <NavLink to={"/all-assignments"}>
//               <button
//                 className={` font-bold  ${
//                   isDarkMode
//                     ? "bg-purple-400 bg-opacity-70 text-white border w-40 h-10 rounded-lg hover:bg-opacity-100 border-white "
//                     : "bg-red-400 bg-opacity-60 text-black border w-40 h-10 rounded-lg hover:bg-red-500 hover:bg-opacity-75 border-white"
//                 } hero-overlay`}
//               >
//                 Start Your Journey
//               </button>
//             </NavLink>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Banner;




import React from "react";
import { NavLink } from "react-router-dom";
import { useDarkMode } from "../Context/ThemeContext/DarkmodeContext";

const Banner = () => {
  const { isDarkMode } = useDarkMode();
  return (
    <div>
      <div
        className="hero min-h-screen"
        style={{
          backgroundImage:
            "url(https://i.postimg.cc/8PYQM6sy/pngtree-glass-perfume-bottle-on-transparent-background-png-image-13621747.png)",
        }}
      >
        <div
          className={`${
            isDarkMode
              ? "bg-purple-900 bg-opacity-80"
              : "bg-red-300 bg-opacity-70"
          } hero-overlay`}
        ></div>
        <div className="px-10 md:px-20 lg:pr-96 lg:mr-40 placeholder:text-left">
          <div className=" text-gray-800">
            <h1
              className={`text-5xl italic font-extrabold py-10 bg-clip-text text-transparent  animate-text bg-[length:200%_200%] ${
                isDarkMode
                  ? "bg-gradient-to-r from-purple-200  to-purple-600"
                  : "bg-gradient-to-r from-red-400  to-black"
              }`}
            >
              Discover Your Signature Scent
            </h1>

            <p
              className={`mb-5 text-lg italic font-semibold leading-relaxed ${
                isDarkMode ? "text-white" : ""
              }`}
            >
              Immerse yourself in a world of elegance and allure. Our curated
              collection of fragrances is designed to captivate your senses and
              leave a lasting impression.
            </p>
            <NavLink to={"/shop"}>
              <button
                className={`font-bold  ${
                  isDarkMode
                    ? "bg-purple-400 bg-opacity-70 text-white border w-60 h-10 rounded-lg hover:bg-opacity-100 border-white "
                    : "bg-red-400 bg-opacity-60 text-black border w-60 h-10 rounded-lg hover:bg-red-500 hover:bg-opacity-75 border-white"
                } hero-overlay`}
              >
                Explore Our Collection
              </button>
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;

