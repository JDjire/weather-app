import React, { useState } from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
      setQuery('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto mb-8">
      <div className="relative flex items-center">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter city name..."
          className="w-full bg-white bg-opacity-20 backdrop-blur-md border border-white border-opacity-40 text-white placeholder-gray-200 rounded-full py-3 px-6 pr-12 focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent shadow-lg text-lg transition-all"
        />
        <button
          type="submit"
          className="absolute right-2 p-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full text-white transition-all transform hover:scale-105"
        >
          <Search size={20} />
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
