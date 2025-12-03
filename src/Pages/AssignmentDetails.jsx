


import React, { useState, useEffect } from "react";
import { useLoaderData } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import auth from "../Firebase/firebase.init";
import {
  DocumentAddIcon,
  CheckCircleIcon,
  XCircleIcon,
} from "@heroicons/react/solid";
import { useDarkMode } from "../Context/ThemeContext/DarkmodeContext";

const AssignmentDetails = () => {
  const perfume = useLoaderData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { isDarkMode } = useDarkMode();
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    mobileNumber: "",
    email: "",
    address: "",
  });

  const deliveryCharge = 80; // Delivery charge fixed to 80 Taka

  // Calculate the total price with delivery charge
  const totalPrice = perfume.price + deliveryCharge;

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser({
          displayName: currentUser.displayName || "Anonymous",
          email: currentUser.email,
        });
      } else {
        setUser(null);
      }
    });
    return () => unsubscribe();
  }, []);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, mobileNumber, email, address } = formData;
    if (!name || !mobileNumber || !email || !address ) {
      alert("Please fill in all fields.");
      return;
    }

    const submissionData = {
      ...formData,
      perfumeId: perfume._id,
      title: perfume.title,
      size: perfume.size,
      price: totalPrice, // Updated price with delivery charge
      userEmail: user?.email,
    };

    try {
      const response = await fetch(
        "https://assignment-11-server-kmj4l66ex-anikaema205s-projects.vercel.app/submitted-assignment", // Replace with your server endpoint
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(submissionData),
        }
      );

      const result = await response.json();

      if (response.ok) {
        alert("Order submitted successfully");
        closeModal();
      } else {
        alert(result.error || "Something went wrong");
      }
    } catch (error) {
      console.error("Error submitting details:", error);
      alert("Failed to submit details");
    }
  };

  if (!perfume) {
    return (
      <div className="text-center mt-10">
        <p>Loading perfume details...</p>
      </div>
    );
  }

  return (
    <div
      className={`py-10 px-5 md:px-10 lg:px-40 ${
        isDarkMode
          ? "bg-gradient-to-tl from-purple-900 to-black text-purple-200"
          : "bg-gradient-to-tl from-red-50 via-red-100 to-red-300 text-black"
      }`}
    >
      <div className="grid gap-10 grid-cols-1 lg:grid-cols-2">
        <div>
          <img
            src={perfume.image}
            alt={perfume.title}
            className="w-full h-64 object-cover rounded-md mb-6"
          />
          <h1
            className={`text-3xl font-bold py-5 bg-clip-text text-transparent bg-gradient-to-r ${
              isDarkMode ? "from-purple-300 to-purple-500" : "from-red-600 to-black"
            }`}
          >
            {perfume.title}
          </h1>

          <p
            className={`italic mb-6 ${
              isDarkMode ? "text-purple-400" : "text-gray-600"
            }`}
          >
            {perfume.description}
          </p>
        </div>
        <div>
          <div className="mb-4">
            <span
              className={`font-semibold ${
                isDarkMode ? "text-purple-300" : "text-red-600"
              }`}
            >
              Brand:
            </span>{" "}
            {perfume.brand}
          </div>
          <div className="mb-4">
            <span
              className={`font-semibold ${
                isDarkMode ? "text-purple-300" : "text-red-600"
              }`}
            >
              Size:
            </span>{" "}
            {perfume.size}
          </div>
          <div className="mb-4">
            <span
              className={`font-semibold ${
                isDarkMode ? "text-purple-300" : "text-red-600"
              }`}
            >
              Made In:
            </span>{" "}
            {perfume.madeIn}
          </div>
          <div className="mb-4">
            <span
              className={`font-semibold ${
                isDarkMode ? "text-purple-300" : "text-red-600"
              }`}
            >
              Price:
            </span>{" "}
            {perfume.price}
          </div>
          <div className="mb-4">
            <span
              className={`font-semibold ${
                isDarkMode ? "text-purple-300" : "text-red-600"
              }`}
            >
              Delivery Charge:
            </span>{" "}
            {deliveryCharge} Taka
          </div>
          <div className="mb-4">
            <span
              className={`font-semibold ${
                isDarkMode ? "text-purple-300" : "text-red-600"
              }`}
            >
              Total Price:
            </span>{" "}
            {totalPrice} Taka
          </div>

          <div className="mb-4">
            <span
              className={`font-semibold ${
                isDarkMode ? "text-purple-300" : "text-red-600"
              }`}
            >
              Accords:
            </span>{" "}
            {perfume.accords}
          </div>
          <div className="mb-4">
            <span
              className={`font-semibold ${
                isDarkMode ? "text-purple-300" : "text-red-600"
              }`}
            >
              Top Notes:
            </span>{" "}
            {perfume.topNotes}
          </div>
          <div className="mb-4">
            <span
              className={`font-semibold ${
                isDarkMode ? "text-purple-300" : "text-red-600"
              }`}
            >
              Middle Notes:
            </span>{" "}
            {perfume.mNotes}
          </div>
          <div className="mb-4">
            <span
              className={`font-semibold ${
                isDarkMode ? "text-purple-300" : "text-red-600"
              }`}
            >
              Base Notes:
            </span>{" "}
            {perfume.bNotes}
          </div>
          <div className="mb-4">
            <span
              className={`font-semibold ${
                isDarkMode ? "text-purple-300" : "text-red-600"
              }`}
            >
              Made For:
            </span>{" "}
            {perfume.madeFor}
          </div>

          <div className="mb-6">
            <div className="flex flex-wrap gap-2 mt-2">
              {perfume.tags && perfume.tags.length > 0 ? (
                perfume.tags.map((tag, index) => (
                  <span
                    key={index}
                    className={`text-xs font-medium px-2 py-1 rounded ${
                      isDarkMode
                        ? "bg-purple-600 text-purple-200"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    #{tag}
                  </span>
                ))
              ) : (
                <span className="text-gray-500 italic"></span>
              )}
            </div>

            <button
              onClick={openModal}
              className="mt-4 bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700 transition"
            >
              <DocumentAddIcon className="h-5 w-5 inline mr-2" />
              Buy Now
            </button>

            <button
              className="mt-4 mx-5 bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700 transition"
            >
              <DocumentAddIcon className="h-5 w-5 inline mr-2" />
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center">
          <div
            className={`p-6 rounded-lg shadow-lg w-96 ${
              isDarkMode ? "bg-black text-purple-300" : "bg-white"
            }`}
          >
            <h2
              className={`text-2xl font-semibold mb-4 ${
                isDarkMode ? "text-purple-400" : "text-red-700"
              }`}
            >
              Submit Order
            </h2>
            <form onSubmit={handleSubmit}>
              <div className="flex gap-4">
                <div>
                  <div className="mb-4">
                <label
                  className={`block font-semibold ${
                    isDarkMode ? "text-purple-300" : "text-red-600"
                  }`}
                >
                  Name
                </label>
                <input
                  type="text"
                  className={`w-full p-2 border rounded ${
                    isDarkMode
                      ? "border-gray-600 bg-gray-800 text-purple-200"
                      : "border-gray-300"
                  }`}
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="mb-4">
                <label
                  className={`block font-semibold ${
                    isDarkMode ? "text-purple-300" : "text-red-600"
                  }`}
                >
                  Mobile Number
                </label>
                <input
                  type="text"
                  className={`w-full p-2 border rounded ${
                    isDarkMode
                      ? "border-gray-600 bg-gray-800 text-purple-200"
                      : "border-gray-300"
                  }`}
                  name="mobileNumber"
                  value={formData.mobileNumber}
                  onChange={handleInputChange}
                  required
                />
              </div>

             


                </div>
                <div>
                   <div className="mb-4">
                <label
                  className={`block font-semibold ${
                    isDarkMode ? "text-purple-300" : "text-red-600"
                  }`}
                >
                  Email Address
                </label>
                <input
                  type="email"
                  className={`w-full p-2 border rounded ${
                    isDarkMode
                      ? "border-gray-600 bg-gray-800 text-purple-200"
                      : "border-gray-300"
                  }`}
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="mb-4">
                <label
                  className={`block font-semibold ${
                    isDarkMode ? "text-purple-300" : "text-red-600"
                  }`}
                >
                  House Address
                </label>
                <textarea
                  className={`w-full p-2 border rounded ${
                    isDarkMode
                      ? "border-gray-600 bg-gray-800 text-purple-200"
                      : "border-gray-300"
                  }`}
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                />
              </div>

                </div>
              </div>
              <div className="mb-4">
                <span
                  className={`font-semibold ${
                    isDarkMode ? "text-purple-300" : "text-red-600"
                  }`}
                >
                  Product Title:
                </span>{" "}
                {perfume.title}
              </div>
              <div className="mb-4">
                <span
                  className={`font-semibold ${
                    isDarkMode ? "text-purple-300" : "text-red-600"
                  }`}
                >
                  Size:
                </span>{" "}
                {perfume.size}
              </div>
              <div className="mb-4">
                <span
                  className={`font-semibold ${
                    isDarkMode ? "text-purple-300" : "text-red-600"
                  }`}
                >
                  Price:
                </span>{" "}
                {totalPrice}
              </div>

              <div className="mb-4">
                <span
                  className={`font-semibold ${
                    isDarkMode ? "text-purple-300" : "text-red-600"
                  }`}
                >
                User Email:
                </span>{" "}
                {user?.email}
              </div>

              <div className="flex justify-between">
                <button
                  type="submit"
                  className="bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700 transition"
                >
                  <CheckCircleIcon className="h-5 w-5 inline mr-2" />
                  Submit Order
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  className={`py-2 px-4 rounded transition ${
                    isDarkMode
                      ? "bg-gray-700 text-purple-300 hover:bg-gray-800"
                      : "bg-gray-300 text-gray-700 hover:bg-gray-400"
                  }`}
                >
                  <XCircleIcon className="h-5 w-5 inline mr-2" />
                  Close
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

