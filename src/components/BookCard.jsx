import React from "react";

export default function BookCard({ book }) {
  const coverId = book.cover_i;
  const cover = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
    : `https://via.placeholder.com/180x260?text=No+Cover`;

  const authors = book.author_name ? book.author_name.join(", ") : "Unknown";

  return (
    <div className="bg-white p-3 rounded-lg shadow-sm hover:shadow-md transition">
      <img src={cover} alt={book.title} className="w-full h-56 object-cover rounded" />
      <h3 className="mt-3 font-semibold text-sm">{book.title}</h3>
      <div className="text-xs text-slate-600">{authors}</div>
      <div className="text-xs mt-2 text-slate-500">First published: {book.first_publish_year || "—"}</div>
    </div>
  );
}

