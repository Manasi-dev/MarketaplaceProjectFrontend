import React, { useEffect, useState } from "react";
import API_BASE from "../api";

export default function Home(){
  const [items, setItems] = useState([]);

  useEffect(()=>{
    (async ()=>{
      try{
        const res = await fetch(`${API_BASE}/products`);
        const data = await res.json();
        setItems(Array.isArray(data.items) ? data.items : []);
      }catch(err){
        console.error(err);
        setItems([]);
      }
    })();
  },[]);

  return (
    <>
      <div className="grid">
        {items.length === 0 && (
          <div className="form center">
            <p className="muted">No products yet — try listing one.</p>
          </div>
        )}
        {items.map(item => (
          <div key={item.id} className="card">
            {item.itemGallery && item.itemGallery.length>0 ? (
              <img src={`${API_BASE}${item.itemGallery[0]}`} alt="" className="card-img" />
            ) : <div className="card-img" />}
            <div className="card-body">
              <h3 className="card-title">{item.itemTitle}</h3>
              <div className="card-price">₹{item.itemCost}</div>
              <div className="card-seller">Seller: {item.seller?.ownerDisplayName || "Unknown"}</div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
