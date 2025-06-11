import React from "react";
import { NavLink } from "react-router";

const Registation = () => {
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
              <fieldset className="fieldset text-2xl">
                <label className="label">User Name</label>
                <input
                  type="text"
                  className="input w-full"
                  name="displayName"
                  placeholder="User Name"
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
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Registation;
