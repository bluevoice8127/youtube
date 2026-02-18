import { useNavigate } from "react-router-dom";

function formatViews(count) {
    if (!count) return "";
    const num = parseInt(count);
    if (num >= 1000000) return (num / 1000000).toFixed(1) + "M views";
    if (num >= 1000) return (num / 1000).toFixed(0) + "K views";
    return num + " views";
}

function timeAgo(dateString) {
    if (!dateString) return "";
    const seconds = Math.floor((Date.now() - new Date(dateString)) / 1000);
    const intervals = [
        { label: "year", seconds: 31536000 },
        { label: "month", seconds: 2592000 },
        { label: "week", seconds: 604800 },
        { label: "day", seconds: 86400 },
        { label: "hour", seconds: 3600 },
        { label: "minute", seconds: 60 },
    ];
    for (const interval of intervals) {
        const count = Math.floor(seconds / interval.seconds);
        if (count >= 1) return `${count} ${interval.label}${count > 1 ? "s" : ""} ago`;
    }
    return "Just now";
}

export default function VideoCard({ video }) {
    const navigate = useNavigate();

    return (
        <div className="video-card" onClick={() => navigate(`/watch/${video.id}`)}>
            <div className="video-thumbnail-wrapper">
                <img className="video-thumbnail" src={video.thumbnail} alt={video.title} />
            </div>
            <div className="video-info">
                <div className="video-channel-avatar">
                    {video.channel?.charAt(0)?.toUpperCase()}
                </div>
                <div className="video-details">
                    <div className="video-title">{video.title}</div>
                    <div className="video-channel-name">{video.channel}</div>
                    <div className="video-meta">
                        {formatViews(video.viewCount)}
                        {video.viewCount && video.publishedAt ? " • " : ""}
                        {timeAgo(video.publishedAt)}
                    </div>
                </div>
            </div>
        </div>
    );
}