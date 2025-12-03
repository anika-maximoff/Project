import React, { useState } from "react";
import { useLoaderData } from "react-router-dom";

const AssignmentDetails = () => {
  const assignment = useLoaderData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [googleDocsLink, setGoogleDocsLink] = useState("");
  const [quickNote, setQuickNote] = useState("");
  const [userEmail, setUserEmail] = useState("user@example.com"); // Replace with actual logged-in user's email

  const openModal = () => {
    console.log("Opening modal...");
    setIsModalOpen(true);
  };

  const closeModal = () => {
    console.log("Closing modal...");
    setIsModalOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const submissionData = {
      googleDocsLink,
      quickNote,
      userEmail,
      assignmentId: assignment._id,
      status: "pending",
    };

    try {
      const response = await fetch(
        "https://assignment-11-server-kmj4l66ex-anikaema205s-projects.vercel.app/submitted-assignment",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(submissionData),
        }
      );

      if (response.ok) {
        alert("Assignment submitted successfully");
        closeModal(); // Close the modal after successful submission
      } else {
        alert("Failed to submit assignment");
      }
    } catch (error) {
      console.error("Error submitting assignment:", error);
    }
  };

  if (!assignment) {
    return (
      <div className="text-center mt-10">
        <p>Loading assignment details...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto my-10 p-6 bg-white rounded-lg shadow-lg">
      <img
        src={assignment.image}
        alt={assignment.title}
        className="w-full h-64 object-cover rounded-md mb-6"
      />
      <h1 className="text-3xl font-bold mb-4">{assignment.title}</h1>

      <p className="text-gray-600 mb-6">{assignment.description}</p>
      <div className="mb-4">
        <span className="font-semibold">Marks:</span> {assignment.marks}
      </div>
      <div className="mb-4">
        <span className="font-semibold">Difficulty Level:</span>{" "}
        <span className="capitalize">{assignment.difficulty_level}</span>
      </div>
      <div className="mb-4">
        <span className="font-semibold">Due Date:</span>{" "}
        {new Date(assignment.due_date).toLocaleDateString()}
      </div>
      <div className="mb-4">
        <span className="font-semibold">Late Submission Penalty:</span>{" "}
        <span className="text-gray-600">
          {assignment.late_submission_penalty}
        </span>
      </div>
      <div className="mb-6">
        <span className="font-semibold">Tags:</span>
        <div className="flex flex-wrap gap-2 mt-2">
          {assignment.tags && assignment.tags.length > 0 ? (
            assignment.tags.map((tag, index) => (
              <span
                key={index}
                className="bg-blue-100 text-blue-700 text-xs font-medium px-2 py-1 rounded"
              >
                {tag}
              </span>
            ))
          ) : (
            <span className="text-gray-500 italic">No tags available</span>
          )}
        </div>
      </div>

      {/* Button to open the modal */}
      <button
        onClick={openModal}
        className="mt-4 btn bg-blue-500 text-white py-2 px-4 rounded"
      >
        Take assignment
      </button>

      {/* Modal for submitting assignment */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center z-9999">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h2 className="text-2xl font-semibold mb-4">Submit Assignment</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label htmlFor="googleDocsLink" className="block font-semibold">
                  Google Docs Link
                </label>
                <input
                  type="url"
                  id="googleDocsLink"
                  className="w-full p-2 border rounded"
                  value={googleDocsLink}
                  onChange={(e) => setGoogleDocsLink(e.target.value)}
                  required
                />
              </div>
              <div className="mb-4">
                <label htmlFor="quickNote" className="block font-semibold">
                  Quick Note
                </label>
                <textarea
                  id="quickNote"
                  className="w-full p-2 border rounded"
                  value={quickNote}
                  onChange={(e) => setQuickNote(e.target.value)}
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="py-2 px-4 bg-gray-300 text-gray-700 rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="py-2 px-4 bg-blue-500 text-white rounded"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AssignmentDetails;
