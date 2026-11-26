
import axios from "axios";
import { useState, useEffect, useRef } from "react";

const API_URL = "https://api4.thetvdb.com/v4";
const PAGE_SIZE = 20;

const style = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(225px, 1fr))",
  gap: "1rem",
};

export function App() {
  const [movies, setMovies] = useState([]);
  const [title, setTitle] = useState("");
  const [debounceTitle, setDebouncedTitle] = useState("");

  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState("");

  const endRef = useRef(null);
  const loadingRef = useRef(false);
  const tokenRef = useRef(null);

  // Debounce search input
  useEffect(() => {
    const timeoutid = setTimeout(() => {
      setDebouncedTitle(title.trim());
      setPage(0);
      setMovies([]);
      setHasMore(false);
      setLoadError("");
    }, 900);

    return () => clearTimeout(timeoutid);
  }, [title]);

  // Fetch movies from TheTVDB
  useEffect(() => {
    const loadMovies = async () => {
      if (!debounceTitle) {
        setMovies([]);
        setHasMore(false);
        return;
      }

      loadingRef.current = true;
      setLoading(true);
      setLoadError("");

      try {
        const apiKey = import.meta.env.VITE_TVDB_API_KEY;

        if (!apiKey) {
          throw new Error("Missing TVDB API Key");
        }

        // Login and get bearer token
        if (!tokenRef.current) {
          const loginResponse = await axios.post(
            `${API_URL}/login`,
            { apikey: apiKey },
            {
              headers: {
                "Content-Type": "application/json",
              },
            }
          );

          tokenRef.current = loginResponse.data.data.token;
        }

        // Search movies
        const res = await axios.get(`${API_URL}/search`, {
          params: {
            query: debounceTitle,
            type: "movie",
            limit: PAGE_SIZE,
            page: page,
          },
          headers: {
            Authorization: `Bearer ${tokenRef.current}`,
          },
        });

        const results = res.data.data || [];

        setMovies((current) =>
          page === 0 ? results : [...current, ...results]
        );

        // Check whether another page exists
        setHasMore(Boolean(res.data.links?.next));

      } catch (err) {
        console.error("TVDB Error:", err);

        setLoadError(
          err.response?.data?.message ||
          err.message ||
          "Unable to load movies"
        );

        // If token expired or authentication failed, clear it
        if (err.response?.status === 401) {
          tokenRef.current = null;
        }
      } finally {
        loadingRef.current = false;
        setLoading(false);
      }
    };

    loadMovies();
  }, [page, debounceTitle]);

  // IntersectionObserver for infinite scrolling
  useEffect(() => {
    if (!hasMore || loadError || !debounceTitle) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (entry.isIntersecting && !loadingRef.current) {
          setPage((current) => current + 1);
        }
      },
      {
        threshold: 0.5,
      }
    );

    if (endRef.current) {
      observer.observe(endRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [hasMore, loadError, debounceTitle, movies.length]);

  return (
    <div className="hf bg71">
      {/* Header */}
      <div className="bh5 p2 fxc jsb bg50">
        <h3>Movies App</h3>

        <input
          type="text"
          name="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Search movies..."
          className="w15"
        />

        <button>LogOut</button>
      </div>

      {/* Movie cards */}
      <main className="p2 mt2" style={style}>
        {movies.map((data) => (
          <div key={data.id}>
            {data.image_url && (
              <img
                src={data.image_url}
                alt={data.name}
                width="100%"
              />
            )}

            <h3>{data.name}</h3>

            <p>Year: {data.year || "Unknown"}</p>
          </div>
        ))}
      </main>

      {/* Observer watches this element */}
      <div
        ref={endRef}
        aria-hidden="true"
        style={{ height: "20px" }}
      />

      {/* Loading message */}
      {loading && (
        <p className="p2">Loading movies...</p>
      )}

      {/* Error message */}
      {loadError && (
        <p className="p2">Error: {loadError}</p>
      )}

      {/* Empty search */}
      {!loading && !loadError && debounceTitle && movies.length === 0 && (
        <p className="p2">No movies found.</p>
      )}

      {!loading && !debounceTitle && (
        <p className="p2">Search for a movie to get started.</p>
      )}

      {/* End message */}
      {!hasMore && movies.length > 0 && (
        <p className="p2">No more movies.</p>
      )}
    </div>
  );
}
