import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:4000/signup", form);

      alert(res.data.message);

      // 🔥 redirect to login page
      navigate("/login");

    } catch (err) {
      console.log(err);
      alert("Signup error");
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* LEFT SIDE */}
      <div className="w-full lg:w-1/2 bg-[#0B1120] text-white flex items-center justify-center px-6">
        <div className="w-full max-w-md">

          <h2 className="text-3xl font-bold mb-6">Create your account</h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            
            <input
              type="text"
              name="name"
              placeholder="Name"
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-md bg-[#111827] border border-gray-700"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-md bg-[#111827] border border-gray-700"
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-md bg-[#111827] border border-gray-700"
              required
            />

            <button
              type="submit"
              className="w-full py-3 rounded-md bg-indigo-600 hover:bg-indigo-700"
            >
              Create account
            </button>
          </form>
        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div className="hidden lg:block lg:w-1/2">
        <img
          src="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
          alt="signup"
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
};

export default Signup;
