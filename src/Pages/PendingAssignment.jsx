// import { onAuthStateChanged } from "firebase/auth";
// import React, { useEffect, useState } from "react";
// import { useLoaderData } from "react-router-dom";
// import auth from "../Firebase/firebase.init";
// import {
//   FaFileAlt,
//   FaRegFlag,
//   FaUserAlt,
//   FaRegClock,
//   FaCog,
// } from "react-icons/fa";
// import { toast, ToastContainer } from "react-toastify";
// import { useDarkMode } from "../Context/ThemeContext/DarkmodeContext";

// const PendingAssignment = () => {
//   const [submittedAssignments, setSubmittedAssignments] = useState(
//     useLoaderData([])
//   );
//   const [selectedAssignment, setSelectedAssignment] = useState(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [currentUserEmail, setCurrentUserEmail] = useState(null);
//   const [userName, setUserName] = useState(null);
//   const { isDarkMode } = useDarkMode();

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
//       if (currentUser) {
//         setCurrentUserEmail(currentUser.email);
//         setUserName(currentUser.name);
//       } else {
//         setCurrentUserEmail(null);
//         setUserName(null);
//       }
//     });

//     return () => unsubscribe();
//   }, []);

//   const openModal = (assignment) => {
//     setSelectedAssignment(assignment);
//     setIsModalOpen(true);
//   };

//   const closeModal = () => {
//     setSelectedAssignment(null);
//     setIsModalOpen(false);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const obtainedMarks = e.target.obtainedMarks.value;
//     const feedback = e.target.feedback.value;

//     if (!obtainedMarks || !feedback) {
//       alert("Please provide marks and feedback.");
//       return;
//     }

//     const updatedAssignment = {
//       obtainedMarks,
//       feedback,
//       status: "Completed",
//     };

//     try {
//       const response = await fetch(
//         `https://assignment-11-server-one-xi.vercel.app/submitted-assignment/${selectedAssignment._id}`,
//         {
//           method: "PUT",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify(updatedAssignment),
//         }
//       );

//       if (!response.ok) {
//         throw new Error("Failed to update assignment.");
//       }

//       const result = await response.json();
//       setSubmittedAssignments((prevAssignments) =>
//         prevAssignments.map((assignment) =>
//           assignment._id === selectedAssignment._id
//             ? { ...assignment, ...updatedAssignment }
//             : assignment
//         )
//       );

//       toast.success("Assignment marked successfully!");
//       closeModal();
//     } catch (error) {
//       console.error("Error updating assignment:", error);
//       toast.error("Failed to update assignment.");
//     }
//   };

//   // Filter assignments with "Pending" status
//   const pendingAssignments = submittedAssignments.filter(
//     (assignment) => assignment.status === "pending"
//   );

//   if (!currentUserEmail) {
//     return (
//       <div className="text-center p-6">
//         <p className="text-lg text-gray-500">
//           Please log in to view pending assignments.
//         </p>
//       </div>
//     );
//   }

//   const handleInputValidation = (e) => {
//     e.target.value = e.target.value.replace(/[^0-9]/g, "");
//     if (parseInt(e.target.value, 10) > selectedAssignment.marks) {
//       e.target.value = selectedAssignment.marks;
//     }
//   };

//   return (
//     <div
//       className={` py-10 px-10 md:px-20 lg:px-40 ${
//         isDarkMode
//           ? "bg-gradient-to-r from-purple-800 via-gray-900 to-black text-purple-300"
//           : "bg-gradient-to-r from-red-100 via-white to-red-100 text-black"
//       }`}
//     >
//       <h1
//         className={`text-4xl font-bold mb-6 text-center ${
//           isDarkMode ? "text-purple-400" : "text-red-500"
//         }`}
//       >
//         Pending Assignments
//       </h1>

