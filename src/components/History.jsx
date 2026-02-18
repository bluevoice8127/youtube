import { useNavigate } from "react-router-dom";

export default function History() {
    const navigate = useNavigate();
    const history = JSON.parse(localStorage.getItem("watchHistory") || "[]");

    const clearHistory = () => {
        localStorage.removeItem("watchHistory");
        window.location.reload();
    };

    if (history.length === 0) {
        return (
            <div className="history-page">
                <div className="history-header">
                    <h1 className="history-title">Watch History</h1>
                </div>
                <div className="history-empty">
                    <span style={{ fontSize: "48px" }}>🕐</span>
                    <p>Your watch history is empty</p>
                    <p style={{ fontSize: "14px", color: "#717171" }}>
                        Videos you watch will show up here
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="history-page">
            <div className="history-header">
                <h1 className="history-title">Watch History</h1>
                <button className="history-clear-btn" onClick={clearHistory}>
                    Clear all history
                </button>
            </div>
            <div className="history-list">
                {history.map((video, index) => (
                    <div
                        key={`${video.id}-${index}`}
                        className="history-card"
                        onClick={() => navigate(`/watch/${video.id}`)}
                    >
                        <img
                            className="history-thumbnail"
                            src={video.thumbnail}
                            alt={video.title}
                        />
                        <div className="history-info">
                            <div className="history-video-title">{video.title}</div>
                            <div className="history-channel">{video.channel}</div>
                            {video.watchedAt && (
                                <div className="history-watched-at">
                                    Watched {new Date(video.watchedAt).toLocaleDateString("en-US", {
                                        month: "short",
                                        day: "numeric",
                                        year: "numeric",
                                        hour: "numeric",
                                        minute: "2-digit",
                                    })}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
