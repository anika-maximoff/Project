import React, { useContext, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom"; 
import AuthContext from "../Context/AuthContext";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import { useDarkMode } from "../Context/ThemeContext/DarkmodeContext";

const AssignmentCard = ({ assignments, setAssignments, assignment }) => {
  const navigate = useNavigate(); 
  const { user } = useContext(AuthContext);
  const { isDarkMode } = useDarkMode();

  const handleDelete = (_id) => {
    if (!user) {
      Swal.fire({
        title: "Not Logged In",
        text: "Please log in to delete assignments.",
        icon: "info",
        confirmButtonText: "OK",
      });
      return;
    }
    if (assignments.creatorEmail !== user.email) {
      Swal.fire({
        title: "Permission Denied",
        text: "You cannot delete an assignment you did not create.",
        icon: "error",
        confirmButtonText: "OK",
      });
      return;
    }

    Swal.fire({
      title: "Are you sure?",
      text: "You will not be able to recover this assignment!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(
          `https://assignment-11-server-kmj4l66ex-anikaema205s-projects.vercel.app/assignments/${_id}`,
          {
            method: "DELETE",
          }
        )
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount > 0) {
              Swal.fire(
                "Deleted!",
                "Your assignment has been deleted.",
                "success"
              );
              const remaining = assignment.filter(
                (assign) => assign._id !== _id
              );
              setAssignments(remaining);
            } else {
              Swal.fire(
                "Error",
                "There was an issue deleting the assignment.",
                "error"
              );
            }
          })
          .catch((error) => {
            console.error("Error deleting assignment:", error);
            Swal.fire(
              "Error",
              "There was an issue deleting the assignment.",
              "error"
            );
          });
      }
    });
  };

  
  const handleViewAssignment = () => {
    navigate(`/assignments/${assignments._id}`); 
  };

  return (
    <div className="max-w-full relative md:max-w-1/2 lg:max-w-1/3 m-5 border border-white rounded-lg shadow-lg hover:shadow-white  flex flex-col justify-between">
      <div
        className={` mx-2 mt-16 flex-grow ${
          isDarkMode
            ? "bg-purple-300 bg-opacity-80"
            : "bg-red-300 bg-opacity-40"
        }`}
      >
        <img
          src={assignments.image}
          alt={assignments.title}
          className="mx-2 w-11/12 -top-5 rounded-2xl absolute h-48 transition-transform duration-500 ease-in-out transform hover:scale-105"
        />
        <div className="p-6 mt-28 italic">
          <h2
            className={`text-xl font-bold bg-clip-text text-transparent animate-text bg-[length:200%_200%] ${
              isDarkMode
                ? "bg-gradient-to-r from-purple-600 to-black"
                : "bg-gradient-to-r from-red-600 to-black"
            }`}
          >
            {assignments.title} {assignments.size} for {assignments.madeFor}
          </h2>
          <br />
          <div className="mb-4 flex justify-between">
            <div>
              <span className="text-gray-900 font-medium">Price:</span>{" "}
              {assignments.price}
            </div>
            {/* <div className="flex  justify-start">
              <img
                className="size-6"
                src="https://img.icons8.com/?size=80&id=32694&format=png"
                alt=""
              />
              <span className="text-gray-900 font-medium"></span>{" "}
              {new Date(assignments.due_date).toLocaleDateString()}
            </div> */}
          </div>
          {/* <div className="mb-4">
            <span className="text-gray-900 font-medium">Difficulty Level:</span>{" "}
            <span className="capitalize">{assignments.difficulty_level}</span>
          </div> */}

          <div className="mb-4">
            <div className="flex flex-wrap gap-2 mt-2">
              {assignments.tags.map((tag, index) => (
                <span
                  key={index}
                  className="bg-red-100 text-red-700 text-xs font-medium px-2 py-1 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="mb-4">
            <span className="text-gray-900 font-sm text-sm italic">
              Manufractured By: {assignments.brand}{" "}
            </span>{" "}
          </div>
        </div>
      </div>

      {/* Buttons for View and Update */}
      <div className="flex justify-between py-2 px-5">
        <NavLink to={`/assignments/${assignments._id}`}>
          <button
            onClick={handleViewAssignment}
            className={` text-white py-2 px-4 rounded   transition ${
              isDarkMode
                ? "bg-purple-500 hover:bg-purple-700"
                : "bg-[#ff5e52] hover:bg-[#ff4639]"
            }`}
          >
            View Details
          </button>
        </NavLink>
        {/* <NavLink to={`/update/${assignments._id}`}>
          <button
            className={`  py-2 px-4 rounded   transition ${
              isDarkMode
                ? "bg-gray-100 hover:bg-purple-300 text-black"
                : "bg-gray-500 text-white "
            }`}
          >
            Update
          </button>
        </NavLink>
        <button
          onClick={() => handleDelete(assignments._id)}
          className={` text-white py-2 px-4 rounded   transition ${
            isDarkMode
              ? "bg-purple-500 hover:bg-purple-700"
              : "bg-[#ff5e52] hover:bg-[#ff4639]"
          }`}
        >
          Delete
        </button> */}
      </div>
    </div>
  );
};

export default AssignmentCard;
