import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function formatCount(count) {
    if (!count) return "0";
    const num = parseInt(count);
    if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
    if (num >= 1000) return (num / 1000).toFixed(0) + "K";
    return num.toString();
}

export default function WatchPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [videoInfo, setVideoInfo] = useState(null);
    const [relatedVideos, setRelatedVideos] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            setLoading(true);
            try {
                // Fetch video details
                const videoRes = await fetch(
                    `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&id=${id}&key=${import.meta.env.VITE_RAPID_KEY}`
                );
                const videoData = await videoRes.json();
                if (videoData.items?.length) {
                    const item = videoData.items[0];
                    setVideoInfo(item);

                    // Save to watch history
                    const historyEntry = {
                        id: id,
                        title: item.snippet.title,
                        channel: item.snippet.channelTitle,
                        thumbnail: item.snippet.thumbnails.medium.url,
                        watchedAt: new Date().toISOString(),
                    };
                    const existing = JSON.parse(localStorage.getItem("watchHistory") || "[]");
                    const filtered = existing.filter((v) => v.id !== id);
                    const updated = [historyEntry, ...filtered].slice(0, 50);
                    localStorage.setItem("watchHistory", JSON.stringify(updated));
                }

                // Fetch related videos
                const relatedRes = await fetch(
                    `https://www.googleapis.com/youtube/v3/search?part=snippet&relatedToVideoId=${id}&type=video&maxResults=15&key=${import.meta.env.VITE_RAPID_KEY}`
                );
                const relatedData = await relatedRes.json();
                if (relatedData.items) {
                    setRelatedVideos(
                        relatedData.items
                            .filter((item) => item.snippet)
                            .map((item) => ({
                                id: item.id.videoId,
                                title: item.snippet.title,
                                channel: item.snippet.channelTitle,
                                thumbnail: item.snippet.thumbnails.medium.url,
                            }))
                    );
                }
            } catch (error) {
                console.error("Watch page error:", error);
            } finally {
                setLoading(false);
            }
        }

        fetchData();
        window.scrollTo(0, 0);
    }, [id]);

    const snippet = videoInfo?.snippet;
    const stats = videoInfo?.statistics;

    return (
        <div className="watch-page">
            <div className="watch-main">
                {/* Video Player */}
                <div className="watch-player">
                    <iframe
                        src={`https://www.youtube.com/embed/${id}?autoplay=1`}
                        title="YouTube video player"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                    />
                </div>

                {/* Video Info */}
                {snippet && (
                    <div className="watch-video-info">
                        <h1 className="watch-video-title">{snippet.title}</h1>
                        <div className="watch-video-stats">
                            <span className="watch-stat">👁 {formatCount(stats?.viewCount)} views</span>
                            <span className="watch-stat">👍 {formatCount(stats?.likeCount)} likes</span>
                            <span className="watch-stat">💬 {formatCount(stats?.commentCount)} comments</span>
                        </div>

                        <div className="watch-channel-info">
                            <div className="watch-channel-avatar">
                                {snippet.channelTitle?.charAt(0)?.toUpperCase()}
                            </div>
                            <div className="watch-channel-name">{snippet.channelTitle}</div>
                        </div>

                        {snippet.description && (
                            <div className="watch-description">
                                {snippet.description}
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Related Videos Sidebar */}
            <div className="watch-sidebar">
                <div className="watch-sidebar-title">Related Videos</div>
                {relatedVideos.map((video) => (
                    <div
                        key={video.id}
                        className="related-video"
                        onClick={() => navigate(`/watch/${video.id}`)}
                    >
                        <img
                            className="related-video-thumbnail"
                            src={video.thumbnail}
                            alt={video.title}
                        />
                        <div className="related-video-info">
                            <div className="related-video-title">{video.title}</div>
                            <div className="related-video-channel">{video.channel}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
