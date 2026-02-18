import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Shimmer from "./Shimmer";

export default function SearchFeed() {
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);
    const { searchTerm } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        async function fetchSearchResults() {
            setLoading(true);
            try {
                const response = await fetch(
                    `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${searchTerm}&maxResults=15&type=video&key=${import.meta.env.VITE_RAPID_KEY}`
                );

                if (!response.ok) throw new Error("Search API error");

                const data = await response.json();
                const formattedVideos = data.items
                    .filter((item) => item.snippet)
                    .map((item) => ({
                        id: item.id.videoId,
                        title: item.snippet.title,
                        channel: item.snippet.channelTitle,
                        thumbnail: item.snippet.thumbnails.high.url,
                        description: item.snippet.description,
                    }));

                setVideos(formattedVideos);
            } catch (error) {
                console.error("Search API Error:", error);
            } finally {
                setLoading(false);
            }
        }

        if (searchTerm) {
            fetchSearchResults();
        }
    }, [searchTerm]);

    if (loading) {
        return (
            <div className="search-page">
                <Shimmer count={6} />
            </div>
        );
    }

    return (
        <div className="search-page">
            <div className="search-page-title">
                Search results for <span>"{searchTerm}"</span>
            </div>
            <div className="search-results">
                {videos.map((video) => (
                    <div
                        key={video.id}
                        className="search-result-card"
                        onClick={() => navigate(`/watch/${video.id}`)}
                    >
                        <img
                            className="search-result-thumbnail"
                            src={video.thumbnail}
                            alt={video.title}
                        />
                        <div className="search-result-info">
                            <div className="search-result-title">{video.title}</div>
                            <div className="search-result-channel">{video.channel}</div>
                            {video.description && (
                                <p style={{ fontSize: "13px", color: "#aaa", marginTop: "8px", lineHeight: 1.4 }}>
                                    {video.description}
                                </p>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
