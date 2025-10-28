import React, { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import { userServices } from "../services/api";
import { toast } from "react-toastify";
import Cookies from "js-cookie";

const Login = () => {
  const [user, setUser] = useState({
    username: "",
    password: "",
  });
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await userServices.login(user);
      console.log(res);
      if (res.success == true) {
        toast.success(res.message);
        Cookies.set("token", res.data.accessToken);
      }
      setTimeout(() => {
        navigate('/')
      }, 2000);
    } catch (error) {
      console.log(error);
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
    <div>
      {" "}
      <div className="w-[320px] rounded-xl bg-gray-900 p-8 text-gray-100">
        <p className="text-center text-2xl font-bold">Login</p>

        <form onSubmit={handleLogin} className="mt-6">
          {/* Username */}
          <div className="mt-1 text-sm">
            <label htmlFor="username" className="block text-gray-400 mb-1.5">
              Username
            </label>
            <input
              onChange={(e) =>
                setUser((prev) => ({ ...prev, username: e.target.value }))
              }
              required
              type="text"
              id="username"
              name="username"
              placeholder="Enter your username"
              className="w-full rounded-md border border-gray-700 bg-gray-900 p-3 text-gray-100 focus:border-purple-400 outline-none"
            />
          </div>

          <div className="mt-4 text-sm">
            <label htmlFor="password" className="block text-gray-400 mb-1.5">
              Password
            </label>
            <input
              onChange={(e) =>
                setUser((prev) => ({ ...prev, password: e.target.value }))
              }
              required
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              className="w-full rounded-md border border-gray-700 bg-gray-900 p-3 text-gray-100 focus:border-purple-400 outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-purple-400 text-gray-900 font-semibold py-3 rounded-md hover:bg-purple-500 transition mt-2"
          >
            Sign in
          </button>
        </form>

        <p className="text-center text-xs text-gray-400 mt-4">
          Don’t have an account?{" "}
          <Link to="/register" className="text-gray-100 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
