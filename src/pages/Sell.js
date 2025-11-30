import React, { useState, useEffect } from "react";
import API_BASE from "../api";

export default function Sell(){
  const [itemTitle, setItemTitle] = useState("");
  const [itemCost, setItemCost] = useState("");
  const [itemDescription, setItemDescription] = useState("");
  const [files, setFiles] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(()=>{ if(!localStorage.getItem("token")) window.location.href="/login"; },[]);

  const handleSubmit = async (e)=>{
    e.preventDefault();
    const token = localStorage.getItem("token");
    if(!token){ setMessage("Please login"); return; }

    const form = new FormData();
    form.append("itemTitle", itemTitle);
    form.append("itemCost", itemCost);
    form.append("itemDescription", itemDescription);
    if(files) for(let i=0;i<files.length;i++) form.append("itemGallery", files[i]);

    try{
      const res = await fetch(`${API_BASE}/products`, { method:"POST", body: form, headers: { Authorization: `Bearer ${token}` }});
      const data = await res.json();
      if(res.ok){ setMessage("Product uploaded"); setItemTitle(""); setItemCost(""); setItemDescription(""); setFiles(null); }
      else setMessage(data.message || "Upload failed");
    }catch(err){ console.error(err); setMessage("Network error"); }
  };

  return (
    <div style={{display:"flex", justifyContent:"center", marginTop:8}}>
      <form className="form" onSubmit={handleSubmit}>
        <div className="field"><input className="input" placeholder="Title" value={itemTitle} onChange={e=>setItemTitle(e.target.value)} /></div>
        <div className="field"><input className="input" type="number" placeholder="Price" value={itemCost} onChange={e=>setItemCost(e.target.value)} /></div>
        <div className="field"><textarea className="input" placeholder="Description" rows={3} value={itemDescription} onChange={e=>setItemDescription(e.target.value)} /></div>
        <div className="field"><input type="file" multiple onChange={e=>setFiles(e.target.files)} /></div>
        <button className="button" type="submit">Upload</button>
        {message && <p className="hint">{message}</p>}
      </form>
    </div>
  );
}
