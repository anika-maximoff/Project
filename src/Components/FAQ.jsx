// import React from "react";
// import "aos/dist/aos.css";
// import Aos from "aos";
// import Lottie from "react-lottie";
// import animationData from "./../../public/Lottie files/faq.json";
// import { useDarkMode } from "../Context/ThemeContext/DarkmodeContext"; // Assuming DarkMode context is used here

// const FAQSection = () => {
//   Aos.init({
//     duration: 1000,
//     once: true,
//   });

//   const { isDarkMode } = useDarkMode(); // Get dark mode state

//   const defaultOptions = {
//     loop: true,
//     autoplay: true,
//     animationData: animationData,
//     rendererSettings: {
//       preserveAspectRatio: "xMidYMid slice",
//     },
//   };

//   return (
//     <section
//       className={`py-12 overflow-x-hidden ${
//         isDarkMode ? "bg-black text-white" : "bg-gradient-to-b"
//       }`} // Dark mode background
//     >
//       <div className="container mx-auto px-6 text-center grid grid-cols-1 md:grid-cols-2 gap-12">
//         {/* FAQ List Section */}
//         <div className="space-y-6 pl-5 md:pl-10 lg:pl-20">
//           <h2
//             className={`text-4xl font-extrabold ${
//               isDarkMode ? "text-white" : "text-[#1A202C]"
//             } mb-6`}
//             data-aos="fade-down"
//           >
//             Frequently Asked Questions
//           </h2>
//           <p
//             className={`text-lg ${
//               isDarkMode ? "text-gray-300" : "text-gray-700"
//             } mb-12`}
//             data-aos="fade-down"
//           >
//             Here are some frequently asked questions about assignments and
//             academic support.
//           </p>

//           <div className="space-y-6">
//             {[
//               {
//                 title: "What is the main goal of this platform?",
//                 content:
//                   "This platform aims to provide students with comprehensive tools to manage assignments and improve academic performance.",
//               },
//               {
//                 title: "How can I access my assignments?",
//                 content:
//                   "Once you create an account, you can log in to view and manage your assignments through your personalized dashboard.",
//               },
//               {
//                 title: "Is there a support system for challenging assignments?",
//                 content:
//                   "Yes, we offer expert guidance and resources to help you tackle difficult assignments effectively.",
//               },
//               {
//                 title: "Can I collaborate on assignments with peers?",
//                 content:
//                   "Absolutely! Our platform supports collaborative learning, enabling students to work together on assignments.",
//               },
//               {
//                 title: "How do I track my progress in assignments?",
//                 content:
//                   "You can track your progress through your personalized dashboard, which displays your submitted assignments and areas for improvement.",
//               },
//             ].map((faq, index) => (
//               <details
//                 key={index}
//                 className={`${
//                   isDarkMode
//                     ? "bg-[#2d2d2d] text-white border border-gray-700"
//                     : "bg-[#ff9790] text-black"
//                 } p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow`}
//                 data-aos="fade-up"
//               >
//                 <summary
//                   className={`cursor-pointer text-xl font-semibold ${
//                     isDarkMode ? "text-white" : "text-[#1A202C]"
//                   } mb-4`}
//                 >
//                   {faq.title}
//                 </summary>
//                 <p
//                   className={`${
//                     isDarkMode ? "text-gray-300" : "text-gray-700"
//                   }`}
//                 >
//                   {faq.content}
//                 </p>
//               </details>
//             ))}
//           </div>
//         </div>

//         {/* Lottie or Form Section */}
//         <div className="w-5/6 mx-auto">
//           {/* Lottie Animation */}
//           <div className="" data-aos="fade-up">
//             <Lottie options={defaultOptions} height={300} width={400} />
//           </div>

