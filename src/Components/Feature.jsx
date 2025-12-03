// import React from "react";
// import { motion } from "framer-motion";
// import { useDarkMode } from "../Context/ThemeContext/DarkmodeContext";

// const Features = () => {
//   const { isDarkMode } = useDarkMode();
//   return (
//     <div
//       className={` py-16 px-8 italic ${
//         isDarkMode
//           ? "bg-gradient-to-r from-[#63008e]  to-[#000000]"
//           : "bg-gradient-to-r from-[#f49c96] via-[#dc746d] to-[#8f2b24]"
//       }`}
//     >
//       <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
//         {/* Left Section */}
//         <div className="text-white space-y-6">
//           <h1 className="text-5xl font-bold py-5 mt-10 bg-clip-text text-transparent bg-gradient-to-r from-black  to-white animate-text bg-[length:200%_200%]">
//             Master Your Studies, Anytime, Anywhere
//           </h1>
//           <p className="text-gray-100 text-lg">
//             Experience an intuitive online group study platform designed to
//             foster collaboration, create assignments, and efficiently grade
//             peers' work. Boost your academic journey with modern tools and
//             resources tailored for group learning.
//           </p>
//           <button
//             className={`  py-2 px-6 rounded-lg text-lg font-medium  ${
//               isDarkMode
//                 ? "bg-purple-400 text-white"
//                 : "bg-[#ff7167] hover:bg-[#fc695e] text-black"
//             }`}
//           >
//             Get Started
//           </button>
//         </div>

//         {/* Right Section */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//           {/* Feature Card */}
//           <div className="mt-10">
//             <div className="bg-white bg-opacity-30 border border-white  mb-5  p-6 rounded-lg shadow-lg hover:shadow-lg hover:shadow-white text-center">
//               <div className="flex justify-center mb-4">
//                 <div className="bg-orange-500 p-4 rounded-full">
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     className="h-6 w-6 text-white"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     stroke="currentColor"
//                     strokeWidth={2}
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       d="M3 10h11M9 21V3M17 16l4-4m0 0l-4-4m4 4H9"
//                     />
//                   </svg>
//                 </div>
//               </div>
//               <h3
//                 className={`${
//                   isDarkMode
//                     ? "text-white text-lg font-bold"
//                     : "text-gray-900 text-lg font-bold"
//                 }`}
//               >
//                 Collaborative Learning
//               </h3>
//               <p
//                 className={`${
//                   isDarkMode ? "text-white text-sm" : "text-gray-900 text-sm"
//                 }`}
//               >
//                 Foster group discussions and collaborative efforts to enhance
//                 understanding and retention of study materials.
//               </p>
//             </div>
//             {/* Feature Card */}
//             <motion.div
//               className="mt-5"
//               initial={{ opacity: 0, y: 50 }}
//               animate={{ opacity: 1, y: 10 }}
//               transition={{
//                 duration: 2.5,
//                 repeat: Infinity,
//                 repeatType: "reverse",
//                 ease: "easeInOut",
//                 delay: 0.2,
//               }}
//             >
//               <div
//                 className={`${
//                   isDarkMode
//                     ? "bg-white bg-opacity-30 border border-white  mb-5  p-6 rounded-lg shadow-lg hover:shadow-lg hover:shadow-white text-center"
//                     : "bg-white p-6 rounded-lg shadow-lg text-center"
//                 }`}
//               >
//                 <div className="flex justify-center mb-4">
//                   <div className="bg-purple-500 p-4 rounded-full">
//                     <svg
//                       xmlns="http://www.w3.org/2000/svg"
//                       className="h-6 w-6 text-white"
//                       fill="none"
//                       viewBox="0 0 24 24"
//                       stroke="currentColor"
//                       strokeWidth={2}
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         d="M5 13l4 4L19 7"
//                       />
//                     </svg>
//                   </div>
//                 </div>
//                 <h3
//                   className={`${
//                     isDarkMode
//                       ? "text-white text-lg font-bold"
//                       : "text-gray-900 text-lg font-bold"
//                   }`}
//                 >
//                   Seamless Communication
//                 </h3>
//                 <p
//                   className={`${
//                     isDarkMode ? "text-white text-sm" : "text-gray-900 text-sm"
//                   }`}
//                 >
//                   Stay connected with your peers through real-time chat and
//                   notifications for a more engaging study experience.
//                 </p>
//               </div>
//             </motion.div>
//           </div>
//           {/* Feature Card */}
//           <div className="mt-10 lg:mt-5">
//             <div
//               className={`${
//                 isDarkMode
//                   ? "bg-white bg-opacity-30 border border-white  mb-5  p-6 rounded-lg shadow-lg hover:shadow-lg hover:shadow-white text-center"
//                   : "bg-white p-6 rounded-lg shadow-lg text-center"
//               }`}
//             >
//               <div className="flex justify-center mb-4 ">
//                 <div className="bg-blue-500 p-4 rounded-full animate-bounce">
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     className="h-6 w-6 text-white"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     stroke="currentColor"
//                     strokeWidth={2}
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       d="M12 8c1.657 0 3-1.343 3-3S13.657 2 12 2 9 3.343 9 5s1.343 3 3 3zm0 3v10m-7-7h14"
//                     />
//                   </svg>
//                 </div>
//               </div>
//               <h3
//                 className={`${
//                   isDarkMode
//                     ? "text-white text-lg font-bold"
//                     : "text-gray-900 text-lg font-bold"
//                 }`}
//               >
//                 Real-Time Progress Tracking
//               </h3>
//               <p
//                 className={`${
//                   isDarkMode ? "text-white text-sm" : "text-gray-900 text-sm"
//                 }`}
//               >
//                 Track your academic progress and achievements efficiently with
//                 real-time updates and insights.
//               </p>
//             </div>

