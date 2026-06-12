import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Add() {
  const navigate = useNavigate();

  const [input, setInput] = useState({
    sname: "",
    sage: "",
    splace: "",
  });

  const inputHandler = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = () => {
    axios
      .post("http://localhost:3003", input)
      .then(() => {
        alert("Student Added");
        navigate("/");
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white shadow-lg rounded-lg p-6">
      <h2 className="text-2xl font-bold mb-6 text-center">
        Add Student
      </h2>

      <input
        type="text"
        name="sname"
        placeholder="Student Name"
        value={input.sname}
        onChange={inputHandler}
        className="w-full border p-3 rounded mb-3"
      />

      <input
        type="number"
        name="sage"
        placeholder="Student Age"
        value={input.sage}
        onChange={inputHandler}
        className="w-full border p-3 rounded mb-3"
      />

      <input
        type="text"
        name="splace"
        placeholder="Student Place"
        value={input.splace}
        onChange={inputHandler}
        className="w-full border p-3 rounded mb-3"
      />

      <button
        onClick={submitHandler}
        className="w-full bg-blue-600 text-white py-3 rounded"
      >
        Add Student
      </button>
    </div>
  );
}

export default Add;