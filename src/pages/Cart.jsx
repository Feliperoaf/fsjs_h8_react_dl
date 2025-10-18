import ElementoCarro from "../componentes/ElementoCarro";
import { useContext, useEffect, useState } from "react";
import { CartContext } from "../store/CartContext";
import { UserTokenContext } from "../store/UserContext";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Cart = () => {
  const { cart, inc, dec, total, setCart } = useContext(CartContext);
  const { getProfile } = useContext(UserTokenContext);
  const [ablePay, setAblePay] = useState(false);
  const navigate = useNavigate()

  async function checkout(cart, total) {
    try {
      const token = localStorage.getItem("token")
      const payload = {items: cart,total}
      const res = awaitaxios.post ("http://localhost:3000/api/checkouts", payload, {
      headers: { Authorization: `Bearer ${token}` }
    });
    } catch(error) {
      console.error(error)
    }
  }

  useEffect(() => {
    const fetchUser = async () => {
      const profile = await getProfile();
      if (profile) {
        setAblePay(profile);
      }
    };
    fetchUser();
  }, [getProfile]);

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
            ablePay
              ? "bg-red-700 text-white cursor-pointer"
              : "bg-gray-300 text-gray-700 cursor-not-allowed "
          }`}
          disabled={!ablePay}
          onClick={() => {
            Swal.fire({
              title: "¿Confirmar pago?",
              text: "Una vez procesado no podrás deshacer la acción.",
              icon: "warning",
              showCancelButton: true,
              confirmButtonColor: "#3085d6",
              cancelButtonColor: "#d33",
              confirmButtonText: "Sí, pagar",
            }).then((result) => {
              if (result.isConfirmed) {
                Swal.fire("¡Éxito!", "Tu pago fue procesado.", "success")
                navigate("/", { replace: true });
                setCart([]);
                checkout()
              }
            });
          } }
        >
          Pagar
        </button>
      </div>
    </div>
  );
};

export default Cart;
