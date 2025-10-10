import { formatCLP } from "../utils/formatCLP";
import { Link, NavLink } from "react-router-dom";
import { CartContext } from "../store/CartContext";
import { useContext } from "react";
import { UserTokenContext } from "../store/UserContext";

const Navbar = () => {
  const { total } = useContext(CartContext);
  const { userLog, setUserLog } = useContext(UserTokenContext);

  const navButton = "border rounded-xl m-2 px-3 py-1";
  const navButtonActive = "rounded-xl m-2 px-3 py-1 bg-white text-black";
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
        {userLog ? (
          <>
            <NavLink className={validateRoot} to="/profile">
              🔓Profile
            </NavLink>
            <button className={navButton} onClick={() => setUserLog(null)}>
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