//             {/* Feature Card */}
//             <div
//               className={`${
//                 isDarkMode
//                   ? "bg-white bg-opacity-30 border border-white  mb-5 shadow-white p-6 rounded-lg shadow-lg hover:shadow-lg hover:shadow-white text-center"
//                   : "bg-white p-6 rounded-lg shadow-lg text-center mt-5 shadow-white "
//               }`}
//             >
//               <div className="flex justify-center mb-4">
//                 <div className="bg-red-500 p-4 rounded-full">
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     className="h-6 w-6 text-white animate-bounce"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     stroke="currentColor"
//                     strokeWidth={2}
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       d="M8 16l-4-4m0 0l4-4m-4 4h16"
//                     />
//                   </svg>
//                 </div>
//               </div>
//               <h3
//                 className={`${
//                   isDarkMode
//                     ? "text-white text-lg font-bold"
//                     : "text-gray-900 text-lg font-bold"
//                 }`}
//               >
//                 Instant Feedback
//               </h3>
//               <p
//                 className={`${
//                   isDarkMode ? "text-white text-sm" : "text-gray-900 text-sm"
//                 }`}
//               >
//                 Receive instant feedback from peers and instructors to improve
//                 your understanding and performance.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Features;



import React from "react";
import { motion } from "framer-motion";
import { useDarkMode } from "../Context/ThemeContext/DarkmodeContext";

