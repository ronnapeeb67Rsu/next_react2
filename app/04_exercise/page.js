"use client";
import React, { useState, useEffect } from 'react';
export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const API_URL = "https://api.jsonbin.io/v3/b/698979f843b1c97be970ee08"; 

  useEffect(() => {
    fetch(API_URL, {
      headers: {
    'X-Master-Key': '$2a$10$TEVKMIHcy5cFPS/YYESrKeSmqnrtwH0pE46F8Fz/2bNY7MIO1nEh.', 
    'Content-Type': 'application/json'
      }
    })
      .then(res => res.json())
      .then(data => {
        const result = data.record || data;
        if (Array.isArray(result)) {
          setItems(result);
        } else {
          console.error("Data is not an array:", result);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Fetch error:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</div>;

  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif', backgroundColor: '#f9f9f9', minHeight: '100vh' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '30px', color: '#333' }}>My Gadget Store</h1>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
        gap: '25px',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {Array.isArray(items) && items.map((item) => (
          <div key={item.id} style={{ 
            backgroundColor: 'white', 
            borderRadius: '15px', 
            padding: '15px', 
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
            transition: 'transform 0.2s'
          }}>
            <img 
              src={item.image} 
              alt={item.name} 
              style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '10px' }} 
            />
            <div style={{ marginTop: '15px' }}>
              <h3 style={{ margin: '0 0 10px 0', fontSize: '1.2rem' }}>{item.name}</h3>
              <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '10px' }}>{item.category}</p>
              <p style={{ color: '#2ecc71', fontWeight: 'bold', fontSize: '1.3rem', margin: 0 }}>
                ฿{item.price?.toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}