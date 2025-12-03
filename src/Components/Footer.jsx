// import React, { useContext } from "react";
// import { useDarkMode } from "../Context/ThemeContext/DarkmodeContext"; // Assuming DarkMode context is used here

// const Footer = () => {
//   const { isDarkMode } = useDarkMode(); // Get dark mode state

//   return (
//     <footer
//       className={`${
//         isDarkMode
//           ? "bg-gradient-to-r from-gray-950 via-gray-800 to-purple-800"
//           : "bg-gradient-to-r  from-black via-gray-800 to-red-400"
//       } text-white py-8 px-5 md:px-10 lg:px-20`}
//     >
//       <div className="container mx-auto px-4">
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//           {/* Section 1: Website Info */}
//           <div>
//             <div className="flex items-center">
//               <span className="text-2xl font-bold">
//                 Assign
//                 <span
//                   className={`${
//                     isDarkMode ? "text-[#c444ff]" : "text-[#ff7167]"
//                   }`}
//                 >
//                   Mate
//                 </span>
//               </span>
//             </div>
//             <p
//               className={`text-sm leading-relaxed ${
//                 isDarkMode ? "text-gray-200" : "text-gray-200"
//               }`}
//             >
//               Collaborate with friends, create assignments, complete them, and
//               grade your friends’ submissions. Build knowledge, together.
//             </p>
//           </div>

//           {/* Section 2: Quick Links */}
//           <div>
//             <h2
//               className={`text-xl font-bold mb-4 ${
//                 isDarkMode ? "text-white" : "text-gray-200"
//               }`}
//             >
//               Quick Links
//             </h2>
//             <ul className="space-y-2 text-sm">
//               <li>
//                 <a
//                   href="/assignments"
//                   className={`hover:text-blue-500 ${
//                     isDarkMode ? "text-gray-300" : "text-gray-200"
//                   }`}
//                 >
//                   Assignments
//                 </a>
//               </li>
//               <li>
//                 <a
//                   href="/friends"
//                   className={`hover:text-blue-500 ${
//                     isDarkMode ? "text-gray-300" : "text-gray-200"
//                   }`}
//                 >
//                   Friends List
//                 </a>
//               </li>
//               <li>
//                 <a
//                   href="/login"
//                   className={`hover:text-blue-500 ${
//                     isDarkMode ? "text-gray-300" : "text-gray-200"
//                   }`}
//                 >
//                   Login
//                 </a>
//               </li>
//               <li>
//                 <a
//                   href="/register"
//                   className={`hover:text-blue-500 ${
//                     isDarkMode ? "text-gray-300" : "text-gray-200"
//                   }`}
//                 >
//                   Register
//                 </a>
//               </li>
//             </ul>
//           </div>

//           {/* Section 3: Contact Us */}
//           <div>
//             <h2
//               className={`text-xl font-bold mb-4 ${
//                 isDarkMode ? "text-white" : "text-red-400"
//               }`}
//             >
//               Contact Us
//             </h2>
//             <ul
//               className={`text-sm space-y-2 ${
//                 isDarkMode ? "text-gray-400" : "text-gray-200"
//               }`}
//             >
//               <li>
//                 Email:{" "}
//                 <a
//                   href="mailto:support@groupstudy.com"
//                   className="hover:text-blue-500"
//                 >
//                   support@groupstudy.com
//                 </a>
//               </li>
//               <li>
//                 Phone:{" "}
//                 <a href="tel:+880123456789" className="hover:text-blue-500">
//                   +880 123 456 789
//                 </a>
//               </li>
//               <li>Address: Nadda ,Dhaka, Bangladesh</li>
//             </ul>
//           </div>
//         </div>

//         {/* Footer Bottom */}
//         <div className="border-t border-gray-500 mt-6 pt-4 text-center">
//           <p
//             className={`text-sm ${
//               isDarkMode ? "text-gray-300" : "text-gray-200"
//             }`}
//           >
//             &copy; {new Date().getFullYear()}{" "}
//             <span className="font-bold text-lg">AssignMate</span>. All rights
//             reserved.
//           </p>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;






import React, { useContext } from "react";
import { useDarkMode } from "../Context/ThemeContext/DarkmodeContext"; // Assuming DarkMode context is used here

const Footer = () => {
  const { isDarkMode } = useDarkMode(); // Get dark mode state

  return (
    <footer
      className={`${
        isDarkMode
          ? "bg-gradient-to-r from-gray-950 via-gray-800 to-purple-800"
          : "bg-gradient-to-r  from-black via-gray-800 to-red-400"
      } text-white py-8 px-5 md:px-10 lg:px-20`}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Section 1: Website Info */}
          <div>
            <div className="flex items-center">
              <span className="text-2xl font-bold">
                Aro
                <span
                  className={`${
                    isDarkMode ? "text-[#c444ff]" : "text-[#ff7167]"
                  }`}
                >
                  Melia
                </span>
              </span>
            </div>
            <p
              className={`text-sm leading-relaxed ${
                isDarkMode ? "text-gray-200" : "text-gray-200"
              }`}
            >
              Explore a world of fragrances with AroMelia. Our curated collection of perfumes
              offers unique scents to suit every mood and occasion. Experience luxury in every bottle.
            </p>
          </div>

          {/* Section 2: Quick Links */}
          <div>
            <h2
              className={`text-xl font-bold mb-4 ${
                isDarkMode ? "text-white" : "text-gray-200"
              }`}
            >
              Quick Links
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="/shop"
                  className={`hover:text-blue-500 ${
                    isDarkMode ? "text-gray-300" : "text-gray-200"
                  }`}
                >
                  Shop
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  className={`hover:text-blue-500 ${
                    isDarkMode ? "text-gray-300" : "text-gray-200"
                  }`}
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className={`hover:text-blue-500 ${
                    isDarkMode ? "text-gray-300" : "text-gray-200"
                  }`}
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="/faq"
                  className={`hover:text-blue-500 ${
                    isDarkMode ? "text-gray-300" : "text-gray-200"
                  }`}
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Section 3: Contact Us */}
          <div>
            <h2
              className={`text-xl font-bold mb-4 ${
                isDarkMode ? "text-white" : "text-red-400"
              }`}
            >
              Contact Us
            </h2>
            <ul
              className={`text-sm space-y-2 ${
                isDarkMode ? "text-gray-400" : "text-gray-200"
              }`}
            >
              <li>
                Email:{" "}
                <a
                  href="mailto:support@aromelia.com"
                  className="hover:text-blue-500"
                >
                  support@aromelia.com
                </a>
              </li>
              <li>
                Phone:{" "}
                <a href="tel:+880123456789" className="hover:text-blue-500">
                  +880 123 456 789
                </a>
              </li>
              <li>Address: 42A, Beauty Lane, Dhaka, Bangladesh</li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gray-500 mt-6 pt-4 text-center">
          <p
            className={`text-sm ${
              isDarkMode ? "text-gray-300" : "text-gray-200"
            }`}
          >
            &copy; {new Date().getFullYear()}{" "}
            <span className="font-bold text-lg">AroMelia</span>. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