const Features = () => {
  const { isDarkMode } = useDarkMode();
  return (
    <div
      className={` py-16 px-8 italic ${
        isDarkMode
          ? "bg-gradient-to-r from-[#63008e]  to-[#000000]"
          : "bg-gradient-to-r from-[#f49c96] via-[#dc746d] to-[#8f2b24]"
      }`}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left Section */}
        <div className="text-white space-y-6">
          <h1 className="text-5xl font-bold py-5 mt-10 bg-clip-text text-transparent bg-gradient-to-r from-black  to-white animate-text bg-[length:200%_200%]">
            Discover the Art of Perfume Crafting
          </h1>
          <p className="text-gray-100 text-lg">
            Immerse yourself in our curated collection of luxury perfumes. From
            timeless classics to innovative new scents, our fragrances are designed
            to elevate your senses and leave a lasting impression wherever you go.
          </p>
          <button
            className={` py-2 px-6 rounded-lg text-lg font-medium  ${
              isDarkMode
                ? "bg-purple-400 text-white"
                : "bg-[#ff7167] hover:bg-[#fc695e] text-black"
            }`}
          >
            Explore Our Collection
          </button>
        </div>

        {/* Right Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Feature Card */}
          <div className="mt-10">
            <div className="bg-white bg-opacity-30 border border-white  mb-5  p-6 rounded-lg shadow-lg hover:shadow-lg hover:shadow-white text-center">
              <div className="flex justify-center mb-4">
                <div className="bg-orange-500 p-4 rounded-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 12l5 5L19 7"
                    />
                  </svg>
                </div>
              </div>
              <h3
                className={`${
                  isDarkMode
                    ? "text-white text-lg font-bold"
                    : "text-gray-900 text-lg font-bold"
                }`}
              >
                Personalized Fragrance Experience
              </h3>
              <p
                className={`${
                  isDarkMode ? "text-white text-sm" : "text-gray-900 text-sm"
                }`}
              >
                Discover fragrances tailored just for you. Whether it's a custom blend
                or a scent that matches your personality, our perfumes are crafted to
                suit your unique style.
              </p>
            </div>
            {/* Feature Card */}
            <motion.div
              className="mt-5"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 10 }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
                delay: 0.2,
              }}
            >
              <div
                className={`${
                  isDarkMode
                    ? "bg-white bg-opacity-30 border border-white  mb-5  p-6 rounded-lg shadow-lg hover:shadow-lg hover:shadow-white text-center"
                    : "bg-white p-6 rounded-lg shadow-lg text-center"
                }`}
              >
                <div className="flex justify-center mb-4">
                  <div className="bg-purple-500 p-4 rounded-full">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12l2 2l4-4"
                      />
                    </svg>
                  </div>
                </div>
                <h3
                  className={`${
                    isDarkMode
                      ? "text-white text-lg font-bold"
                      : "text-gray-900 text-lg font-bold"
                  }`}
                >
                  Exclusive Collections
                </h3>
                <p
                  className={`${
                    isDarkMode ? "text-white text-sm" : "text-gray-900 text-sm"
                  }`}
                >
                  Shop from exclusive collections featuring rare, limited-edition perfumes
                  crafted by world-renowned perfumers. Own a fragrance that is as unique as
                  you are.
                </p>
              </div>
            </motion.div>
          </div>
          {/* Feature Card */}
          <div className="mt-10 lg:mt-5">
            <div
              className={`${
                isDarkMode
                  ? "bg-white bg-opacity-30 border border-white  mb-5  p-6 rounded-lg shadow-lg hover:shadow-lg hover:shadow-white text-center"
                  : "bg-white p-6 rounded-lg shadow-lg text-center"
              }`}
            >
              <div className="flex justify-center mb-4 ">
                <div className="bg-blue-500 p-4 rounded-full animate-bounce">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                </div>
              </div>
              <h3
                className={`${
                  isDarkMode
                    ? "text-white text-lg font-bold"
                    : "text-gray-900 text-lg font-bold"
                }`}
              >
                Luxurious Packaging
              </h3>
              <p
                className={`${
                  isDarkMode ? "text-white text-sm" : "text-gray-900 text-sm"
                }`}
              >
                Our perfumes come in beautifully crafted, luxurious packaging that reflects
                the elegance of the fragrance inside. Perfect for gifting or personal indulgence.
              </p>
            </div>

            {/* Feature Card */}
            <div
              className={`${
                isDarkMode
                  ? "bg-white bg-opacity-30 border border-white  mb-5 shadow-white p-6 rounded-lg shadow-lg hover:shadow-lg hover:shadow-white text-center"
                  : "bg-white p-6 rounded-lg shadow-lg text-center mt-5 shadow-white "
              }`}
            >
              <div className="flex justify-center mb-4">
                <div className="bg-red-500 p-4 rounded-full">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-white animate-bounce"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8 16l-4-4m0 0l4-4m-4 4h16"
                    />
                  </svg>
                </div>
              </div>
              <h3
                className={`${
                  isDarkMode
                    ? "text-white text-lg font-bold"
                    : "text-gray-900 text-lg font-bold"
                }`}
              >
                Sustainable Luxury
              </h3>
              <p
                className={`${
                  isDarkMode ? "text-white text-sm" : "text-gray-900 text-sm"
                }`}
              >
                Our commitment to sustainability is reflected in every product. We use eco-friendly
                materials and cruelty-free processes to deliver a luxurious experience that’s kind
                to the planet.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;