//           {/* Form */}
//           <div
//             className={`${
//               isDarkMode ? "bg-[#333333] text-white" : "bg-white"
//             } p-8 rounded-lg shadow-lg`}
//           >
//             <form className="space-y-6">
//               <h3
//                 className={`text-2xl font-bold ${
//                   isDarkMode ? "text-white" : "text-[#1A202C]"
//                 } mb-6 text-center`}
//                 data-aos="fade-up"
//               >
//                 Have more questions?
//               </h3>
//               <div>
//                 <label
//                   htmlFor="email"
//                   className={`block text-sm font-medium ${
//                     isDarkMode ? "text-gray-300" : "text-gray-700"
//                   }`}
//                 >
//                   Your Email
//                 </label>
//                 <input
//                   type="email"
//                   id="email"
//                   className={`mt-1 block w-full px-4 py-2 border ${
//                     isDarkMode
//                       ? "border-gray-700 bg-[#444444] text-gray-300 focus:ring-[#c767ff] focus:border-[#c767ff]"
//                       : "border-gray-300 bg-white text-gray-700 focus:ring-[#ff7167] focus:border-[#ff7167]"
//                   } rounded-md shadow-sm focus:outline-none sm:text-sm`}
//                   placeholder="Enter your email"
//                 />
//               </div>
//               <div>
//                 <label
//                   htmlFor="question"
//                   className={`block text-sm font-medium ${
//                     isDarkMode ? "text-gray-300" : "text-gray-700"
//                   }`}
//                 >
//                   Your Question
//                 </label>
//                 <textarea
//                   id="question"
//                   rows="4"
//                   className={`mt-1 block w-full px-4 py-2 border ${
//                     isDarkMode
//                       ? "border-gray-700 bg-[#444444] text-gray-300 focus:ring-[#c767ff] focus:border-[#c767ff]"
//                       : "border-gray-300 bg-white text-gray-700 focus:ring-[#ff7167] focus:border-[#ff7167]"
//                   } rounded-md shadow-sm focus:outline-none sm:text-sm`}
//                   placeholder="Type your question here"
//                 ></textarea>
//               </div>
//               <div>
//                 <button
//                   type="submit"
//                   className={`w-full px-6 py-3 ${
//                     isDarkMode
//                       ? "bg-[#cd8bff] hover:bg-[#c25efc] text-white"
//                       : "bg-[#ff7167] hover:bg-[#fc695e] text-white"
//                   } font-medium rounded-md shadow-sm focus:outline-none focus:ring-2  focus:ring-offset-2 ${
//                     isDarkMode ? "focus:ring-[#ca67ff]" : "focus:ring-[#ff7167]"
//                   }`}
//                 >
//                   Submit
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default FAQSection;



import React from "react";
import "aos/dist/aos.css";
import Aos from "aos";
import Lottie from "react-lottie";
import animationData from "./../../public/Lottie files/faq.json";
import { useDarkMode } from "../Context/ThemeContext/DarkmodeContext";

