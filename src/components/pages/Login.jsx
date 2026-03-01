import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();   // 🔥 for redirect

  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:4000/login", {
        email: form.email,
        password: form.password,
      });

      alert(res.data.message);

      // save token
      localStorage.setItem("token", res.data.token);

      // 🔥 redirect after login
      navigate("/");   // go to home page
      // OR dashboard: navigate("/dashboard")

    } catch (err) {
      console.log(err);
      alert("Invalid email or password");
    }
  };

  return (
    <div className="min-h-screen flex">
      
      {/* LEFT SIDE LOGIN */}
      <div className="w-full lg:w-1/2 bg-[#0B1120] text-white flex items-center justify-center px-6">
        <div className="w-full max-w-md">

          <h2 className="text-3xl font-bold mb-2">Sign in to your account</h2>
          <p className="text-gray-400 mb-8">
            Not a member? 
            <span 
              onClick={() => navigate("/signup")}
              className="text-indigo-400 cursor-pointer ml-1"
            >
              Create account
            </span>
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Email */}
            <div>
              <label className="text-sm">Email address</label>
              <input
                type="email"
                name="email"
                onChange={handleChange}
                className="w-full mt-2 px-4 py-3 rounded-md bg-[#111827] border border-gray-700 focus:outline-none"
                placeholder="Enter email"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="text-sm">Password</label>
              <input
                type="password"
                name="password"
                onChange={handleChange}
                className="w-full mt-2 px-4 py-3 rounded-md bg-[#111827] border border-gray-700 focus:outline-none"
                placeholder="Enter password"
                required
              />
            </div>

            {/* Remember + forgot */}
            <div className="flex justify-between items-center text-sm">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="remember"
                  onChange={handleChange}
                />
                Remember me
              </label>

              <span className="text-indigo-400 cursor-pointer">
                Forgot password?
              </span>
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full py-3 rounded-md bg-indigo-600 hover:bg-indigo-700 transition"
            >
              Sign in
            </button>
          </form>

          {/* Social login */}
          <div className="mt-6 text-center text-gray-400">Or continue with</div>

          <div className="flex gap-4 mt-4">
            <button className="flex-1 bg-gray-800 py-3 rounded-md">Google</button>
            <button className="flex-1 bg-gray-800 py-3 rounded-md">GitHub</button>
          </div>

        </div>
      </div>

      {/* RIGHT SIDE IMAGE */}
      <div className="hidden lg:block lg:w-1/2">
        <img
          src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
          alt="login"
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
};

export default Login;
