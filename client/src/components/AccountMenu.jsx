import { useNavigate } from "react-router-dom";

export default function AccountMenu({ user, setUser }) {
  const navigate = useNavigate();

  if (!user) return null;

  const handleLogout = () => {
    // Clear storage on logout
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  const handleDeleteAccount = () => {
    if (window.confirm("Are you sure you want to delete your account?")) {
      // Clear storage on delete
      localStorage.removeItem("user");
      setUser(null);
      navigate("/");
    }
  };

  return (
    <div className="bg-[#393E46] rounded shadow-lg p-3 w-56 text-left border border-[#00ADB5]">
      <div className="font-bold text-xl mb-1">{user.name}</div>
      <div className="text-xs mb-3 text-gray-400">{user.email}</div>
      <hr className="border-[#00ADB5] mb-3" />

      {/* Student options */}
      {user.role === "student" && (
        <>
          <div
            className="mb-2 hover:bg-[#222831] p-2 rounded cursor-pointer text-sm transition"
            onClick={() => navigate("/registered-events")}
          >
            Registered Events
          </div>
          <div
            className="mb-2 hover:bg-[#222831] p-2 rounded cursor-pointer text-sm transition"
            onClick={() => navigate("/notifications")}
          >
            Notifications
          </div>
          <div
            className="hover:bg-[#222831] p-2 rounded cursor-pointer text-sm text-red-400 font-semibold transition mb-2"
            onClick={handleLogout}
          >
            Log out
          </div>
          <div
            className="hover:bg-red-700 text-red-400 p-2 rounded cursor-pointer text-xs transition"
            onClick={handleDeleteAccount}
          >
            Delete account
          </div>
        </>
      )}

      {/* Coordinator options */}
      {user.role === "coordinator" && (
        <>
          <div
            className="mb-2 hover:bg-[#222831] p-2 rounded cursor-pointer text-sm transition"
            onClick={() => navigate("/create-event")}
          >
            Create Event
          </div>
          <div
            className="mb-2 hover:bg-[#222831] p-2 rounded cursor-pointer text-sm transition"
            onClick={() => navigate("/my-events")}
          >
            View Your Events
          </div>
          <div
            className="hover:bg-[#222831] p-2 rounded cursor-pointer text-sm text-red-400 font-semibold transition mb-2"
            onClick={handleLogout}
          >
            Log out
          </div>
          <div
            className="hover:bg-red-700 text-red-400 p-2 rounded cursor-pointer text-xs transition"
            onClick={handleDeleteAccount}
          >
            Delete account
          </div>
        </>
      )}
    </div>
  );
}
