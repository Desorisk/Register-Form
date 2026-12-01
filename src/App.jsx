import React, { useState } from "react";

function App() {
  const [isSubmit, setIsSubmit] = useState(false);
  const initialForm = {
    username: "",
    dob: "",
    password: "",
    pob: "",
  };
  const [form, setForm] = useState(initialForm);
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmit(true);
  };
  const clearForm = () => {
    setIsSubmit(false);
    setForm({
      username: "",
      dob: "",
      password: "",
      pob: "",
    });
  };

  return (
    <div className="w-full min-h-screen bg-purple-500 flex justify-center items-center">
      <div className="w-md p-4 space-y-3">
        {/* form */}
        <div className="bg-gray-100 flex justify-center items-center rounded-xl p-5 border-l-4 border-purple-700">
          <form className="space-y-4 w-full" onSubmit={handleSubmit}>
            <h1 className="text-center text-xl font-bold">Register Form</h1>
            <div>
              <label htmlFor="username" className="text-sm text-gray-600">
                Username:
              </label>
              <input
                type="text"
                placeholder="Enter Username ..."
                name="username"
                value={form.username}
                onChange={handleChange}
                className="p-1.5 p-1 border-1 border-gray-400 rounded-sm w-full focus:outline-none focus:ring-1 ring-purple-800"
              />
            </div>
            <div>
              <label htmlFor="dob" className="text-sm text-gray-600">
                Date Of Birth
              </label>
              <input
                type="date"
                placeholder="Enter Username ..."
                name="dob"
                value={form.dob}
                onChange={handleChange}
                className="p-1.5 p-1 border-1 border-gray-400 rounded-sm w-full focus:outline-none focus:ring-1 ring-purple-800"
              />
            </div>
            <div>
              <label htmlFor="password" className="text-sm text-gray-600">
                Password:
              </label>
              <input
                type="password"
                placeholder="********"
                name="password"
                value={form.password}
                onChange={handleChange}
                className="p-1.5 p-1 border-1 border-gray-400 rounded-sm w-full focus:outline-none focus:ring-1 ring-purple-800"
              />
            </div>
            <div>
              <label htmlFor="pob" className="text-sm text-gray-600">
                Place Of Birth:
              </label>
              <select
                name="pob"
                value={form.pob}
                onChange={handleChange}
                className="p-1.5 p-1 border-1 border-gray-400 rounded-sm w-full focus:outline-none focus:ring-1 ring-purple-800"
              >
                <option value="">--Choose--</option>
                <option value="Phnom Penh">Phnom Penh</option>
                <option value="Kandal">Kandal</option>
                <option value="Seimreap">Seimreap</option>
              </select>
            </div>
            {/* button */}
            <div className="flex gap-5">
              <button
                type="button"
                onClick={clearForm}
                className="w-1/2 px-6 py-2 text-white bg-red-700 rounded-xl hover:bg-red-500 transition-colors duration-300 cursor-pointer"
              >
                Clear
              </button>
              <button
                type="submit"
                className="w-1/2 px-6 py-2 text-white bg-green-700 rounded-xl hover:bg-green-500 transition-colors duration-300 cursor-pointer"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
        {/* result */}
        {isSubmit && (
          <div className="w-full bg-gray-100 space-y-3 p-5 rounded-xl shadow-lg border-l-4 border-purple-700">
            <h1 className="text-center text-xl font-bold text-purple-800 pb-2 border-b border-gray-300">Result</h1>
            <h2 className="px-3 py-2 bg-white rounded-lg text-gray-700 font-medium shadow-sm border-l-4 border-purple-500">Username: {form.username}</h2>
            <h2 className="px-3 py-2 bg-white rounded-lg text-gray-700 font-medium shadow-sm border-l-4 border-purple-500">Date Of Birth: {form.dob}</h2>
            <h2 className="px-3 py-2 bg-white rounded-lg text-gray-700 font-medium shadow-sm border-l-4 border-purple-500">Password: {form.password}</h2>
            <h2 className="px-3 py-2 bg-white rounded-lg text-gray-700 font-medium shadow-sm border-l-4 border-purple-500">Place Of Birth: {form.pob}</h2>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
