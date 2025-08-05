import React from "react";
import { NavLink, useLoaderData, useNavigate } from "react-router";
import Swal from "sweetalert2";

const UpdateUserProfileInfo = () => {
  const navigate = useNavigate();
  const user = useLoaderData();

  const { _id, displayName, photoURL } = user || {};

  const handleUpdate = (e) => {
    e.preventDefault();
    const form = e.target;
    const updateData = {
      photoURL: form.photoURL.value.trim(),
      displayName: form.displayName.value.trim(),
    };

    if (!updateData.photoURL || !updateData.displayName) {
      return Swal.fire({
        icon: "error",
        title: "Error",
        text: "Photo URL and Display Name are required.",
      });
    }

    fetch(`https://plant-care-tracking-server.vercel.app/users/${_id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updateData),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.modifiedCount > 0) {
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Profile Updated Successfully!",
            showConfirmButton: false,
            timer: 1500,
          });
          navigate("/userProfile");
        } else {
          Swal.fire({
            icon: "warning",
            title: "No Changes Detected",
            text: "You didn't update any information.",
          });
        }
      })
      .catch((err) => {
        console.error("Update Error:", err);
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Failed to update profile. Please try again later.",
        });
      });
  };

  if (!_id) {
    Swal.fire({
      icon: "error",
      title: "Error",
      text: "Invalid user data. Redirecting...",
      timer: 2000,
      showConfirmButton: false,
    });
    navigate("/userProfile");
    return null;
  }

  return (
    <div className="flex flex-col items-center my-10">
      <form onSubmit={handleUpdate} className="w-[300px] space-y-5">
        <input
          className="input w-full"
          type="url"
          name="photoURL"
          defaultValue={photoURL || ""}
          placeholder="Enter Photo URL"
        />
        <input
          className="input w-full"
          type="text"
          name="displayName"
          defaultValue={displayName || ""}
          placeholder="Enter Display Name"
        />
        <button className="btn btn-primary w-full" type="submit">
          Update Profile
        </button>
      </form>
      <NavLink
        to="/userProfile"
        className="btn btn-link mt-5"
        data-tip="Back to Profile"
      >
        Go Back
      </NavLink>
    </div>
  );
};

export default UpdateUserProfileInfo;
