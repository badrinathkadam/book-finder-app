import React, { useState } from "react";

export default function SearchBar({ onSearch, placeholder = "Search..." }) {
  const [value, setValue] = useState("");

  const submit = (e) => {
    e.preventDefault();
    onSearch(value);
  };

  return (
    <form onSubmit={submit} className="flex gap-2">
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="flex-1 p-3 rounded-md border border-slate-200 focus:ring-2 focus:ring-sky-300"
        aria-label="search"
      />
      <button
        type="submit"
        className="bg-sky-600 text-white px-4 rounded-md hover:bg-sky-700"
      >
        Search
      </button>
    </form>
  );
}
