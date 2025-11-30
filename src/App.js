import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Sell from "./pages/Sell";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import "./styles.css";

export default function App(){
  return (
    <>
      <div className="app-wrap">
        <nav className="nav">
          <Link to="/" className="brand">
            <div className="logo">CM</div>
            <div>
              <div style={{fontWeight:700}}>Circle Mini Market</div>
              <div style={{fontSize:12, color:'rgba(255,255,255,0.85)'}}>Watches</div>
            </div>
          </Link>

          <div className="nav-links" role="navigation" aria-label="Main">
            <Link to="/">Home</Link>
            <Link to="/sell">Sell</Link>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </div>

          <div style={{marginLeft:"auto"}}>
            <button className="button" onClick={()=>window.location.href="/sell"}>Sell a watch</button>
          </div>
        </nav>

        <header className="header">
          <div>
            <h1 className="title">Buy & sell quality watches</h1>
            <p className="subtitle muted">Simple listings — trusted sellers.</p>
          </div>
          <div>
            <Link to="/sell" className="button">List your watch</Link>
          </div>
        </header>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sell" element={<Sell />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </div>
    </>
  );
}
