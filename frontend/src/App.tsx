import AppRouter from "./Router";
import { CartProvider } from "./context/CartContext";
import { CheckoutProvider } from "./context/CheckoutContext";

export default function App() {
  return (
    <CartProvider>
      <CheckoutProvider>
        <AppRouter />
      </CheckoutProvider>
    </CartProvider>
  );
}