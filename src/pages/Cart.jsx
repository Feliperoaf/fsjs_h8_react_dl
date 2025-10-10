import ElementoCarro from "../componentes/ElementoCarro";
import { useContext } from "react";
import { CartContext } from "../store/CartContext";
import { UserTokenContext } from "../store/UserContext";

const Cart = () => {
  const { cart, inc, dec, total } = useContext(CartContext);
  const { userLog } = useContext(UserTokenContext);

  return (
    <div className="max-w-5/6 mx-auto m-10">
      <p className="font-bold text-2xl text-left">Detalles del Pedido:</p>
      {cart.map((item) => (
        <ElementoCarro key={item.id} item={item} onInc={inc} onDec={dec} />
      ))}

      <p className="font-bold text-2xl text-left">Total: ${total}</p>
      <div className="flex justify-end mt-10">
        <button
          className={`m-5 p-3 px-7 rounded-2xl font-bold ${
            userLog
              ? "bg-red-700 text-white"
              : "bg-gray-300 text-gray-700 cursor-not-allowed"
          }`}
          disabled={!userLog}
        >
          Pagar
        </button>
      </div>
    </div>
  );
};

export default Cart;
