import React, { useContext, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import AuthContext from "../Context/AuthContext";
import { toast } from "react-toastify";
import { useDarkMode } from "../Context/ThemeContext/DarkmodeContext";
import { MoonIcon, SunIcon } from "@heroicons/react/solid";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const { user, signOutUser } = useContext(AuthContext);
  const { isDarkMode, setIsDarkMode } = useDarkMode();
  const navigate = useNavigate();

  const handleSignOut = () => {
    signOutUser()
      .then(() => {
        console.log("Successful sign out");

        navigate("/");
        toast.success("Sign Out Successfully");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <nav
      className={`relative  text-white px-3 md:px-10 lg:px-20 ${
        isDarkMode
          ? "bg-gradient-to-r from-gray-950 via-gray-800 to-purple-900"
          : "bg-gradient-to-r from-gray-950 via-gray-800 to-red-400"
      } focus:outline-none`}
    >
      <div className=" mx-auto px-1 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Website Name/Logo */}
          <div className="flex items-center">
            <span className="text-2xl font-bold">
              Aro
              <span
                className={` ${
                  isDarkMode ? "text-[#c444ff] " : "text-[#ff7167]"
                }`}
              >
                Melia
              </span>
            </span>
          </div>

          {/* Large Screen Menu */}
          <div className="hidden md:flex space-x-10 font-semibold">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `hover:text-gray-200 ${
                  isActive
                    ? isDarkMode
                      ? "text-[#c444ff]"
                      : "text-[#ff7167]"
                    : ""
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/all-assignments"
              className={({ isActive }) =>
                `hover:text-gray-200 ${
                  isActive
                    ? isDarkMode
                      ? "text-[#c444ff]"
                      : "text-[#ff7167]"
                    : ""
                }`
              }
            >
              All Products
            </NavLink>
            {/* {user && (
              <NavLink
                to="/pending-assignments"
                className={({ isActive }) =>
                  `hover:text-gray-200 ${
                    isActive
                      ? isDarkMode
                        ? "text-[#c444ff]"
                        : "text-[#ff7167]"
                      : ""
                  }`
                }
              >
                My Orders
              </NavLink>
            )} */}
            {user && (
              <NavLink
                to="/submitted-assignments"
                className={({ isActive }) =>
                  `hover:text-gray-200 ${
                    isActive
                      ? isDarkMode
                        ? "text-[#c444ff]"
                        : "text-[#ff7167]"
                      : ""
                  }`
                }
              >
                My orders
              </NavLink>
            )}
          </div>
          <div
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="cursor-pointer"
          >
            {isDarkMode ? (
              <SunIcon className="w-6 h-6 text-yellow-500" />
            ) : (
              <MoonIcon className="w-6 h-6 text-gray-200" />
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex gap-5 font-semibold">
            {user ? (
              <>
                {/* Profile Picture */}
                <div className="relative flex items-center space-x-3">
                  <button
                    onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                    className="flex items-center space-x-2"
                  >
                    <img
                      src={user.photoURL || "/default-avatar.png"}
                      alt="Profile"
                      className="w-8 h-8 rounded-full"
                    />
                    <div className="absolute top-5 inset-0 -left-12 w-20 h-7 flex justify-center items-center bg-black bg-opacity-50 text-white text-sm rounded-full opacity-0 hover:opacity-100 transition-opacity duration-300">
                      {user.displayName || "User"}
                    </div>
                    {isProfileMenuOpen && (
                      <div
                        className={`absolute right-24 top-10 mt-2 w-48 rounded-lg shadow-lg ${
                          isDarkMode ? "bg-[#b978ff]" : "bg-[#ff7167]"
                        }`}
                      >
                        <div className="relative">
                          {/* Cone-like Shape */}
                          <div
                            className={`absolute -top-3 right-4 w-4 h-4  rotate-45 transform origin-bottom-left ${
                              isDarkMode ? "bg-[#b978ff]" : "bg-[#ff7167]"
                            }`}
                          ></div>
                        </div>
                        <NavLink
                          to="/create-assignment"
                          className={({ isActive }) =>
                            `block px-4 py-2 font-semibold hover:text-gray-600 ${
                              isActive ? "text-gray-800 font-semibold" : ""
                            }`
                          }
                        >
                          Create New Products
                        </NavLink>
                        
                        
                      </div>
                    )}
                  </button>

                  <button
                    onClick={handleSignOut}
                    className={`ml-4 text-sm px-2 py-2 rounded ${
                      isDarkMode
                        ? "bg-[#b978ff] hover:bg-[#a754ff]"
                        : "bg-[#ff7167] hover:bg-[#ff5454] border border-black"
                    }`}
                  >
                    Log Out
                  </button>
                </div>
              </>
            ) : (
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `hover:text-gray-200 btn btn-sm ${
                    isActive
                      ? isDarkMode
                        ? "text-[#c037ff]"
                        : "text-[#ff564a]"
                      : ""
                  }`
                }
              >
                Login
              </NavLink>
            )}

            <div className="md:hidden relative">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="focus:outline-none"
              >
                <svg
                  className="h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16m-7 6h7"
                  />
                </svg>
              </button>

              {/* Dropdown Menu */}
              {isMobileMenuOpen && (
                <div
                  className={`absolute right-0 mt-2 w-48 rounded-lg shadow-lg ${
                    isDarkMode ? "bg-[#b978ff]" : "bg-[#ff7167]"
                  }`}
                >
                  <div className="relative">
                    {/* Cone-like Shape */}
                    <div
                      className={`absolute -top-3 right-4 w-4 h-4  rotate-45 transform origin-bottom-left ${
                        isDarkMode ? "bg-[#b978ff]" : "bg-[#ff7167]"
                      }`}
                    ></div>
                  </div>
                  <NavLink
                    to="/all-assignments"
                    className={({ isActive }) =>
                      `block px-4 py-2 font-semibold hover:text-gray-600 ${
                        isActive ? "text-gray-800 font-semibold" : ""
                      }`
                    }
                  >
                    All Products
                  </NavLink>
                  {user && (
                    <NavLink
                      to="/submitted-assignments"
                      className={({ isActive }) =>
                        `block px-4 py-2 font-semibold hover:text-gray-600 ${
                          isActive ? "text-gray-800 font-semibold" : ""
                        }`
                      }
                    >
                      My Orders
                    </NavLink>

                  )}
                  
                  {/* {user && (
                    <NavLink
                      to="/pending-assignments"
                      
                      className={({ isActive }) =>
                        `block px-4 py-2 font-semibold hover:text-gray-600 ${
                          isActive ? "text-gray-800 font-semibold" : ""
                        }`
                      }
                    >
                      Cart
                    </NavLink>
                    
                  )} */}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
