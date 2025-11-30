import React, { useState } from "react";
import API_BASE from "../api";

export default function Signup(){
  const [fullUserName, setFullUserName] = useState("");
  const [userEmailID, setUserEmailID] = useState("");
  const [userSecretKey, setUserSecretKey] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [message, setMessage] = useState("");

  const handleSignup = async (e)=>{
    e.preventDefault();
    try{
      const res = await fetch(`${API_BASE}/auth/signup`, {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify({ fullUserName, userEmailID, userSecretKey, contactNumber }),
      });
      const data = await res.json();
      if(res.ok){ localStorage.setItem("token", data.token); window.location.href="/"; }
      else setMessage(data.message || "Signup failed");
    }catch(err){ console.error(err); setMessage("Network error"); }
  };

  return (
    <div style={{display:"flex", justifyContent:"center", marginTop:8}}>
      <form className="form" onSubmit={handleSignup}>
        <div className="field">
          <input className="input" placeholder="Full name" value={fullUserName} onChange={e=>setFullUserName(e.target.value)} />
        </div>
        <div className="field">
          <input className="input" type="email" placeholder="Email" value={userEmailID} onChange={e=>setUserEmailID(e.target.value)} />
        </div>
        <div className="field">
          <input className="input" type="password" placeholder="Password" value={userSecretKey} onChange={e=>setUserSecretKey(e.target.value)} />
        </div>
        <div className="field">
          <input className="input" placeholder="Phone" value={contactNumber} onChange={e=>setContactNumber(e.target.value)} />
        </div>
        <button className="button" type="submit">Signup</button>
        {message && <p className="hint">{message}</p>}
      </form>
    </div>
  );
}
