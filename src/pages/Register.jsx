import React, { useState } from "react";
import { userServices } from "../services/api";
import { toast } from "react-toastify";
import { Link, Navigate, useNavigate } from "react-router";
import Cookies from "js-cookie";

const Register = () => {
  const [user, setUser] = useState({
    username: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const res = await userServices.register(user);
      if (res.statusCode === 200) {
        toast.success(res.message);
      }
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (error) {
      if (error.response.data.success == false) {
        toast.error(error.response.data.message);
      }
    }
  };

  const savedUser = Cookies.get("token");

  if (savedUser) {
    return <Navigate to={"/"} />;
  }

  return (
    <>
      <form onSubmit={handleRegister} className="form">
        <div className="title">Welcome</div>
        <div className="subtitle">Let's create your account!</div>
        <div className="input-container ic1">
          <input
            onChange={(e) =>
              setUser((prev) => ({ ...prev, username: e.target.value }))
            }
            required
            type="text"
            className="input"
            id="username"
          />
          <div className="cut" />
          <label className="iLabel" htmlFor="username">
            UserName
          </label>
        </div>
        <div className="input-container ic2">
          <input
            onChange={(e) =>
              setUser((prev) => ({ ...prev, email: e.target.value }))
            }
            required
            type="email"
            className="input"
            id="email"
          />
          <div className="cut cut-short" />
          <label className="iLabel" htmlFor="email">
            Email
          </label>
        </div>
        <div className="input-container ic2">
          <input
            onChange={(e) =>
              setUser((prev) => ({ ...prev, password: e.target.value }))
            }
            required
            type="password"
            className="input"
            id="password"
          />
          <div className="cut" />
          <label className="iLabel" htmlFor="password">
            Password
          </label>
        </div>

        <button className="submit">submit</button>
        <p className="text-center text-xs text-gray-400 mt-4">
          Already have an account?{" "}
          <Link to="/login" className="text-gray-100 hover:underline">
            Login
          </Link>
        </p>
      </form>
    </>
  );
};

export default Register;
