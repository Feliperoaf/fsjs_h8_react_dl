import { formatCLP } from "../utils/formatCLP";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { CartContext } from "../store/CartContext";
import { useContext } from "react";
import { UserTokenContext } from "../store/UserContext";
import { Navigate } from "react-router-dom";

const Navbar = () => {
  const { total } = useContext(CartContext);
  const { logout, loggeado } = useContext(UserTokenContext);
  const navigate = useNavigate()

  const navButton = "border rounded-xl m-2 px-3 py-1 cursor-pointer";
  const navButtonActive =
    "rounded-xl m-2 px-3 py-1 bg-white text-black cursor-pointer";
  const validateRoot = ({ isActive }) =>
    isActive ? navButtonActive : navButton;

  return (
    <div className="bg-black/88 flex items-center justify-between p-2  ">
      <div className="flex items-center text-white">
        <Link to="/" className="flex items-center mr-3 ml-4 font-bold">
          Pizzería Mamma Mia!
        </Link>
        <NavLink className={validateRoot} to="/">
          🍕Home
        </NavLink>
        {loggeado ? (
          <>
            <NavLink className={validateRoot} to="/profile">
              🔓Profile
            </NavLink>
            <button
              className={navButton}
              onClick={() => {
                logout();
                navigate("/", { replace: true });
              }}
            >
              🔒Logout
            </button>
          </>
        ) : (
          <>
            <NavLink className={validateRoot} to="/login">
              🔐Login
            </NavLink>
            <NavLink className={validateRoot} to="/register">
              🔐Register
            </NavLink>
          </>
        )}
      </div>
      <button className={`${navButton} text-cyan-500`}>
        <Link to="/cart">🛒Total: ${formatCLP(total)}</Link>
      </button>
    </div>
  );
};

export default Navbar;
