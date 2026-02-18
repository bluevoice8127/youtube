export default function Shimmer({ count = 8 }) {
    return (
        <div className="shimmer-grid">
            {Array(count)
                .fill(0)
                .map((_, i) => (
                    <div key={i} className="shimmer-card">
                        <div className="shimmer-thumbnail" />
                        <div className="shimmer-info">
                            <div className="shimmer-avatar" />
                            <div className="shimmer-lines">
                                <div className="shimmer-line" />
                                <div className="shimmer-line short" />
                            </div>
                        </div>
                    </div>
                ))}
        </div>
    );
}
