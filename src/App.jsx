import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import BookCard from "./components/BookCard";
import Loader from "./components/Loader";

export default function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSearch(q) {
    const trimmed = (q || "").trim();
    setQuery(trimmed);
    setError(null);
    setBooks([]);
    setCount(0);

    if (!trimmed) {
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(
        `https://openlibrary.org/search.json?title=${encodeURIComponent(trimmed)}`
      );
      if (!res.ok) throw new Error("Network error");
      const data = await res.json();
      setCount(data.numFound || 0);
      setBooks((data.docs || []).slice(0, 24));
    } catch (e) {
      setError("Failed to fetch results. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-semibold mb-4">Book Finder 📚</h1>

        <SearchBar onSearch={handleSearch} placeholder="Search for books..." />

        {loading && <Loader />}

        {error && <div className="mt-4 text-red-600">{error}</div>}

        {!loading && !error && query && (
          <div className="mt-4 text-sm text-slate-600">
            Showing {books.length} of ~{count} results for "<span className="font-medium">{query}</span>"
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
          {books.map((b) => (
            <BookCard key={b.key || b.cover_i || b.title} book={b} />
          ))}
        </div>

        {!loading && !error && query && books.length === 0 && (
          <div className="mt-6 text-center text-slate-600">No results found.</div>
        )}
      </div>
    </div>
  );
}
