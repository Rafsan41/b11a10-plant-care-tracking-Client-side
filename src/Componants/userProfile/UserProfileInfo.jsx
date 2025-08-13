import React, { useContext } from "react";

import { FaRegEdit } from "react-icons/fa";
import { NavLink, useLoaderData } from "react-router";
import { AuthContext } from "../../Contex/AuthProvider";

const UserProfileInfo = () => {
  const { user } = useContext(AuthContext);
  const userData = useLoaderData();

  const displayName =
    userData?.displayName || user?.displayName || "No Name Found";
  const email =
    userData?.email ||
    user?.email ||
    user?.providerData?.[0]?.email ||
    "No Email Found";
  const photoURL = user?.photoURL || "/default-profile.png"; // fallback image
  const id = userData?._id;

  return (
    <div className="my-10 flex justify-center items-center flex-col">
      <div className="avatar mb-5">
        <div className="w-40 rounded-full ring ring-primary ring-offset-2">
          <img src={photoURL} alt="User" />
        </div>
      </div>

      <h2 className="text-2xl font-bold">{displayName}</h2>
      <p className="text-xl mb-4">{email}</p>

      <NavLink
        to={`/users/${id}`}
        className="btn btn-primary btn-disabled  flex items-center gap-2">
        Update Profile <FaRegEdit />
      </NavLink>
    </div>
  );
};

export default UserProfileInfo;
