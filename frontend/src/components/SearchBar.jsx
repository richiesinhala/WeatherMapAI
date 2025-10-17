import React, { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [city, setCity] = useState("");

  const handleSearch = () => {
    if (city.trim() !== "") {
      onSearch(city);
      setCity("");
    }
  };

  return (
    <div className="flex gap-2 mb-6">
      <input
        type="text"
        placeholder="Enter city name 🌆"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="p-3 rounded-md border border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
      />
      <button
        onClick={handleSearch}
        className="bg-purple-500 text-white px-4 py-3 rounded-md hover:bg-purple-600 transition"
      >
        Search 🔍
      </button>
    </div>
  );
};

export default SearchBar;

