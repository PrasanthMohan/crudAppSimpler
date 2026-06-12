import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function View() {
  const [students, setStudents] = useState([]);
  const navigate = useNavigate();

  const fetchStudents = () => {
    axios
      .get("http://localhost:3003")
      .then((res) => {
        setStudents(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const deleteStudent = (id: string) => {
    axios
      .delete(`http://localhost:3003/${id}`)
      .then(() => {
        alert("Student Deleted");
        fetchStudents();
      })
      .catch((err) => {
        console.log(err);
      });
  };

const editStudent = (student) => {
  navigate("/edit", {
    state: student,
  });
};

  return (
    <div className="container mx-auto mt-8 px-4">
      <h2 className="text-3xl font-bold mb-6 text-center">
        Student Management
      </h2>

      <div className="overflow-x-auto shadow-lg rounded-lg">
        <table className="w-full bg-white">
          <thead>
            <tr className="bg-blue-600 text-white">
              <th className="p-3">Name</th>
              <th className="p-3">Age</th>
              <th className="p-3">Place</th>
              <th className="p-3">Edit</th>
              <th className="p-3">Delete</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr
                key={student._id}
                className="border-b text-center hover:bg-gray-100"
              >
                <td className="p-3">{student.sname}</td>
                <td className="p-3">{student.sage}</td>
                <td className="p-3">{student.splace}</td>

                <td className="p-3">
                  <button
                    onClick={() => editStudent(student)}
                    className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
                  >
                    Edit
                  </button>
                </td>

                <td className="p-3">
                  <button
                    onClick={() => deleteStudent(student._id)}
                    className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {students.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="text-center py-6 text-gray-500"
                >
                  No Students Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
        

      </div>
    </div>
  );
}

export default View;