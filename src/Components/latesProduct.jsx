import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";
import AssignmentCard from "../Components/AssignmentCard";
import { useDarkMode } from "../Context/ThemeContext/DarkmodeContext";

const SaleAssignment = () => {
  const loadedAssignments = useLoaderData();
  const [assignments, setAssignments] = useState(loadedAssignments);
  const [currentPage, setCurrentPage] = useState(1);
  const [difficulty, setDifficulty] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const { isDarkMode } = useDarkMode();
  const cardsPerPage = 6;

  // Function to get a random set of 4 assignments
  const getRandomAssignments = () => {
    // Get a random sample of 4 assignments
    const randomAssignments = [];
    const assignmentsCopy = [...assignments];
    while (randomAssignments.length < 4 && assignmentsCopy.length > 0) {
      const randomIndex = Math.floor(Math.random() * assignmentsCopy.length);
      randomAssignments.push(assignmentsCopy[randomIndex]);
      assignmentsCopy.splice(randomIndex, 1); // Remove selected item from the array
    }
    return randomAssignments;
  };

  // Get 4 random assignments
  const randomAssignments = getRandomAssignments();

  // Filter assignments based on search query
  const filteredAssignments = randomAssignments.filter((assignment) => {
    const matchesSearch =
      searchQuery === "" ||
      assignment.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      assignment.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase())
      );
    return matchesSearch;
  });

  // Pagination logic
  const indexOfLastCard = currentPage * cardsPerPage;
  const indexOfFirstCard = indexOfLastCard - cardsPerPage;
  const currentAssignments = filteredAssignments.slice(indexOfFirstCard, indexOfLastCard);

  // Handle pagination next
  const nextPage = () => {
    if (indexOfLastCard < filteredAssignments.length) {
      setCurrentPage(currentPage + 1);
    }
  };

  // Handle pagination previous
  const previousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <div
      className={`${
        isDarkMode ? "bg-black" : "bg-gradient-to-r from-[#ff9088]"
      }`}
    >
      <h1
        className={`text-center text-3xl font-bold pt-10 bg-clip-text text-transparent  animate-text bg-[length:200%_200%] ${
          isDarkMode
            ? "bg-gradient-to-r from-purple-300 to-white"
            : "bg-gradient-to-r from-red-600 to-black"
        }`}
      >
        Explore All The Assignments
      </h1>

      {/* Search and Filter */}
      <div className="flex justify-center my-4">
        <input
          type="text"
          placeholder="Search by title or tags"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="px-1 py-2 border rounded-lg mr-4"
        />
      </div>

      <div className="grid md:grid-cols-2 mx-auto lg:grid-cols-3 my-10">
        {currentAssignments.map((assignment) => (
          <AssignmentCard
            key={assignment._id}
            assignments={assignment}
            assignment={assignments}
            setAssignments={setAssignments}
          />
        ))}
      </div>

      {/* Pagination Controls */}
      <div className="flex justify-center py-5">
        <button
          onClick={previousPage}
          disabled={currentPage === 1}
          className={` mr-4 py-2 px-10 flex gap-2 rounded  items-center transition ${
            isDarkMode
              ? "bg-purple-100 hover:bg-purple-300 text-black"
              : "bg-red-300 text-black "
          }`}
        >
          <img
            className="size-5"
            src="https://img.icons8.com/?size=100&id=39776&format=png"
            alt=""
          />
          <span>Previous </span>
        </button>
        <span
          className={`text-lg items-center ${
            isDarkMode ? "text-white" : " text-black "
          }`}
        >
          {currentPage}
        </span>
        <button
          onClick={nextPage}
          disabled={indexOfLastCard >= filteredAssignments.length}
          className={` ml-4 py-2 px-10 flex gap-2 rounded  items-center transition ${
            isDarkMode
              ? "bg-purple-100 hover:bg-purple-300 text-black"
              : "bg-red-300 text-black "
          }`}
        >
          <span>Next </span>
          <img
            className="size-5"
            src="https://img.icons8.com/?size=100&id=39777&format=png"
            alt=""
          />
        </button>
      </div>
    </div>
  );
};

export default SaleAssignment;
