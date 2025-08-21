const colors = [
  "bg-red-100",
  "bg-blue-100",
  "bg-green-100",
  "bg-yellow-100",
  "bg-purple-100",
  "bg-pink-100",
  "bg-indigo-100",
  "bg-teal-100",
];

export default function NewsCard({
  title,
  url,
  publishedAt,
  author,
  image,
  onReadMore,
  description,
}) {
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  const formattedDate = publishedAt
    ? new Date(publishedAt).toLocaleString("en-US", {
        dateStyle: "medium",
        timeStyle: "short",
      })
    : "Unknown date";

  return (
    <div
      className={`p-4 ${randomColor} shadow-md rounded-2xl border border-gray-200 hover:shadow-lg transition flex flex-col`}
    >
      {image ? (
        <img
          src={image}
          alt={title}
          className="w-full h-48 object-cover rounded-xl mb-3"
          onError={(e) => (e.target.style.display = "none")}
        />
      ) : (
        <p className="text-gray-700 text-sm mb-3 line-clamp-3">
          {description || "No description available."}
        </p>
      )}

      <h3 className="font-semibold text-black text-lg mb-2">
        <a href={url} target="_blank" rel="noopener noreferrer">
          {title}
        </a>
      </h3>

      <p className="text-sm text-gray-500 mb-2">
        {author ? `By ${author}` : "Unknown Author"} • {formattedDate}
      </p>

      <button
        onClick={onReadMore}
        className="mt-auto text-blue-600 hover:underline text-left"
      >
        Read more →
      </button>
    </div>
  );
}
