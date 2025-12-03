



// import React, { useEffect, useState } from "react";
// import { onAuthStateChanged } from "firebase/auth";
// import auth from "../Firebase/firebase.init";
// import { useDarkMode } from "../Context/ThemeContext/DarkmodeContext";

// const MySubmitted = () => {
//   const [currentUserEmail, setCurrentUserEmail] = useState(null);
//   const [assignments, setAssignments] = useState([]);
//   const { isDarkMode } = useDarkMode();

//   useEffect(() => {
//     // Set the current user's email once logged in
//     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
//       if (currentUser) {
//         setCurrentUserEmail(currentUser.email);
//       } else {
//         setCurrentUserEmail(null); // Reset if not logged in
//       }
//     });
//     return () => unsubscribe(); // Clean up the listener
//   }, []);

//   useEffect(() => {
//     if (currentUserEmail) {
//       const fetchAssignments = async () => {
//         try {
//           const response = await fetch(
//             "http://localhost:5000/submitted-assignment" // Make sure this is the correct endpoint
//           );
//           const data = await response.json();

//           console.log("Fetched assignments:", data); // Log to check if the data structure is correct

//           if (response.ok) {
//             // Check if the email matches and filter assignments accordingly
//             const filteredAssignments = data.filter(
//               (assignment) => assignment.userEmail === currentUserEmail
//             );
//             setAssignments(filteredAssignments); // Update state with filtered assignments
//           } else {
//             console.error("Error fetching assignments:", data);
//           }
//         } catch (error) {
//           console.error("Error fetching assignments:", error);
//         }
//       };
//       fetchAssignments();
//     }
//   }, [currentUserEmail]);

//   // If no user is logged in, show a message
//   if (!currentUserEmail) {
//     return <p>Please log in to view your assignments.</p>;
//   }

//   return (
//     <div
//       className={`min-h-80 mx-auto p-6  shadow-xl ${
//         isDarkMode ? "bg-gray-900 text-white" : "bg-white text-black"
//       }`}
//     >
//       <h1
//         className={`text-3xl font-semibold mb-6 text-center ${
//           isDarkMode ? "text-purple-400" : "text-red-500"
//         }`}
//       >
//         My Submitted Assignments
//       </h1>

