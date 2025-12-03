import React, { useContext, useEffect, useState } from "react";
import { useLoaderData, useNavigate } from "react-router-dom";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Swal from "sweetalert2"; // Import SweetAlert
import AuthContext from "../Context/AuthContext";
import { useDarkMode } from "../Context/ThemeContext/DarkmodeContext";

const UpdateAssignment = () => {
  const assignment = useLoaderData(); // Loaded data from the router
  const [dueDate, setDueDate] = useState(null);
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const { isDarkMode } = useDarkMode();

  useEffect(() => {
    if (assignment) {
      setDueDate(new Date(assignment.due_date));
    }
  }, [assignment]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!user) {
      Swal.fire({
        title: "Not Logged In",
        text: "Please log in to update assignments.",
        icon: "info",
        confirmButtonText: "OK",
      });
      return;
    }
    // Extract data from form inputs using e.target
    const title = e.target.title.value;
    const description = e.target.description.value;
    const marks = parseInt(e.target.marks.value, 10); // Convert to number
    const image = e.target.image.value;
    const difficulty_level = e.target.difficulty.value;
    const tags = e.target.tags.value.split(",").map((tag) => tag.trim()); // Split tags into an array
    const late_submission_penalty = e.target.lateSubmissionPenalty.value;

    const updatedAssignment = {
      title,
      description,
      marks,
      image,
      difficulty_level,
      tags,
      late_submission_penalty,
      due_date: dueDate.toISOString(),
    };

    fetch(
      `https://assignment-11-server-kmj4l66ex-anikaema205s-projects.vercel.app/assignments/${assignment._id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedAssignment),
      }
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.modifiedCount > 0) {
          Swal.fire({
            title: "Success!",
            text: "Assignment updated successfully.",
            icon: "success",
            confirmButtonText: "OK",
          }).then(() => {
            navigate("/all-assignments");
          });
        } else {
          Swal.fire({
            title: "Error",
            text: "Failed to update the assignment.",
            icon: "error",
            confirmButtonText: "OK",
          });
        }
      })
      .catch((error) => {
        console.error("Error updating assignment:", error);
        Swal.fire({
          title: "Error",
          text: "An error occurred while updating the assignment.",
          icon: "error",
          confirmButtonText: "OK",
        });
      });
  };

  if (!assignment) {
    return <p>Loading...</p>;
  }

  return (
    <div
      className={`flex justify-center items-center min-h-screen ${
        isDarkMode ? "bg-gray-800" : "bg-gray-100"
      }`}
    >
      <div
        className={`w-full max-w-lg ${
          isDarkMode ? "bg-gray-900" : "bg-white"
        } p-6 rounded-lg shadow-lg`}
      >
        <h2
          className={`text-2xl font-semibold text-center m-6 ${
            isDarkMode ? "text-white" : "text-black"
          }`}
        >
          Update Assignment
        </h2>
        <form
          onSubmit={handleSubmit}
          className={`space-y-4 ${
            isDarkMode ? "bg-purple-200 bg-opacity-50" : "bg-white"
          } p-6 rounded-lg shadow-lg`}
        >
          {/* Title */}
          <div>
            <label
              htmlFor="title"
              className={`block text-sm font-medium ${
                isDarkMode ? "text-gray-300" : "text-gray-700"
              }`}
            >
              Title
            </label>
            <input
              id="title"
              name="title"
              defaultValue={assignment.title}
              type="text"
              placeholder="Enter assignment title"
              className={`w-full mt-1 p-2 border ${
                isDarkMode ? "border-gray-600 " : "border-gray-300"
              } rounded-md`}
              required
            />
          </div>

          {/* Description */}
          <div>
            <label
              htmlFor="description"
              className={`block text-sm font-medium ${
                isDarkMode ? "text-gray-300" : "text-gray-700"
              }`}
            >
              Description
            </label>
            <textarea
              id="description"
              name="description"
              defaultValue={assignment.description}
              rows="4"
              placeholder="Enter assignment description"
              className={`w-full mt-1 p-2 border ${
                isDarkMode ? "border-gray-600 " : "border-gray-300"
              } rounded-md`}
              required
            ></textarea>
          </div>

          {/* Marks */}
          <div>
            <label
              htmlFor="marks"
              className={`block text-sm font-medium ${
                isDarkMode ? "text-gray-300" : "text-gray-700"
              }`}
            >
              Marks
            </label>
            <input
              id="marks"
              name="marks"
              defaultValue={assignment.marks}
              type="number"
              placeholder="Enter total marks"
              className={`w-full mt-1 p-2 border ${
                isDarkMode ? "border-gray-600 " : "border-gray-300"
              } rounded-md`}
              required
            />
          </div>

          {/* Image */}
          <div>
            <label
              htmlFor="image"
              className={`block text-sm font-medium ${
                isDarkMode ? "text-gray-300" : "text-gray-700"
              }`}
            >
              Image URL
            </label>
            <input
              id="image"
              name="image"
              defaultValue={assignment.image}
              type="url"
              placeholder="Enter image URL"
              className={`w-full mt-1 p-2 border ${
                isDarkMode ? "border-gray-600 " : "border-gray-300"
              } rounded-md`}
              required
            />
          </div>

          {/* Difficulty Level */}
          <div>
            <label
              htmlFor="difficulty"
              className={`block text-sm font-medium ${
                isDarkMode ? "text-gray-300" : "text-gray-700"
              }`}
            >
              Difficulty Level
            </label>
            <select
              id="difficulty"
              name="difficulty"
              defaultValue={assignment.difficulty_level}
              className={`w-full mt-1 p-2 border ${
                isDarkMode ? "border-gray-600 " : "border-gray-300"
              } rounded-md`}
              required
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>

          {/* Tags */}
          <div>
            <label
              htmlFor="tags"
              className={`block text-sm font-medium ${
                isDarkMode ? "text-gray-300" : "text-gray-700"
              }`}
            >
              Tags (comma-separated)
            </label>
            <input
              id="tags"
              name="tags"
              defaultValue={assignment.tags?.join(", ")}
              type="text"
              placeholder="Enter tags, separated by commas"
              className={`w-full mt-1 p-2 border ${
                isDarkMode ? "border-gray-600 " : "border-gray-300"
              } rounded-md`}
              required
            />
          </div>

          {/* Late Submission Penalty */}
          <div>
            <label
              htmlFor="lateSubmissionPenalty"
              className={`block text-sm font-medium ${
                isDarkMode ? "text-gray-300" : "text-gray-700"
              }`}
            >
              Late Submission Penalty (%)
            </label>
            <input
              id="lateSubmissionPenalty"
              name="lateSubmissionPenalty"
              defaultValue={assignment.late_submission_penalty}
              type="text"
              placeholder="Enter penalty in percentage"
              className={`w-full mt-1 p-2 border ${
                isDarkMode ? "border-gray-600 " : "border-gray-300"
              } rounded-md`}
              required
            />
          </div>

          {/* Due Date */}
          <div>
            <label
              htmlFor="dueDate"
              className={`block text-sm font-medium ${
                isDarkMode ? "text-gray-300" : "text-gray-700"
              }`}
            >
              Due Date
            </label>
            <DatePicker
              id="dueDate"
              selected={dueDate}
              onChange={(date) => setDueDate(date)}
              dateFormat="MMMM d, yyyy"
              className={`w-full mt-1 p-2 border ${
                isDarkMode ? "border-gray-600 " : "border-gray-300"
              } rounded-md`}
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className={`w-full ${
              isDarkMode
                ? "bg-purple-500 bg-opacity-85 text-white hover:bg-purple-600"
                : "bg-red-400 text-white hover:bg-red-500"
            } py-2 rounded-md transition`}
          >
            Update Assignment
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateAssignment;
