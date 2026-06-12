import axios from "axios";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Edit() {
  const navigate = useNavigate();
  const location = useLocation();

  const [input, setInput] = useState({
    sname: "",
    sage: "",
    splace: "",
  });

  useEffect(() => {
    if (location.state) {
      setInput({
        sname: location.state.sname,
        sage: location.state.sage,
        splace: location.state.splace,
      });
    }
  }, []);

  const inputHandler = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value,
    });
  };

  const updateHandler = () => {
    axios
      .put(
        `http://localhost:3003/${location.state._id}`,
        input
      )
      .then(() => {
        alert("Student Updated");
        navigate("/");
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white shadow-lg rounded-lg p-6">
      <h2 className="text-2xl font-bold mb-6 text-center">
        Edit Student
      </h2>

      <input
        type="text"
        name="sname"
        value={input.sname}
        onChange={inputHandler}
        className="w-full border p-3 rounded mb-3"
      />

      <input
        type="number"
        name="sage"
        value={input.sage}
        onChange={inputHandler}
        className="w-full border p-3 rounded mb-3"
      />

      <input
        type="text"
        name="splace"
        value={input.splace}
        onChange={inputHandler}
        className="w-full border p-3 rounded mb-3"
      />

      <button
        onClick={updateHandler}
        className="w-full bg-green-600 text-white py-3 rounded"
      >
        Update Student
      </button>
    </div>
  );
}

export default Edit;