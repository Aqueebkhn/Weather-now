// src/components/SearchBar.jsx
export default function SearchBar({ city, setCity, onSearch }) {
  return (
    <div className="flex gap-2 mb-4">
      <input
        type="text"
        placeholder="Enter city..."
        className="border rounded p-2 w-64"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button
        onClick={onSearch}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Get Weather
      </button>
    </div>
  );
}
