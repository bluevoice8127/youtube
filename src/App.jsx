import React, { useEffect, useState, useRef, useCallback } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import WatchPage from "./components/WatchPage";
import VideoCard from "./components/VideoCard";
import SearchFeed from "./components/SearchFeed";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Shimmer from "./components/Shimmer";
import History from "./components/History";

const CATEGORY_MAP = {
  "🔥 Trending": "",
  "🎵 Music": "music",
  "🎮 Gaming": "gaming",
  "⚽ Sports": "sports",
  "📰 News": "news",
  "🎬 Movies": "movies",
  "📚 Education": "education",
  "🍳 Cooking": "cooking",
  "💻 Technology": "technology",
  "🎨 Art": "art",
};

function Home() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("🔥 Trending");
  const [nextPageToken, setNextPageToken] = useState(null);
  const observerRef = useRef(null);

  const formatItems = (items) =>
    items.map((item) => ({
      id: item.id?.videoId || item.id,
      title: item.snippet.title,
      channel: item.snippet.channelTitle,
      thumbnail: item.snippet.thumbnails.high.url,
      publishedAt: item.snippet.publishedAt,
      viewCount: item.statistics?.viewCount,
    }));

  const buildUrl = (keyword, pageToken) => {
    const key = import.meta.env.VITE_RAPID_KEY;
    const tokenParam = pageToken ? `&pageToken=${pageToken}` : "";
    if (keyword) {
      return `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${keyword}&maxResults=12&type=video&key=${key}${tokenParam}`;
    }
    return `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&chart=mostPopular&regionCode=US&maxResults=12&key=${key}${tokenParam}`;
  };

  // Initial fetch when category changes
  useEffect(() => {
    async function fetchVideos() {
      setLoading(true);
      setVideos([]);
      setNextPageToken(null);
      try {
        const keyword = CATEGORY_MAP[selectedCategory];
        const response = await fetch(buildUrl(keyword, null));
        if (!response.ok) throw new Error("Network response was not ok");
        const data = await response.json();
        setVideos(formatItems(data.items || []));
        setNextPageToken(data.nextPageToken || null);
      } catch (error) {
        console.error("API Error:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchVideos();
  }, [selectedCategory]);

  // Load more videos
  const loadMore = useCallback(async () => {
    if (loadingMore || !nextPageToken) return;
    setLoadingMore(true);
    try {
      const keyword = CATEGORY_MAP[selectedCategory];
      const response = await fetch(buildUrl(keyword, nextPageToken));
      if (!response.ok) throw new Error("Network response was not ok");
      const data = await response.json();
      setVideos((prev) => [...prev, ...formatItems(data.items || [])]);
      setNextPageToken(data.nextPageToken || null);
    } catch (error) {
      console.error("Load more error:", error);
    } finally {
      setLoadingMore(false);
    }
  }, [loadingMore, nextPageToken, selectedCategory]);

  // IntersectionObserver to trigger loadMore when sentinel is visible
  const sentinelRef = useCallback(
    (node) => {
      if (observerRef.current) observerRef.current.disconnect();
      observerRef.current = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting && nextPageToken) {
            loadMore();
          }
        },
        { threshold: 0.1 }
      );
      if (node) observerRef.current.observe(node);
    },
    [loadMore, nextPageToken]
  );

  return (
    <div className="app-layout">
      <Sidebar
        categories={Object.keys(CATEGORY_MAP)}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />
      <div className="video-grid-container">
        {loading ? (
          <Shimmer count={12} />
        ) : (
          <>
            <div className="video-grid">
              {videos.map((video, i) => (
                <VideoCard key={`${video.id}-${i}`} video={video} />
              ))}
            </div>
            {loadingMore && <Shimmer count={4} />}
            {nextPageToken && (
              <div ref={sentinelRef} style={{ height: "40px" }} />
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/watch/:id" element={<WatchPage />} />
        <Route path="/search/:searchTerm" element={<SearchFeed />} />
        <Route path="/history" element={<History />} />
      </Routes>
    </Router>
  );
}