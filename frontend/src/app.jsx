import { useState, useEffect } from "react";
import {
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
} from "react-router-dom";

import Login from "./components/Login";
import Register from "./components/Register";
import Ducks from "./components/Ducks";
import MyProfile from "./components/MyProfile";
import ProtectedRoute from "./components/ProtectedRoute";
import NavBar from "./components/NavBar";

import * as auth from "./utils/auth";
import { setToken, getToken, removeToken } from "./utils/token";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState({ email: "" });

  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = ({ email, password }) => {
    auth.authorize(email, password)
      .then((data) => {
        if (data.token) {
          setToken(data.token);
          setIsLoggedIn(true);

          const redirectPath =
            location.state?.from?.pathname || "/";
          navigate(redirectPath);
        }
      })
      .catch(console.error);
  };

  const handleRegister = ({ email, password }) => {
    auth.register(email, password)
      .then(() => {
        navigate("/signin");
      })
      .catch(console.error);
  };

  useEffect(() => {
    const token = getToken();

    if (!token) {
      setIsLoggedIn(false);
      setUserData({ email: "" });
      return;
    }

    auth.getUserInfo(token)
      .then((data) => {
        setIsLoggedIn(true);
        setUserData(data.data);
      })
      .catch(() => {
        setIsLoggedIn(false);
        setUserData({ email: "" });
        removeToken();
      });
  }, []);

  return (
    <>
      <NavBar setIsLoggedIn={setIsLoggedIn} />

      <Routes>

        <Route
          path="/"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Ducks />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <MyProfile userData={userData} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/signin"
          element={<Login handleLogin={handleLogin} />}
        />

        <Route
          path="/signup"
          element={<Register handleRegister={handleRegister} />}
        />

        <Route
          path="*"
          element={
            isLoggedIn ? (
              <Navigate to="/" replace />
            ) : (
              <Navigate to="/signin" replace />
            )
          }
        />
      </Routes>
    </>
  );
}

export default App;