export default function NewsModal({ article, onClose }) {
  if (!article) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-lg w-11/12 md:w-2/3 lg:w-1/2 max-h-[90vh] overflow-y-auto">
        {/* Gambar */}
        {article.urlToImage && (
          <img
            src={article.urlToImage}
            alt={article.title}
            className="w-full h-64 object-cover rounded-t-2xl"
          />
        )}

        <div className="p-6">
          {/* Judul */}
          <h2 className="text-2xl font-bold mb-2">{article.title}</h2>

          {/* Author + Tanggal */}
          <p className="text-sm text-gray-500 mb-4">
            {article.author ? `By ${article.author}` : "Unknown Author"} •{" "}
            {new Date(article.publishedAt).toLocaleString()}
          </p>

          {/* Deskripsi */}
          <p className="text-gray-700 mb-4">
            {article.description || "No description available."}
          </p>

          {/* Link */}
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
          >
            Go to Source →
          </a>

          {/* Tombol Close */}
          <button
            onClick={onClose}
            className="ml-4 px-4 py-2 border rounded-xl hover:bg-gray-100 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
