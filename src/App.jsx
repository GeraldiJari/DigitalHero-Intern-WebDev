import { useEffect, useState } from "react";
import NewsCard from "./components/NewsCard";
import NewsModal from "./components/NewsModal";

export default function App() {
  const [news, setNews] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedArticle, setSelectedArticle] = useState(null);

  // Pagination
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(false);

  // Tambahan filter AI
  const [filterAI, setFilterAI] = useState(false);

  useEffect(() => {
    async function fetchNews() {
      setLoading(true); // ⬅️ mulai loading
      try {
        //NewsAPI
        const res1 = await fetch(
          `https://newsapi.org/v2/everything?q=AI&sortBy=publishedAt&page=${page}&pageSize=${pageSize}&apiKey=239552b53ada4860881bb4a5bced1679`
        );
        const data1 = await res1.json();

        //NewsData API
        const res2 = await fetch(
          `https://newsdata.io/api/1/sources?country=ID&apikey=pub_7822ac17897d447f9b3285e87287dd79`
        );
        const data2 = await res2.json();

        //Merge API
        const articles1 = (data1.articles || []).map((a) => ({
          title: a.title,
          url: a.url,
          publishedAt: a.publishedAt,
          author: a.author,
          description: a.description,
          image: a.urlToImage,
        }));

        const articles2 = (data2.results || []).map((a) => ({
          title: a.title,
          url: a.link,
          publishedAt: a.pubDate,
          author: a.creator ? a.creator.join(", ") : "Unknown",
          description: a.description,
          image: a.image_url,
        }));

        const merged = [...articles1, ...articles2];

        setNews(merged);
        setTotalResults(merged.length);
      } catch (err) {
        console.error("Error fetching news:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchNews();
  }, [page, pageSize]);

  const filtered = news.filter((n) => {
    const title = n.title?.toLowerCase() || "";
    const description = n.description?.toLowerCase() || "";

    const matchesSearch = title.includes(search.toLowerCase());
    const matchesAI =
      !filterAI ||
      title.includes("ai") ||
      title.includes("artificial intelligence") ||
      description.includes("ai") ||
      description.includes("artificial intelligence");

    return matchesSearch && matchesAI;
  });

  const startIndex = (page - 1) * pageSize;
  const paginated = filtered.slice(startIndex, startIndex + pageSize);
  const totalPages = Math.ceil(filtered.length / pageSize);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Sticky Header */}
      <header className="sticky top-0 bg-white z-50 shadow-md p-4">
        <h1 className="text-3xl font-bold text-center">AI News Portal</h1>
        <p className="text-center text-gray-600">
          Latest headlines about Artificial Intelligence
        </p>

        <div className="flex justify-center mt-4 gap-2 flex-wrap">
          {/* Search Bar */}
          <input
            type="text"
            placeholder="Search news..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="p-2 w-full max-w-md border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Dropdown pilih item per halaman */}
          <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setPage(1);
            }}
            className="p-2 border rounded-xl shadow-sm"
          >
            <option value={5}>5 / page</option>
            <option value={10}>10 / page</option>
            <option value={20}>20 / page</option>
          </select>

          {/* Tombol filter AI */}
          <button
            onClick={() => setFilterAI((prev) => !prev)}
            className={`px-4 py-2 rounded-xl shadow-sm ${
              filterAI ? "bg-blue-500 text-white" : "bg-gray-600 text-white"
            }`}
          >
            {filterAI ? "Show All" : "Show Related"}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6">
        <h2 className="text-2xl font-semibold mb-4">Latest News</h2>

        {loading ? (
          // Spinner
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-gray-900"></div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {paginated.length > 0 ? (
                paginated.map((n, i) => (
                  <NewsCard
                    key={i}
                    title={n.title}
                    url={n.url}
                    publishedAt={n.publishedAt}
                    author={n.author}
                    image={n.image}
                    onReadMore={() => setSelectedArticle(n)}
                    description={n.description}
                  />
                ))
              ) : (
                <p className="text-center text-gray-500 col-span-full">
                  No news found.
                </p>
              )}
            </div>

            {/* Pagination */}
            <div className="flex justify-center items-center gap-4 mt-6">
              <button
                onClick={() => setPage((p) => Math.max(p - 1, 1))}
                disabled={page === 1}
                className="px-4 py-2 bg-gray-200 rounded-lg disabled:opacity-50"
              >
                Prev
              </button>

              <span className="px-2">
                Page {page} of {totalPages || 1}
              </span>

              <button
                onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                disabled={page === totalPages}
                className="px-4 py-2 bg-gray-200 rounded-lg disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </>
        )}
      </main>

      {/* Modal */}
      {selectedArticle && (
        <NewsModal
          article={selectedArticle}
          onClose={() => setSelectedArticle(null)}
        />
      )}
    </div>
  );
}
