import { useNavigate } from "react-router-dom";

export default function Sidebar({ categories, selectedCategory, onSelectCategory }) {
    const navigate = useNavigate();

    return (
        <aside className="sidebar">
            {categories.map((cat) => (
                <button
                    key={cat}
                    className={`sidebar-item${selectedCategory === cat ? " active" : ""}`}
                    onClick={() => onSelectCategory(cat)}
                >
                    <span className="sidebar-item-icon">{cat.split(" ")[0]}</span>
                    <span>{cat.split(" ").slice(1).join(" ")}</span>
                </button>
            ))}

            <div style={{ borderTop: "1px solid #272727", margin: "8px 0" }} />

            <button
                className="sidebar-item"
                onClick={() => navigate("/history")}
            >
                <span className="sidebar-item-icon">🕐</span>
                <span>History</span>
            </button>
        </aside>
    );
}
