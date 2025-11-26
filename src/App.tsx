import { Route, Routes, useNavigate } from "react-router-dom";
import Home from "./pages/Home";
import Collection from "./pages/Collection";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import PlaceOrder from "./pages/PlaceOrder";
import Orders from "./pages/Orders";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import SearchBar from "./components/SearchBar";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useContext } from "react";
import { ShopContext } from "./context/ShopContext";

function ProtectedRoute({
  token,
  navigate,
  children,
}: {
  token: string;
  navigate: ReturnType<typeof useNavigate>;
  children: React.ReactNode;
}) {
  if (token || token !== "") {
    navigate("/");
    return <Home />;
  }
  return <>{children}</>;
}

function App() {
  const { token, navigate } = useContext(ShopContext);
  return (
    <>
      <Routes>
        <Route path="/" element={<Landing />} />
        {/* <ToastContainer />
        <NavBar />
        <SearchBar /> */}
        {/* <Route path="/" element={<Home />} /> */}
        <Route path="collection" element={<Collection />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/product/:productId" element={<Product />} />
        <Route path="/cart" element={<Cart />} />
        <Route
          path="/login"
          element={
            <ProtectedRoute token={token || ""} navigate={navigate}>
              <Login />
            </ProtectedRoute>
          }
        />
        <Route path="/place-order" element={<PlaceOrder />} />
        <Route path="/orders" element={<Orders />} />
        {/* <Footer /> */}
      </Routes>
    </>
  );
}

export default App;
