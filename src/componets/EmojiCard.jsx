// src/components/EmojiCard.jsx
import React from "react";

function EmojiCard({ meme }) {
  return (
    <div
      className="bg-white shadow-lg rounded-2xl p-4 text-center hover:scale-105 transition-transform cursor-pointer"
      onClick={() => navigator.clipboard.writeText(meme.url)}
      title="Click to copy meme URL"
    >
      <img
        src={meme.url}
        alt={meme.name}
        className="rounded-lg w-full h-40 object-cover mb-3"
      />
      <p className="font-semibold text-gray-800 truncate">{meme.name}</p>
    </div>
  );
}

export default EmojiCard;
