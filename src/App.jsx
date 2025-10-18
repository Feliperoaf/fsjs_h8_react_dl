import "./App.css";
import { BrowserRouter } from "react-router-dom";
import Footer from "./componentes/Footer";
import Navbar from "./componentes/Navbar";
import PizzaApiProvider from "./store/ApiContext";
import CartProvider from "./store/CartContext";
import UserTokenProvider from "./store/UserContext";
import AppRoutes from "./Routes/AppRoutes";
import FormDataprovider from "./store/FormDataContext";

function App() {
  return (
    <div className="bg-gray-100">
      <BrowserRouter>
        <FormDataprovider>
          <UserTokenProvider>
            <PizzaApiProvider>
              <CartProvider>
                <Navbar />
                <AppRoutes />
                <Footer />
              </CartProvider>
            </PizzaApiProvider>
          </UserTokenProvider>
        </FormDataprovider>
      </BrowserRouter>
    </div>
  );
}

export default App;
