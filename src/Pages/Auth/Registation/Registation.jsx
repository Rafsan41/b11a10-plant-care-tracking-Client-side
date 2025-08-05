import React, { use } from "react";
import { NavLink, useNavigate } from "react-router";

import Swal from "sweetalert2";
import { AuthContext } from "../../../Contex/AuthProvider";

const Registation = () => {
  const navigate = useNavigate();
  const { createUser } = use(AuthContext);
  console.log(createUser);

  const handelRegistation = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const { email, password, ...rest } = Object.fromEntries(formData.entries());
    const userProfile = {
      password,
      email,
      ...rest,
    };

    console.log(email, password, userProfile),
      createUser(email, password)
        .then((result) => {
          console.log(result.user);
          fetch("https://plant-care-tracking-server.vercel.app/users", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(userProfile),
          })
            .then((res) => res.json())
            .then((data) => {
              console.log("after save", data);
              if (data.insertedId) {
                Swal.fire({
                  position: "center",
                  icon: "success",
                  title: "Registation successfull",
                  showConfirmButton: false,
                  timer: 3000,
                });
              }
              navigate(`/`);
            });
        })
        .catch((error) => {
          console.log(error);
        });
  };

  return (
    <div>
      <div className="hero  min-h-screen">
        <div className="hero-content flex-col lg:flex-col ">
          <div className="text-center  ">
            <h1 className="text-5xl font-bold">Registation </h1>
            <p className="py-6"></p>
          </div>
          <div className="card bg-base-100 w-[500px] shrink-0 shadow-2xl">
            <div className="card-body ">
              <form onSubmit={handelRegistation}>
                <fieldset className="fieldset text-2xl">
                  <label className="label">User Name</label>
                  <input
                    type="text"
                    className="input w-full"
                    name="displayName"
                    placeholder="User Name"
                  />

                  <label className="label">Contact Numer</label>
                  <input
                    type="number"
                    className="input w-full"
                    name="phoneNumber"
                    placeholder="Enter your Phone Number With Contry Code"
                  />
                  <label className="label">Address</label>
                  <input
                    type="text"
                    className="input w-full"
                    name="Address"
                    placeholder="Enter your permanant address"
                  />
                  <label className="label">Photot URL</label>
                  <input
                    type="url"
                    className="input w-full"
                    name="photoURL"
                    placeholder="https://"
                  />

                  <label className="label">Email</label>
                  <input
                    type="email"
                    className="input  w-full"
                    name="email"
                    placeholder="Email"
                  />
                  <label className="label">Password</label>
                  <input
                    type="password"
                    className="input w-full"
                    name="password"
                    placeholder="Password"
                  />

                  <div>
                    <a className="link link-hover">Forgot password?</a>
                  </div>
                  <button className="btn btn-neutral mt-4 text-2xl">
                    Registation
                  </button>
                  <p>
                    Already have an accout?{" "}
                    <NavLink className="font-bold" to="/logIn">
                      Log In Here
                    </NavLink>
                  </p>
                </fieldset>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Registation;
