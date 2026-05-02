import React, { useState } from 'react';
import "./App.css";

// Ma'lumotlarni o'zgaruvchidan tashqariga chiqardik (kod toza turishi uchun)
const initialMovies = [
  { id: 1, name: "Inception", category: "Ilmiy-fantastika", price: 200000, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGJY82_orZH-Uhffb4PttFzSq1em-X9ZAE2g&s" },
  { id: 2, name: "The Shawshank Redemption", category: "Ilmiy-fantastika", price: 210000, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGJY82_orZH-Uhffb4PttFzSq1em-X9ZAE2g&s" },
  { id: 3, name: "Interstellar", category: "Ilmiy-fantastika", price: 180000, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGJY82_orZH-Uhffb4PttFzSq1em-X9ZAE2g&s" },
  { id: 4, name: "The Dark Knight", category: "Ilmiy-fantastika", price: 450000, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGJY82_orZH-Uhffb4PttFzSq1em-X9ZAE2g&s" },
  { id: 5, name: "Parasite", category: "Drama", price: 300000, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGJY82_orZH-Uhffb4PttFzSq1em-X9ZAE2g&s" },
  { id: 6, name: "The Matrix", category: "Drama", price: 120000, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGJY82_orZH-Uhffb4PttFzSq1em-X9ZAE2g&s" },
  { id: 7, name: "Gladiator", category: "Drama", price: 100000, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGJY82_orZH-Uhffb4PttFzSq1em-X9ZAE2g&s" },
  { id: 8, name: "Spirited Away", category: "Drama", price: 160000, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGJY82_orZH-Uhffb4PttFzSq1em-X9ZAE2g&s" },
  { id: 9, name: "The Green Mile", category: "Drama", price: 170000, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGJY82_orZH-Uhffb4PttFzSq1em-X9ZAE2g&s" },
];

const App = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredMovies = selectedCategory === "All" 
    ? initialMovies 
    : initialMovies.filter(m => m.category === selectedCategory);

  return (
    <div className='App'>
      <div className="buttons">
        <button onClick={() => setSelectedCategory("All")}>Hammasi</button>
        <button onClick={() => setSelectedCategory("Ilmiy-fantastika")}>Ilmiy-fantastika</button>
        <button onClick={() => setSelectedCategory("Drama")}>Drama</button>
      </div>

      <div className="container">
        {filteredMovies.map((item) => (
          <div className="card" key={item.id}>
            <img src={item.img} alt={item.name} />
            <h1 className='name'>{item.name}</h1>
            <p className="category">{item.category}</p>
            <h2 className="price">{item.price} so'm</h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;