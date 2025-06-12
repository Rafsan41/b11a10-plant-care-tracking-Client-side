import React from "react";
import { AuthContex } from "./AuthContex.";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "./../Firebase/firebase.init";
const AuthProvider = ({ children }) => {
  const createUser = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const userinfo = {
    createUser,
  };
  return <AuthContex value={userinfo}>{children}</AuthContex>;
};

export default AuthProvider;
