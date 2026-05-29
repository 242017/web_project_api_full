import { useNavigate } from "react-router-dom";
import { removeToken } from "../utils/token";

function NavBar({ setIsLoggedIn }) {
  const navigate = useNavigate();

  function signOut() {
    removeToken();
    setIsLoggedIn(false);
    navigate("/signin");
  }

  return (
    <button onClick={signOut}>Logout</button>
  );
}

export default NavBar;