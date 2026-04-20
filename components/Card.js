"use client";
import React from "react";

export default function Card({ img, name, desc, likes = 0, onLike }) {
  const handleLike = () => {
    // Call the function passed from parent
    if (onLike) onLike();
  };

  return (
    <div>
      <img src={img} alt={name} />
      <h2>{name}</h2>
      <button onClick={handleLike}>Like ({likes})</button>
      <p>{desc}</p>
    </div>
  );
}

