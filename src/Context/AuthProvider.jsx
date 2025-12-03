import React, { useEffect, useState } from "react";
import AuthContext from "./AuthContext";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateCurrentUser,
} from "firebase/auth";
import auth from "../Firebase/firebase.init";
import axios from "axios";

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const createUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const signInUser = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };

  const signOutUser = () => {
    setLoading(true);
    return signOut(auth);
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      console.log("state", currentUser);

      if (currentUser?.email) {
        const user = { email: currentUser.email };

        axios
          .post("https://assignment-11-server-one-xi.vercel.app/jwt", user, {
            withCredentials: true,
          })
          .then((res) => {
            console.log("login token", res.data);
            setLoading(false);
          })
          .catch((err) => console.error("Error generating token:", err));
      } else {
        axios
          .post(
            "https://assignment-11-server-one-xi.vercel.app/logout",
            {},
            {
              withCredentials: true,
            }
          )
          .then((res) => {
            console.log("logout", res.data);
            setLoading(false);
          });
        //make sure to see "logout, success:true" when the user logs out and no token in application tab
      }
    });

    return () => unsubscribe();
  }, []);
  // useEffect(() => {
  //   const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
  //     setUser(currentUser);
  //     console.log("state", currentUser);
  //     if (currentUser?.email) {
  //       const user = { email: currentUser.email };

  //   axios
  //     .post(
  //       "https://assignment-11-server-one-xi.vercel.app/jwt",
  //       user,
  //       {
  //         withCredentials: true,
  //       }
  //     )
  //     .then((res) => {
  //       console.log("login token", res.data);
  //       setLoading(false);
  //     })
  //     .catch((err) => console.log("error generating token", err));
  // } else {
  //   axios
  //     .post(
  //       "https://assignment-11-server-one-xi.vercel.app/logout",
  //       {},
  //       {
  //         withCredentials: true,
  //       }
  //     )
  //     .then((res) => {
  //       console.log("logout", res.data);
  //       setLoading(false);
  //     });
  //make sure to see "logout, success:true" when the user logs out and no token in application tab
  //     }
  //   });
  //   return () => {
  //     unsubscribe();
  //   };
  // }, []);

  const authInfo = {
    user,
    loading,
    createUser,
    signInUser,
    signOutUser,
  };

  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
