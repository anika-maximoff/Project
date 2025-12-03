import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "../MainLayout/MainLayout";
import LoginPage from "../Pages/LoginPage";
import RegisterPage from "../Pages/RegisterPage";
import CreateAssignmentPage from "../Pages/CreateAssignmentPage";
import AllAssignment from "../Pages/AllAssignment";
import PendingAssignment from "../Pages/PendingAssignment";
import MySubmitted from "../Pages/MySubmitted";
import HomePage from "../Pages/HomePage";
import AttemptedAssignment from "../Pages/AttemptedAssignment";
import AssignmentDetails from "../Pages/AssignmentDetails";
import UpdateAssignment from "../Pages/UpdateAssignment";
import PrivateRoute from "../Private Route/PrivateRoute";
import ErrorComponent from "../Components/Error";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    children: [
      {
        path: "/",
        element: <HomePage></HomePage>,
      },
      {
        path: "/login",
        element: <LoginPage></LoginPage>,
      },
      {
        path: "/register",
        element: <RegisterPage></RegisterPage>,
      },
      {
        path: "*",
        element: <ErrorComponent></ErrorComponent>,
      },
      {
        path: "/create-assignment",
        element: (
          <PrivateRoute>
            <CreateAssignmentPage></CreateAssignmentPage>
          </PrivateRoute>
        ),
      },
      {
        path: "/all-assignments",
        element: <AllAssignment></AllAssignment>,
        loader: () =>
          fetch("https://assignment-11-server-one-xi.vercel.app/assignments"),
      },
      {
        path: "/pending-assignments",
        element: <PendingAssignment></PendingAssignment>,
        loader: () =>
          fetch(
            "https://assignment-11-server-kmj4l66ex-anikaema205s-projects.vercel.app/submitted-assignment"
          ),
      },
      {
        path: "/submitted-assignments",
        element: (
          <PrivateRoute>
            <MySubmitted></MySubmitted>
          </PrivateRoute>
        ),
      },
      // {
      //   path: "/my-attempted-assignments",
      //   element: <AttemptedAssignment></AttemptedAssignment>,
      // },
      {
        path: "/assignments/:id",
        element: (
          <PrivateRoute>
            <AssignmentDetails></AssignmentDetails>
          </PrivateRoute>
        ),
        loader: ({ params }) =>
          fetch(
            `https://assignment-11-server-one-xi.vercel.app/assignments/${params.id}`
          ),
      },
      {
        path: "/update/:id",
        element: (
          <PrivateRoute>
            <UpdateAssignment></UpdateAssignment>
          </PrivateRoute>
        ),
        loader: ({ params }) =>
          fetch(
            `https://assignment-11-server-one-xi.vercel.app/assignments/${params.id}`
          ),
      },
    ],
  },
]);

export default router;
