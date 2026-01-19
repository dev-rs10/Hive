import { useState } from "react";
import { API_BASE } from "../api/client";

const defaultSignup = {
  role: "student",
  name: "",
  year: "1st Year",
  email: "",
  password: "",
  confirm: "",
  branch: "",
  club: "",
};

const years = ["1st Year", "2nd Year", "3rd Year", "4th Year", "Other"];

export default function AuthOverlay({ setUser, onClose }) {
  const [view, setView] = useState("login");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [signupData, setSignupData] = useState(defaultSignup);
  const [signupError, setSignupError] = useState("");
  const [loading, setLoading] = useState(false);

  const isCollegeEmail = (email) =>
    email.toLowerCase().endsWith("@bmsce.ac.in");

  async function handleLogin(e) {
    e.preventDefault();
    setLoginError("");
    setLoading(true);

    if (!isCollegeEmail(loginEmail)) {
      setLoginError("Use your college email (@bmsce.ac.in).");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = await res.json();

      if (res.ok) {
        // Save user to Local Storage
        localStorage.setItem("user", JSON.stringify(data.user));
        setUser(data.user);
        onClose();
      } else {
        setLoginError(data.message || "Login failed");
      }
    } catch (err) {
      setLoginError("Network error. Try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleSignup(e) {
    e.preventDefault();
    setSignupError("");
    setLoading(true);

    if (!signupData.name || !signupData.email || !signupData.password) {
      setSignupError("Please fill all required fields.");
      setLoading(false);
      return;
    }

    if (!isCollegeEmail(signupData.email)) {
      setSignupError("Use your college email (@bmsce.ac.in).");
      setLoading(false);
      return;
    }

    if (signupData.password !== signupData.confirm) {
      setSignupError("Passwords do not match.");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(signupData),
      });
      const data = await res.json();

      if (res.ok) {
        // Save user to Local Storage
        localStorage.setItem("user", JSON.stringify(data.user));
        setUser(data.user);
        onClose();
      } else {
        setSignupError(data.message || "Signup failed");
      }
    } catch (err) {
      setSignupError("Network error. Try again.");
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  const handleSignupChange = (e) => {
    setSignupData({ ...signupData, [e.target.name]: e.target.value });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4">
      <div className="bg-[#393E46] p-8 rounded-2xl w-full max-w-md relative text-[#EEEEEE] shadow-2xl border border-[#00ADB5]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl font-bold"
        >
          ✕
        </button>

        {view === "login" ? (
          <>
            <h2 className="text-3xl font-black text-center mb-6 text-[#00ADB5]">
              Welcome Back
            </h2>
            <form onSubmit={handleLogin}>
              <input
                type="email"
                placeholder="College Email (@bmsce.ac.in)"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="block w-full p-3 mb-3 rounded-xl bg-[#222831] text-[#EEEEEE] border border-[#00ADB5] focus:outline-none focus:ring-2 focus:ring-[#00ADB5]"
              />
              <input
                type="password"
                placeholder="Password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="block w-full p-3 mb-3 rounded-xl bg-[#222831] text-[#EEEEEE] border border-[#00ADB5] focus:outline-none focus:ring-2 focus:ring-[#00ADB5]"
              />
              <button
                type="submit"
                disabled={loading}
                className="bg-[#00ADB5] hover:bg-[#EEEEEE] hover:text-[#222831] transition font-bold py-2 w-full rounded-xl mt-2 mb-2 disabled:opacity-50"
              >
                {loading ? "Signing In..." : "Sign In"}
              </button>
              {loginError && (
                <div className="text-red-400 text-center text-sm mb-2 font-semibold">
                  {loginError}
                </div>
              )}
            </form>
            <p className="text-center text-sm mt-4">
              New here?{" "}
              <span
                className="underline text-[#00ADB5] cursor-pointer font-bold"
                onClick={() => {
                  setLoginError("");
                  setView("signup");
                }}
              >
                Create Account
              </span>
            </p>
          </>
        ) : (
          <>
            <h2 className="text-3xl font-black text-center mb-6 text-[#00ADB5]">
              Join Hive
            </h2>
            <form
              onSubmit={handleSignup}
              className="max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar"
            >
              <div className="mb-4 flex justify-center gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="role"
                    value="student"
                    checked={signupData.role === "student"}
                    onChange={handleSignupChange}
                    className="accent-[#00ADB5]"
                  />
                  Student
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="role"
                    value="coordinator"
                    checked={signupData.role === "coordinator"}
                    onChange={handleSignupChange}
                    className="accent-[#00ADB5]"
                  />
                  Coordinator
                </label>
              </div>

              <input
                type="text"
                name="name"
                placeholder="Full Name"
                required
                value={signupData.name}
                onChange={handleSignupChange}
                className="block w-full p-3 mb-3 rounded-xl bg-[#222831] text-[#EEEEEE] border border-[#00ADB5] focus:outline-none focus:ring-2 focus:ring-[#00ADB5]"
              />

              {signupData.role === "student" && (
                <select
                  name="year"
                  value={signupData.year}
                  onChange={handleSignupChange}
                  className="block w-full p-3 mb-3 rounded-xl bg-[#222831] text-[#EEEEEE] border border-[#00ADB5] focus:outline-none focus:ring-2 focus:ring-[#00ADB5]"
                >
                  {years.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              )}

              {signupData.role === "coordinator" && (
                <input
                  type="text"
                  name="club"
                  placeholder="Club Name"
                  required
                  value={signupData.club}
                  onChange={handleSignupChange}
                  className="block w-full p-3 mb-3 rounded-xl bg-[#222831] text-[#EEEEEE] border border-[#00ADB5] focus:outline-none focus:ring-2 focus:ring-[#00ADB5]"
                />
              )}

              <input
                type="email"
                name="email"
                placeholder="College Email (@bmsce.ac.in)"
                required
                value={signupData.email}
                onChange={handleSignupChange}
                className="block w-full p-3 mb-3 rounded-xl bg-[#222831] text-[#EEEEEE] border border-[#00ADB5] focus:outline-none focus:ring-2 focus:ring-[#00ADB5]"
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                required
                minLength={6}
                value={signupData.password}
                onChange={handleSignupChange}
                className="block w-full p-3 mb-3 rounded-xl bg-[#222831] text-[#EEEEEE] border border-[#00ADB5] focus:outline-none focus:ring-2 focus:ring-[#00ADB5]"
              />
              <input
                type="password"
                name="confirm"
                placeholder="Confirm Password"
                required
                minLength={6}
                value={signupData.confirm}
                onChange={handleSignupChange}
                className="block w-full p-3 mb-3 rounded-xl bg-[#222831] text-[#EEEEEE] border border-[#00ADB5] focus:outline-none focus:ring-2 focus:ring-[#00ADB5]"
              />
              <button
                type="submit"
                disabled={loading}
                className="bg-[#00ADB5] hover:bg-[#EEEEEE] hover:text-[#222831] transition font-bold py-2 w-full rounded-xl mt-2 mb-2 disabled:opacity-50"
              >
                {loading ? "Creating..." : "Sign Up"}
              </button>
              {signupError && (
                <div className="text-red-500 text-center text-sm mb-2">
                  {signupError}
                </div>
              )}
            </form>
            <p className="text-center text-sm mt-2">
              Already have an account?{" "}
              <span
                className="underline text-[#00ADB5] cursor-pointer"
                onClick={() => {
                  setSignupError("");
                  setView("login");
                }}
              >
                Sign In
              </span>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
