import React, { useContext, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import AuthContext from "../Context/AuthContext";
import Swal from "sweetalert2"; // SweetAlert import
import {
  FaPencilAlt,
  FaTags,
  FaImage,
  FaCalendarAlt,
  FaClipboardList,
  FaCertificate,
  FaAlignLeft,
  FaRegSmile,
  FaRegMeh,
  FaRegFrown,
} from "react-icons/fa";
import axios from "axios";
import { useDarkMode } from "../Context/ThemeContext/DarkmodeContext";

const CreateAssignmentPage = () => {
  const [dueDate, setDueDate] = useState(null);
  const { user } = useContext(AuthContext);
  const { isDarkMode } = useDarkMode();

  const handleSubmit = (e) => {
    e.preventDefault();

    const title = e.target.title.value;
    const brand = e.target.brand.value;
    const description = e.target.description.value;
    const size = e.target.size.value;
    const madeIn = e.target.madeIn.value;
    const price = parseInt(e.target.price.value, 10); // Convert to number
    const stat = e.target.stat.value;
    const accords = e.target.accords.value;
    const topNotes = e.target.topNotes.value;
    const mNotes = e.target.mNotes.value;
    const bNotes = e.target.bNotes.value;
    //
    const madeFor = e.target.madeFor.value;
    //
    const image = e.target.image.value;
    // const difficulty_level = e.target.difficulty.value;
    const tags = e.target.tags.value.split(",").map((tag) => tag.trim()); // Split tags into an array
    // const late_submission_penalty = e.target.lateSubmissionPenalty.value;
    // const subject = e.target.subject.value;
    const userEmail = user.email;
    const userName = user.displayName;

    //  Ensure `dueDate` is selected
    // if (!dueDate) {
    //   Swal.fire("Error", "Please select a due date.", "error");
    //   return;
    // }

    // Create the assignment object
    const newAssignment = {
      title,
      brand,
      description,
      size,
      madeIn,
      price,
      stat,
      accords,
      topNotes,
      mNotes,
      bNotes,
      madeFor,
      image,
      tags,
      userEmail,
      userName,
    };

    // Send the assignment data to the backend
    fetch("https://assignment-11-server-kmj4l66ex-anikaema205s-projects.vercel.app/assignments", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newAssignment),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          Swal.fire("Success", "New product created successfully!", "success");
          e.target.reset();
          setDueDate(null); // Clear the date picker
        } else {
          Swal.fire("Error", "Failed to create the product.", "error");
        }
      })
      .catch((error) => {
        console.error("Error creating product:", error);
        Swal.fire(
          "Error",
          "An error occurred while creating the product.",
          "error"
        );
      });
  };

  return (
    <div
      className="flex justify-center items-center min-h-screen "
      style={{
        backgroundImage: "url(https://i.imghippo.com/files/bqeX3018jGA.jpg)",
      }}
    >
      {/* <div className="absolute hero-overlay w-full inset-0 bg-red-500 bg-opacity-50 "></div> */}
      <div className="w-full max-w-lg">
        <h2 className="text-2xl font-extrabold text-center my-6">
          Create New Products
        </h2>
        <form
          onSubmit={handleSubmit}
          className="space-y-4 bg-white bg-opacity-70 p-6 rounded-lg shadow-lg border-2 mb-10 shadow-white border-white focus-within:border-white transition-all duration-300 grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {/* Title */}
          <div className="flex items-center">
            <FaPencilAlt className="mr-3 text-gray-500" />
            <div className="w-full">
              <label
                htmlFor="title"
                className="block text-sm font-medium text-gray-700"
              >
                Title
              </label>
              <input
                id="title"
                name="title"
                type="text"
                placeholder="Enter perfume name"
                className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-300"
                required
              />
            </div>
          </div>
          <div className="flex items-center">
            <FaPencilAlt className="mr-3 text-gray-500" />
            <div className="w-full">
              <label
                htmlFor="brand"
                className="block text-sm font-medium text-gray-700"
              >
                Brand Name
              </label>
              <input
                id="brand"
                name="brand"
                type="text"
                placeholder="Enter brand name"
                className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-300"
                required
              />
            </div>
          </div>

          {/* Description */}
          <div className="flex items-center">
            <FaClipboardList className="mr-3 text-gray-500" />
            <div className="w-full">
              <label
                htmlFor="description"
                className="block text-sm font-medium text-gray-700"
              >
                Description
              </label>
              <textarea
                id="description"
                name="description"
                placeholder="Enter assignment description"
                rows="4"
                className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-300"
                required
              ></textarea>
            </div>
          </div>

          <div className="flex items-center">
            <FaClipboardList className="mr-3 text-gray-500" />
            <div className="w-full">
              <label
                htmlFor="size"
                className="block text-sm font-medium text-gray-700"
              >
                Size
              </label>
              <input
                id="size"
                name="size"
                placeholder="Enter Size"
                rows="4"
                className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-300"
                required
              ></input>
            </div>
          </div>
          <div className="flex items-center">
            <FaClipboardList className="mr-3 text-gray-500" />
            <div className="w-full">
              <label
                htmlFor="madeIn"
                className="block text-sm font-medium text-gray-700"
              >
                Made In
              </label>
              <input
                id="madeIn"
                name="madeIn"
                placeholder="Enter Made In"
                className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-300"
                required
              ></input>
            </div>
          </div>
                {/* id="size"
                name="size"
                placeholder="Enter Size"
                rows="4"
                className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-300"
                required
              ></input>
            </div>
          </div> */}

          {/* Marks */}
          <div className="flex items-center">
            <FaCertificate className="mr-3 text-gray-500" />
            <div className="w-full">
              <label
                htmlFor="price"
                className="block text-sm font-medium text-gray-700"
              >
                Price
              </label>
              <input
                id="price"
                name="price"
                type="number"
                placeholder="Enter Price"
                className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-300"
                required
              />
            </div>
          </div>



          {/* status */}
          <div className="flex items-center">
            <FaClipboardList className="mr-3 text-gray-500" />
            <div className="w-full">
              <label
                htmlFor="stat"
                className="block text-sm font-medium text-gray-700"
              >
                Status
              </label>
              <input
                id="stat"
                name="stat"
                placeholder="Enter Status"
                className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-300"
                required
              ></input>
            </div>
          </div>

          {/* notes */}
          <div className="flex items-center">
            <FaClipboardList className="mr-3 text-gray-500" />
            <div className="w-full">
              <label
                htmlFor="accords"
                className="block text-sm font-medium text-gray-700"
              >
                Accords
              </label>
              <input
                id="accords"
                name="accords"
                placeholder="Enter Main Accords"
                className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-300"
                required
              ></input>
            </div>
          </div>



          <div className="flex items-center">
            <FaClipboardList className="mr-3 text-gray-500" />
            <div className="w-full">
              <label
                htmlFor="topNotes"
                className="block text-sm font-medium text-gray-700"
              >
                Top Notes
              </label>
              <input
                id="topNotes"
                name="topNotes"
                placeholder="Enter Top Notes"
                className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-300"
                required
              ></input>
            </div>
          </div>


          <div className="flex items-center">
            <FaClipboardList className="mr-3 text-gray-500" />
            <div className="w-full">
              <label
                htmlFor="mNotes"
                className="block text-sm font-medium text-gray-700"
              >
                Middle Notes
              </label>
              <input
                id="mNotes"
                name="mNotes"
                placeholder="Enter Middle Notes"
                className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-300"
                required
              ></input>
            </div>
          </div>

          <div className="flex items-center">
            <FaClipboardList className="mr-3 text-gray-500" />
            <div className="w-full">
              <label
                htmlFor="bNotes"
                className="block text-sm font-medium text-gray-700"
              >
                Base Notes
              </label>
              <input
                id="bNotes"
                name="bNotes"
                placeholder="Enter Base Notes"
                className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-300"
                required
              ></input>
            </div>
          </div>


          <div className="flex items-center">
            <FaClipboardList className="mr-3 text-gray-500" />
            <div className="w-full">
              <label
                htmlFor="madeFor"
                className="block text-sm font-medium text-gray-700"
              >
                Made For
              </label>
              <input
                id="madeFor"
                name="madeFor"
                placeholder="Enter Made For"
                className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-300"
                required
              ></input>
            </div>
          </div>
       

               
          {/* Image URL */}
          <div className="flex items-center">
            <FaImage className="mr-3 text-gray-500" />
            <div className="w-full">
              <label
                htmlFor="image"
                className="block text-sm font-medium text-gray-700"
              >
                Thumbnail Image URL
              </label>
              <input
                id="image"
                name="image"
                type="url"
                placeholder="Enter image URL"
                className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-300"
                required
              />
            </div>
          </div>

          {/* Difficulty Level */}
          {/* <div className="flex items-center">
            <div className="w-full">
              <label
                htmlFor="difficulty"
                className="block text-sm font-medium text-gray-700"
              >
                Difficulty Level
              </label>
              <div className="flex gap-3">
                <div className="flex items-center">
                  <FaRegSmile className="text-green-500" />
                  <input
                    type="radio"
                    id="easy"
                    name="difficulty"
                    value="easy"
                    className=""
                    required
                  />
                  <label htmlFor="easy" className="ml-1 text-sm">
                    Easy
                  </label>
                </div>
                <div className="flex items-center">
                  <FaRegMeh className="text-yellow-500" />
                  <input
                    type="radio"
                    id="medium"
                    name="difficulty"
                    value="medium"
                    className=""
                  />
                  <label htmlFor="medium" className="ml-1 text-sm">
                    Medium
                  </label>
                </div>
                <div className="flex items-center">
                  <FaRegFrown className="text-red-500" />
                  <input
                    type="radio"
                    id="hard"
                    name="difficulty"
                    value="hard"
                    className=""
                  />
                  <label htmlFor="hard" className="ml-1 text-sm">
                    Hard
                  </label>
                </div>
              </div>
            </div>
          </div> */}

          {/* Due Date */}
          {/* <div className="flex items-center">
            <FaCalendarAlt className="mr-3 text-gray-500" />
            <div className="w-full">
              <label
                htmlFor="dueDate"
                className="block text-sm font-medium text-gray-700"
              >
                Due Date
              </label>
              <DatePicker
                id="dueDate"
                selected={dueDate}
                onChange={(date) => setDueDate(date)}
                dateFormat="MMMM d, yyyy"
                className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-300"
                placeholderText="Select a date"
                required
              />
            </div>
          </div> */}

          {/* Tags */}
          <div className="flex items-center">
            <FaTags className="mr-3 text-gray-500" />
            <div className="w-full">
              <label
                htmlFor="tags"
                className="block text-sm font-medium text-gray-700"
              >
                Tags (comma-separated)
              </label>
              <input
                id="tags"
                name="tags"
                type="text"
                placeholder="sweet, floral, citrus"
                className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-300"
                required
              />
            </div>
          </div>

          {/* Late Submission Penalty */}
          {/* <div className="flex items-center">
            <FaAlignLeft className="mr-3 text-gray-500" />
            <div className="w-full">
              <label
                htmlFor="lateSubmissionPenalty"
                className="block text-sm font-medium text-gray-700"
              >
                Late Submission Penalty
              </label>
              <textarea
                id="lateSubmissionPenalty"
                name="lateSubmissionPenalty"
                placeholder="Describe late submission policy"
                rows="4"
                className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-300"
                required
              ></textarea>
            </div>
          </div> */}

          {/* Subject */}
          {/* <div className="flex items-center">
            <FaAlignLeft className="mr-3 text-gray-500" />
            <div className="w-full">
              <label
                htmlFor="subject"
                className="block text-sm font-medium text-gray-700"
              >
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="Enter the subject"
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-300"
                required
              />
            </div>
          </div> */}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-red-400 text-white btn rounded-md hover:bg-red-500 transition"
          >
            Create New Product
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateAssignmentPage;
