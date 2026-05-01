import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-64 h-screen bg-blue-600 text-white p-5">

      <h1 className="text-2xl font-bold mb-10">
        Student dashboard
      </h1>

      <ul className="space-y-4">

        <li>
          <Link
            to="/"
            className="block p-2 rounded hover:bg-blue-500"
          >
            Dashboard
          </Link>
        </li>

        <li>
          <Link
            to="/profile"
            className="block p-2 rounded hover:bg-blue-500"
          >
            Profile
          </Link>
        </li>

      </ul>

    </div>
  );
}

export default Sidebar;