//       {pendingAssignments && pendingAssignments.length > 0 ? (
//         <div className="overflow-x-auto">
//           <table
//             className={`min-w-full table-auto border-collapse border rounded-lg shadow-lg ${
//               isDarkMode
//                 ? "border-gray-700 bg-gray-800"
//                 : "border-gray-200 bg-white"
//             }`}
//           >
//             <thead>
//               <tr
//                 className={`${
//                   isDarkMode
//                     ? "bg-gray-700 text-purple-400"
//                     : "bg-red-200 text-red-900"
//                 }`}
//               >
//                 <th className="p-4 border  border-gray-300 text-left">
//                   <FaFileAlt className="inline mr-2" />
//                   Title
//                 </th>
//                 <th className="p-4 border border-gray-300 text-left">
//                   <FaRegFlag className="inline mr-2" />
//                   Marks
//                 </th>
//                 <th className="p-4 border border-gray-300 text-left">
//                   <FaUserAlt className="inline mr-2" />
//                   Examinee
//                 </th>
//                 <th className="p-4 border border-gray-300 text-left">
//                   <FaRegClock className="inline mr-2" />
//                   Status
//                 </th>
//                 <th className="p-4 border border-gray-300 text-left">
//                   <FaCog className="inline mr-2" />
//                   Actions
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {pendingAssignments.map((assignment, index) => (
//                 <tr
//                   key={index}
//                   className={`${
//                     isDarkMode
//                       ? "odd:bg-gray-800 even:bg-gray-900"
//                       : "odd:bg-white even:bg-red-50"
//                   }`}
//                 >
//                   <td className="p-4 border font-bold border-gray-300">
//                     {assignment.title}
//                   </td>
//                   <td className="p-4 border border-gray-300">
//                     {assignment.marks || "N/A"}
//                   </td>
//                   <td className="p-4 border border-gray-300">
//                     {assignment.userName}
//                   </td>
//                   <td className="p-4 border border-gray-300">
//                     <span
//                       className={`py-1 px-3 rounded-full text-xs ${
//                         assignment.status === "Completed"
//                           ? isDarkMode
//                             ? "bg-green-700 text-green-300"
//                             : "bg-green-100 text-green-700"
//                           : isDarkMode
//                           ? "bg-yellow-700 text-yellow-300"
//                           : "bg-yellow-100 text-yellow-700"
//                       }`}
//                     >
//                       {assignment.status || "Pending"}
//                     </span>
//                   </td>
//                   <td className="p-4 border border-gray-300">
//                     {assignment.userEmail !== currentUserEmail ? (
//                       <button
//                         onClick={() => openModal(assignment)}
//                         className={`py-2 px-4 rounded-lg transition ${
//                           isDarkMode
//                             ? "bg-purple-600 text-purple-100 hover:bg-purple-700"
//                             : "bg-red-500 text-white hover:bg-red-600"
//                         }`}
//                       >
//                         Give Mark
//                       </button>
//                     ) : (
//                       <button
//                         disabled
//                         className="bg-gray-400 text-white py-2 px-4 rounded-lg cursor-not-allowed"
//                       >
//                         Cannot Evaluate
//                       </button>
//                     )}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       ) : (
//         <p
//           className={`text-center ${
//             isDarkMode ? "text-purple-400" : "text-gray-500"
//           }`}
//         >
//           No pending assignments found.
//         </p>
//       )}

//       {/* Modal */}
//       {isModalOpen && selectedAssignment && (
//         <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex justify-center items-center">
//           <div
//             className={`p-6 rounded-lg shadow-lg w-96 ${
//               isDarkMode ? "bg-black text-purple-300" : "bg-white"
//             }`}
//           >
//             <h2
//               className={`text-2xl font-bold mb-4 ${
//                 isDarkMode ? "text-purple-400" : "text-gray-800"
//               }`}
//             >
//               Evaluate Assignment: {selectedAssignment.title}
//             </h2>

//             {/* Google Docs Link */}
//             {selectedAssignment.googleDoc && (
//               <div className="mb-4">
//                 <label
//                   className={`block font-medium ${
//                     isDarkMode ? "text-purple-300" : "text-gray-700"
//                   } mb-2`}
//                 >
//                   Google Docs Link
//                 </label>
//                 <a
//                   href={selectedAssignment.googleDoc}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="text-blue-500 underline"
//                 >
//                   Open Google Docs
//                 </a>
//               </div>
//             )}

//             {/* Notes */}
//             {selectedAssignment.quickNote && (
//               <div className="mb-4">
//                 <label
//                   className={`block font-medium ${
//                     isDarkMode ? "text-purple-300" : "text-gray-700"
//                   } mb-2`}
//                 >
//                   Notes
//                 </label>
//                 <p
//                   className={`${
//                     isDarkMode ? "text-purple-400" : "text-gray-600"
//                   }`}
//                 >
//                   {selectedAssignment.quickNote}
//                 </p>
//               </div>
//             )}

//             {/* Form to give marks and feedback */}
//             <form onSubmit={handleSubmit}>
//               <div className="mb-4">
//                 <label className="block text-gray-400 font-medium mb-2">
//                   Marks (Max: {selectedAssignment.marks} & only integer )
//                 </label>
//                 <input
//                   type="number"
//                   name="obtainedMarks"
//                   className="w-full p-2 border rounded"
//                   required
//                   onInput={handleInputValidation}
//                   max={selectedAssignment.marks}
//                 />
//               </div>
//               <div className="mb-4">
//                 <label className="block text-gray-400 font-medium mb-2">
//                   Feedback
//                 </label>
//                 <textarea
//                   name="feedback"
//                   className="w-full p-2 border rounded"
//                   rows="3"
//                   required
//                 ></textarea>
//               </div>
//               <div className="flex justify-end gap-4">
//                 <button
//                   type="button"
//                   onClick={closeModal}
//                   className="bg-gray-400 text-white py-2 px-4 rounded-lg hover:bg-gray-500 transition"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600 transition"
//                 >
//                   Submit
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//       <ToastContainer />
//     </div>
//   );
// };

// export default PendingAssignment;





import { onAuthStateChanged } from "firebase/auth";
import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";
import auth from "../Firebase/firebase.init";
import {
  FaFileAlt,
  FaRegFlag,
  FaUserAlt,
  FaRegClock,
  FaCog,
} from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
import { useDarkMode } from "../Context/ThemeContext/DarkmodeContext";

const PendingAssignment = () => {
  const [submittedAssignments, setSubmittedAssignments] = useState(
    useLoaderData([]) // Loads submitted assignments from the loader
  );
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentUserEmail, setCurrentUserEmail] = useState(null);
  const [userName, setUserName] = useState(null);
  const { isDarkMode } = useDarkMode();

  // Listen for auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setCurrentUserEmail(currentUser.email);
        setUserName(currentUser.displayName); // Assuming 'name' is 'displayName' from Firebase
      } else {
        setCurrentUserEmail(null);
        setUserName(null);
      }
    });

    return () => unsubscribe();
  }, []);

  // Open modal to evaluate the selected assignment
  const openModal = (assignment) => {
    setSelectedAssignment(assignment);
    setIsModalOpen(true);
  };

  // Close the modal
  const closeModal = () => {
    setSelectedAssignment(null);
    setIsModalOpen(false);
  };

  // Handle form submission to update assignment marks and feedback
  const handleSubmit = async (e) => {
    e.preventDefault();

    const obtainedMarks = e.target.obtainedMarks.value;
    const feedback = e.target.feedback.value;

    if (!obtainedMarks || !feedback) {
      alert("Please provide marks and feedback.");
      return;
    }

    const updatedAssignment = {
      obtainedMarks,
      feedback,
      status: "Completed",
    };

    try {
      const response = await fetch(
        `https://assignment-11-server-kmj4l66ex-anikaema205s-projects.vercel.app/submitted-assignment/${selectedAssignment._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedAssignment),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update assignment.");
      }

      const result = await response.json();
      setSubmittedAssignments((prevAssignments) =>
        prevAssignments.map((assignment) =>
          assignment._id === selectedAssignment._id
            ? { ...assignment, ...updatedAssignment }
            : assignment
        )
      );

      toast.success("Assignment marked successfully!");
      closeModal();
    } catch (error) {
      console.error("Error updating assignment:", error);
      toast.error("Failed to update assignment.");
    }
  };

  // Filter assignments with "Pending" status
  const pendingAssignments = submittedAssignments.filter(
    (assignment) => assignment.status === "pending"
  );

  if (!currentUserEmail) {
    return (
      <div className="text-center p-6">
        <p className="text-lg text-gray-500">
          Please log in to view orders.
        </p>
      </div>
    );
  }

  // Handle input validation for marks
  const handleInputValidation = (e) => {
    e.target.value = e.target.value.replace(/[^0-9]/g, "");
    if (parseInt(e.target.value, 10) > selectedAssignment.marks) {
      e.target.value = selectedAssignment.marks;
    }
  };

  return (
    <div
      className={`py-10 px-10 md:px-20 lg:px-40 ${
        isDarkMode
          ? "bg-gradient-to-r from-purple-800 via-gray-900 to-black text-purple-300"
          : "bg-gradient-to-r from-red-100 via-white to-red-100 text-black"
      }`}
    >
      <h1
        className={`text-4xl font-bold mb-6 text-center ${
          isDarkMode ? "text-purple-400" : "text-red-500"
        }`}
      >
        My orders 
      </h1>

      {pendingAssignments && pendingAssignments.length > 0 ? (
        <div className="overflow-x-auto">
          <table
            className={`min-w-full table-auto border-collapse border rounded-lg shadow-lg ${
              isDarkMode
                ? "border-gray-700 bg-gray-800"
                : "border-gray-200 bg-white"
            }`}
          >
            <thead>
              <tr
                className={`${
                  isDarkMode
                    ? "bg-gray-700 text-purple-400"
                    : "bg-red-200 text-red-900"
                }`}
              >
                <th className="p-4 border border-gray-300 text-left">
                  <FaUserAlt className="inline mr-2" />
                  Name
                </th>
                <th className="p-4 border border-gray-300 text-left">
                  <FaRegFlag className="inline mr-2" />
                  Mobile Number
                </th>
                <th className="p-4 border border-gray-300 text-left">
                  <FaRegFlag className="inline mr-2" />
                  Email
                </th>
                <th className="p-4 border border-gray-300 text-left">
                  <FaRegFlag className="inline mr-2" />
                  Address
                </th>
                <th className="p-4 border border-gray-300 text-left">
                  <FaFileAlt className="inline mr-2" />
                  Title
                </th>
                <th className="p-4 border border-gray-300 text-left">
                  <FaFileAlt className="inline mr-2" />
                  Size
                </th>
                <th className="p-4 border border-gray-300 text-left">
                  <FaFileAlt className="inline mr-2" />
                  Price
                </th>
                <th className="p-4 border border-gray-300 text-left">
                  <FaRegClock className="inline mr-2" />
                  Submission Date
                </th>
                <th className="p-4 border border-gray-300 text-left">
                  <FaRegClock className="inline mr-2" />
                  Status
                </th>
                
              </tr>
            </thead>
            <tbody>
              {pendingAssignments.map((assignment, index) => (
                <tr
                  key={index}
                  className={`${
                    isDarkMode
                      ? "odd:bg-gray-800 even:bg-gray-900"
                      : "odd:bg-white even:bg-red-50"
                  }`}
                >
                  <td className="p-4 border font-bold border-gray-300">
                    {assignment.name}
                  </td>
                  <td className="p-4 border border-gray-300">
                    {assignment.mobileNumber}
                  </td>
                  <td className="p-4 border border-gray-300">
                    {assignment.email}
                  </td>
                  <td className="p-4 border border-gray-300">
                    {assignment.address}
                  </td>
                  <td className="p-4 border border-gray-300">
                    {assignment.title}
                  </td>
                  <td className="p-4 border border-gray-300">
                    {assignment.size}
                  </td>
                  <td className="p-4 border border-gray-300">
                    {assignment.price}
                  </td>
                  <td className="p-4 border border-gray-300">
                    {new Date(assignment.submissionDate).toLocaleString()}
                  </td>
                  <td className="p-4 border border-gray-300">
                    <span
                      className={`py-1 px-3 rounded-full text-xs ${
                        assignment.status === "Completed"
                          ? isDarkMode
                            ? "bg-green-700 text-green-300"
                            : "bg-green-100 text-green-700"
                          : isDarkMode
                          ? "bg-yellow-700 text-yellow-300"
                          : "bg-yellow-100 text-yellow-700"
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
        <p
          className={`text-center ${
            isDarkMode ? "text-purple-400" : "text-gray-500"
          }`}
        >
          No pending assignments found.
        </p>
      )}

      {/* Modal */}
      {isModalOpen && selectedAssignment && (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex justify-center items-center">
          <div
            className={`p-6 rounded-lg shadow-lg w-96 ${
              isDarkMode ? "bg-black text-purple-300" : "bg-white"
            }`}
          >
            <h2
              className={`text-2xl font-bold mb-4 ${
                isDarkMode ? "text-purple-400" : "text-gray-800"
              }`}
            >
              Evaluate Assignment: {selectedAssignment.title}
            </h2>

            {/* Google Docs Link */}
            {selectedAssignment.googleDoc && (
              <div className="mb-4">
                <label
                  className={`block font-medium ${
                    isDarkMode ? "text-purple-300" : "text-gray-700"
                  } mb-2`}
                >
                  Google Docs Link
                </label>
                <a
                  href={selectedAssignment.googleDoc}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 underline"
                >
                  Open Google Docs
                </a>
              </div>
            )}

            {/* Notes */}
            {selectedAssignment.quickNote && (
              <div className="mb-4">
                <label
                  className={`block font-medium ${
                    isDarkMode ? "text-purple-300" : "text-gray-700"
                  } mb-2`}
                >
                  Notes
                </label>
                <p
                  className={`${
                    isDarkMode ? "text-purple-400" : "text-gray-600"
                  }`}
                >
                  {selectedAssignment.quickNote}
                </p>
              </div>
            )}

            {/* Form to give marks and feedback */}
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-gray-400 font-medium mb-2">
                  Marks (Max: {selectedAssignment.marks} & only integer )
                </label>
                <input
                  type="number"
                  name="obtainedMarks"
                  className="w-full p-2 border rounded"
                  required
                  onInput={handleInputValidation}
                  max={selectedAssignment.marks}
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-400 font-medium mb-2">
                  Feedback
                </label>
                <textarea
                  name="feedback"
                  className="w-full p-2 border rounded"
                  rows="3"
                  required
                ></textarea>
              </div>
              <div className="flex justify-end gap-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="bg-gray-400 text-white py-2 px-4 rounded-lg hover:bg-gray-500 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600 transition"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      <ToastContainer />
    </div>
  );
};

export default PendingAssignment;

