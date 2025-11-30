import React, { useState } from "react";
import API_BASE from "../api";

export default function Login(){
  const [userEmailID, setUserEmailID] = useState("");
  const [userSecretKey, setUserSecretKey] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e)=>{
    e.preventDefault();
    try{
      const res = await fetch(`${API_BASE}/auth/login`, {
        method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({ userEmailID, userSecretKey })
      });
      const data = await res.json();
      if(res.ok){ localStorage.setItem("token", data.token); window.location.href="/"; }
      else setMessage(data.message || "Login failed");
    }catch(err){ console.error(err); setMessage("Network error"); }
  };

  return (
    <div style={{display:"flex", justifyContent:"center", marginTop:8}}>
      <form className="form" onSubmit={handleLogin}>
        <div className="field"><input className="input" type="email" placeholder="Email" value={userEmailID} onChange={e=>setUserEmailID(e.target.value)} /></div>
        <div className="field"><input className="input" type="password" placeholder="Password" value={userSecretKey} onChange={e=>setUserSecretKey(e.target.value)} /></div>
        <button className="button" type="submit">Login</button>
        {message && <p className="hint">{message}</p>}
      </form>
    </div>
  );
}
