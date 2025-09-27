import React, { useEffect, useState } from "react";

// Troque esta URL pela sua própria API
const API_URL = "https://adventure-time-api.vercel.app/api";

export default function Advtime() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        // Assumimos que a API retorna um array em data.results
        Promise.all(
          data.results.map((item) => {
            return fetch(item.url)
              .then((res) => res.json())
              .then((details) => {
                return {
                  name: details.name,
                  image:
                    details.sprites?.other?.["official-artwork"]?.front_default ||
                    details.sprites?.front_default ||
                    "https://via.placeholder.com/150/Text=No+Image",
                };
              });
          })
        ).then((itemsWithImages) => {
          setItems(itemsWithImages);
        }).catch((err) => console.error("Erro ao buscar dados:", err));
      });
  }, []);

  return (
    <ul
      style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}
    >
      {items.map((item, index) => (
        <li
          key={index}
          style={{
            listStyle: "none",
            padding: "10px",
            background: "#fff",
            borderRadius: "8px",
            textAlign: "center",
            width: "150px",
            boxShadow: "2px 2px 6px rgba(0,0,0,0.1)",
          }}
        >
          <img
            src={item.image}
            alt={item.name}
            style={{ width: "120px", height: "120px", objectFit: "contain" }}
          />
          <p
            style={{ marginTop: "10px", textTransform: "capitalize" }}
          >
            {item.name}
          </p>
        </li>
      ))}
    </ul>
  );
}