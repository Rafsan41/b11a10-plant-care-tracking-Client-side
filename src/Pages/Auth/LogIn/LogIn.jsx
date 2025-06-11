import React from "react";
import { NavLink } from "react-router";

const LogIn = () => {
  return (
    <div>
      LogIn
      <div className="hero bg-base-200 min-h-screen">
        <div className="hero-content flex-col lg:flex-row-reverse">
          <div className="text-center lg:text-left w-[50%] ml-20">
            <h1 className="text-5xl font-bold">Login Here!</h1>
            <p className="py-6 text-2xl">
              we offers secure access, personalized plant tracking, schedule
              syncing, password recovery, responsive design, and a soothing
              plant-themed interface, ensuring a smooth, private, and
              user-friendly experience across devices.
            </p>
          </div>
          <div className="card bg-base-100 w-[500px] shrink-0 shadow-2xl">
            <div className="card-body">
              <fieldset className="fieldset text-2xl">
                <label className="label">Email</label>
                <input
                  type="email"
                  className="input w-full"
                  placeholder="Email"
                />
                <label className="label">Password</label>
                <input
                  type="password"
                  className="input w-full"
                  placeholder="Password"
                />
                <div>
                  <a className="link link-hover">Forgot password?</a>
                </div>
                <button className="btn btn-neutral mt-4 text-2xl">Login</button>
                <p className="text-center">OR</p>
                <button className="btn btn-neutral mt-4 text-2xl">
                  Login With Google
                </button>

                <p>
                  Don't Have any Account ?{" "}
                  <NavLink className="font-bold" to="/registation">
                    Registation Here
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

export default LogIn;
