import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 shadow-md">
      <div className="container mx-auto flex gap-6">
        
        <Link to="/" className="hover:text-gray-200">
          View Students
        </Link>

        <Link to="/add" className="hover:text-gray-200">
          Add Student
        </Link>
      
      </div>
    </nav>
  );
}

export default Navbar;