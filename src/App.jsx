import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Reviews from "./pages/Reviews";
import Contact from "./pages/Contact";
import Login from "./pages/Login";

function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="app">

      <Navbar isLoggedIn={isLoggedIn} />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />

        <Route path="/products" element={<Products />} />

        <Route path="/products/:id" element={<ProductDetails />}>

          <Route path="reviews" element={<Reviews />} />

        </Route>

        <Route
          path="/contact"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Contact />
            </ProtectedRoute>
          }
        />

      </Routes>

    </div>
  );
}

export default App;