const FAQSection = () => {
  Aos.init({
    duration: 1000,
    once: true,
  });

  const { isDarkMode } = useDarkMode();

  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: animationData,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };

  return (
    <section
      className={`py-12 overflow-x-hidden ${
        isDarkMode ? "bg-black text-white" : "bg-gradient-to-b"
      }`}
    >
      <div className="container mx-auto px-6 text-center grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* FAQ List Section */}
        <div className="space-y-6 pl-5 md:pl-10 lg:pl-20">
          <h2
            className={`text-4xl font-extrabold ${
              isDarkMode ? "text-white" : "text-[#1A202C]"
            } mb-6`}
            data-aos="fade-down"
          >
            Frequently Asked Questions
          </h2>
          <p
            className={`text-lg ${
              isDarkMode ? "text-gray-300" : "text-gray-700"
            } mb-12`}
            data-aos="fade-down"
          >
            Here are some frequently asked questions about our perfumes, collections,
            and fragrance-related services.
          </p>

          <div className="space-y-6">
            {[
              {
                title: "What makes your perfumes different?",
                content:
                  "Our perfumes are handcrafted using the finest ingredients, offering unique, long-lasting fragrances that make a statement. We blend tradition with innovation to create scents that evoke emotions and memories.",
              },
              {
                title: "How can I find my perfect fragrance?",
                content:
                  "We recommend starting with our fragrance quiz to match you with scents that suit your personality. You can also explore our curated collections or visit our store for personalized recommendations.",
              },
              {
                title: "Are your perfumes cruelty-free?",
                content:
                  "Yes, all our perfumes are 100% cruelty-free. We believe in ethical practices and ensure that none of our products are tested on animals.",
              },
              {
                title: "Do you offer customized perfumes?",
                content:
                  "Yes! We offer bespoke perfume services where you can create a fragrance tailored specifically to your preferences. Book an appointment with our fragrance experts for a truly unique experience.",
              },
              {
                title: "What is the best way to store my perfume?",
                content:
                  "To preserve the quality and longevity of your perfume, store it in a cool, dark place away from direct sunlight. Keep the bottle tightly closed to maintain the scent profile.",
              },
            ].map((faq, index) => (
              <details
                key={index}
                className={`${
                  isDarkMode
                    ? "bg-[#2d2d2d] text-white border border-gray-700"
                    : "bg-[#ff9790] text-black"
                } p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow`}
                data-aos="fade-up"
              >
                <summary
                  className={`cursor-pointer text-xl font-semibold ${
                    isDarkMode ? "text-white" : "text-[#1A202C]"
                  } mb-4`}
                >
                  {faq.title}
                </summary>
                <p
                  className={`${
                    isDarkMode ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  {faq.content}
                </p>
              </details>
            ))}
          </div>
        </div>

        {/* Lottie or Form Section */}
        <div className="w-5/6 mx-auto">
          {/* Lottie Animation */}
          <div className="" data-aos="fade-up">
            <Lottie options={defaultOptions} height={300} width={400} />
          </div>

          {/* Form */}
          <div
            className={`${
              isDarkMode ? "bg-[#333333] text-white" : "bg-white"
            } p-8 rounded-lg shadow-lg`}
          >
            <form className="space-y-6">
              <h3
                className={`text-2xl font-bold ${
                  isDarkMode ? "text-white" : "text-[#1A202C]"
                } mb-6 text-center`}
                data-aos="fade-up"
              >
                Have more questions about our perfumes?
              </h3>
              <div>
                <label
                  htmlFor="email"
                  className={`block text-sm font-medium ${
                    isDarkMode ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  className={`mt-1 block w-full px-4 py-2 border ${
                    isDarkMode
                      ? "border-gray-700 bg-[#444444] text-gray-300 focus:ring-[#c767ff] focus:border-[#c767ff]"
                      : "border-gray-300 bg-white text-gray-700 focus:ring-[#ff7167] focus:border-[#ff7167]"
                  } rounded-md shadow-sm focus:outline-none sm:text-sm`}
                  placeholder="Enter your email"
                />
              </div>
              <div>
                <label
                  htmlFor="question"
                  className={`block text-sm font-medium ${
                    isDarkMode ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  Your Question
                </label>
                <textarea
                  id="question"
                  rows="4"
                  className={`mt-1 block w-full px-4 py-2 border ${
                    isDarkMode
                      ? "border-gray-700 bg-[#444444] text-gray-300 focus:ring-[#c767ff] focus:border-[#c767ff]"
                      : "border-gray-300 bg-white text-gray-700 focus:ring-[#ff7167] focus:border-[#ff7167]"
                  } rounded-md shadow-sm focus:outline-none sm:text-sm`}
                  placeholder="Type your question here"
                ></textarea>
              </div>
              <div>
                <button
                  type="submit"
                  className={`w-full px-6 py-3 ${
                    isDarkMode
                      ? "bg-[#cd8bff] hover:bg-[#c25efc] text-white"
                      : "bg-[#ff7167] hover:bg-[#fc695e] text-white"
                  } font-medium rounded-md shadow-sm focus:outline-none focus:ring-2  focus:ring-offset-2 ${
                    isDarkMode ? "focus:ring-[#ca67ff]" : "focus:ring-[#ff7167]"
                  }`}
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