//       {assignments.length > 0 ? (
//         <div className="overflow-x-auto">
//           <table
//             className={`min-w-full table-auto border-collapse border ${
//               isDarkMode ? "border-gray-700 bg-gray-800" : "border-gray-300 bg-gray-50"
//             }`}
//           >
//             <thead>
//               <tr
//                 className={`${
//                   isDarkMode
//                     ? "bg-gray-700 text-purple-400"
//                     : "bg-red-100 text-red-900"
//                 }`}
//               >
//                 <th className="p-4 border border-gray-300 text-left">Title</th>
//                 <th className="p-4 border border-gray-300 text-left">Marks</th>
//                 <th className="p-4 border border-gray-300 text-left">Status</th>
//                 <th className="p-4 border border-gray-300 text-left">
//                   Obtained Marks
//                 </th>
//                 <th className="p-4 border border-gray-300 text-left">
//                   Feedback
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {assignments.map((assignment, index) => (
//                 <tr
//                   key={index}
//                   className={`${
//                     isDarkMode
//                       ? "odd:bg-gray-800 even:bg-gray-700"
//                       : "odd:bg-white even:bg-gray-50"
//                   }`}
//                 >
//                   <td className="p-4 border border-gray-300">
//                     {assignment.title}
//                   </td>
//                   <td className="p-4 border border-gray-300">
//                     {assignment.marks || "N/A"}
//                   </td>
//                   <td className="p-4 border border-gray-300">
//                     <span
//                       className={`py-2 px-5 text-white font-semibold rounded-full text-sm ${
//                         assignment.status === "Completed"
//                           ? "bg-green-400"
//                           : "bg-red-400"
//                       }`}
//                     >
//                       {assignment.status || "Pending"}
//                     </span>
//                   </td>
//                   <td className="p-4 border border-gray-300">
//                     {assignment.obtainedMarks || "N/A"}
//                   </td>
//                   <td className="p-4 border border-gray-300">
//                     {assignment.feedback || "N/A"}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       ) : (
//         <p className="text-center text-gray-500">
//           You have not submitted any assignments yet.
//         </p>
//       )}
//     </div>
//   );
// };

// export default MySubmitted;


import React, { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import auth from "../Firebase/firebase.init";
import { useDarkMode } from "../Context/ThemeContext/DarkmodeContext";

const MySubmitted = () => {
  const [currentUserEmail, setCurrentUserEmail] = useState(null);
  const [assignments, setAssignments] = useState([]);
  const { isDarkMode } = useDarkMode();

  useEffect(() => {
    // Set the current user's email once logged in
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setCurrentUserEmail(currentUser.email);
      } else {
        setCurrentUserEmail(null); // Reset if not logged in
      }
    });
    return () => unsubscribe(); // Clean up the listener
  }, []);

  useEffect(() => {
    if (currentUserEmail) {
      const fetchAssignments = async () => {
        try {
          const response = await fetch(
            "https://assignment-11-server-kmj4l66ex-anikaema205s-projects.vercel.app/submitted-assignment" // Make sure this is the correct endpoint
          );
          const data = await response.json();

          console.log("Fetched assignments:", data); // Log to check if the data structure is correct

          if (response.ok) {
            // Check if the email matches and filter assignments accordingly
            const filteredAssignments = data.filter(
              (assignment) => assignment.userEmail === currentUserEmail
            );
            setAssignments(filteredAssignments); // Update state with filtered assignments
          } else {
            console.error("Error fetching assignments:", data);
          }
        } catch (error) {
          console.error("Error fetching assignments:", error);
        }
      };
      fetchAssignments();
    }
  }, [currentUserEmail]);

  // If no user is logged in, show a message
  if (!currentUserEmail) {
    return <p>Please log in to view your assignments.</p>;
  }

  return (
    <div
      className={`min-h-80 mx-auto p-6 shadow-xl ${
        isDarkMode ? "bg-gray-900 text-white" : "bg-white text-black"
      }`}
    >
      <h1
        className={`text-3xl font-semibold mb-6 text-center ${
          isDarkMode ? "text-purple-400" : "text-red-500"
        }`}
      >
        My Orders
      </h1>

      {assignments.length > 0 ? (
        <div className="overflow-x-auto">
          <table
            className={`min-w-full table-auto border-collapse border ${
              isDarkMode ? "border-gray-700 bg-gray-800" : "border-gray-300 bg-gray-50"
            }`}
          >
            <thead>
              <tr
                className={`${
                  isDarkMode
                    ? "bg-gray-700 text-purple-400"
                    : "bg-red-100 text-red-900"
                }`}
              >
                <th className="p-4 border border-gray-300 text-left">Title</th>
                <th className="p-4 border border-gray-300 text-left">Price</th>
                <th className="p-4 border border-gray-300 text-left">Size</th>
                <th className="p-4 border border-gray-300 text-left">Order Date</th>
                <th className="p-4 border border-gray-300 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {assignments.map((assignment, index) => (
                <tr
                  key={index}
                  className={`${
                    isDarkMode
                      ? "odd:bg-gray-800 even:bg-gray-700"
                      : "odd:bg-white even:bg-gray-50"
                  }`}
                >
                  <td className="p-4 border border-gray-300">
                    {assignment.title}
                  </td>
                  <td className="p-4 border border-gray-300">
                    {assignment.price || "N/A"}
                  </td>
                  <td className="p-4 border border-gray-300">
                    {assignment.size || "N/A"}
                  </td>
                  <td className="p-4 border border-gray-300">
                    {assignment.submissionDate
                      ? new Date(assignment.submissionDate).toLocaleString()
                      : "N/A"}
                  </td>
                  <td className="p-4 border border-gray-300">
                    <span
                      className={`py-2 px-5 text-white font-semibold rounded-full text-sm ${
                        assignment.status === "Completed"
                          ? "bg-green-400"
                          : "bg-red-400"
                      }`}
                    >
                      {assignment.status || "Pending"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-center text-gray-500">
          You did not place any order.
        </p>
      )}
    </div>
  );
};

export default MySubmitted;

