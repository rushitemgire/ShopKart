import React, { useEffect, useReducer, useState } from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Cart from "./pages/Cart";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./App.css";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ProductDetails from "./pages/ProductDetails";
import NotFound from "./pages/NotFound";
// import Param from "./pages/Practice/Param";

function App() {
  const [userName, setUserName] = useState("");
  const [cart, dispatch] = useReducer(cartReducer, []);

  function cartReducer(state, action) {
    switch (action.type) {
      case "ADD_ITEM": {
        const existingItem = state.find(
          (item) => item.id === action.payload.id,
        );

        if (existingItem) {
          return state.map((item) =>
            item.id === action.payload.id
              ? {
                  ...item,
                  quantity: item.quantity + 1,
                }
              : item,
          );
        }
        return [
          ...state,
          {
            ...action.payload,
            quantity: 1,
          },
        ];
      }
      case "INCREASE_QUANTITY":
        return state.map((item) =>
          item.id === action.payload
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item,
        );
      case "DECREASE_QUANTITY":
        return state
          .map((item) =>
            item.id === action.payload
              ? {
                  ...item,
                  quantity: item.quantity - 1,
                }
              : item,
          )
          .filter((item) => item.quantity > 0);
      case "REMOVE_ITEM":
        return state.filter((item) => item.id !== action.payload);
      case "CLEAR_CART":
        return [];
      case "LOAD_CART":
        return action.payload;
      default:
        return state;
    }
  }

  const [cartLoaded, setCartLoaded] = useState(false);

  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      dispatch({ type: "LOAD_CART", payload: JSON.parse(savedCart) });
    }
    setCartLoaded(true);
  }, []);

  useEffect(() => {
    if (!cartLoaded) {
      return;
    }
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart, cartLoaded]);

  return (
    <div className="App">
      <Navbar userName={userName} cart={cart} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products dispatch={dispatch} />} />
        <Route path="/login" element={<Login setUserName={setUserName} />} />
        <Route
          path="/register"
          element={<Register setUserName={setUserName} />}
        />
        <Route
          path="/cart"
          element={<Cart cart={cart} dispatch={dispatch} />}
        />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/products/:id"
          element={<ProductDetails dispatch={dispatch} />}
        />
        <Route path="*" element={<NotFound />} />

        {/* <Route path="/param/:id/:name" element={<Param />} /> */}
      </Routes>

      <Footer />
    </div>
  );
}

export default App;

// index.html -> main.jsx -> App.jsx
// BrowserRouter -> Routes -> Route
