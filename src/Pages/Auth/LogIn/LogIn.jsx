import React, { use, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router";

import Swal from "sweetalert2";
import { AuthContext } from "../../../Contex/AuthProvider";

const LogIn = () => {
  const { logIn, setuser, googleLogIn } = use(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [error, setError] = useState(" ");

  const handelLogIn = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;
    console.log(email, password);
    logIn(email, password)
      .then((result) => {
        console.log(result.user);
        setuser(result.user);
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "log In Successfull ",
          showConfirmButton: false,
          timer: 2000,
        });
        navigate(`${location?.state || "/"}`);
        const logInInfo = {
          email,
          displayName: result?.user?.displayName,
          photoURL: result?.user?.photoURL,
        };
        fetch("https://plant-care-tracking-server.vercel.app/user", {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(logInInfo),
        })
          .then((res) => res.json())
          .then((data) => {
            console.log("after save", data);
          });
      })
      .catch((error) => {
        console.log(error.massage);
      });
  };

  const handelGoogleLogIn = (e) => {
    e.preventDefault();
    googleLogIn()
      .then((result) => {
        const user = result.user;
        setuser(user);
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Register with Google Successfull ",
          showConfirmButton: false,
          timer: 2000,
        });
        navigate(`${location.state || "/"}`);
      })
      .catch((error) => {
        setError(error);
      });
  };

  return (
    <div>
      {" "}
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
              <form onSubmit={handelLogIn}>
                <fieldset className="fieldset text-2xl">
                  <label className="label">Email</label>
                  <input
                    type="email"
                    className="input w-full"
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
                    Login
                  </button>
                  <p className="text-center">OR</p>
                  <button
                    onClick={handelGoogleLogIn}
                    className="btn btn-neutral mt-4 text-2xl"
                  >
                    Login With Google
                  </button>

                  <p>
                    Don't Have any Account ?{" "}
                    <NavLink className="font-bold" to="/registation">
                      Registation Here
                    </NavLink>
                  </p>
                </fieldset>
              </form>
              <p>{error.massage}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogIn;
