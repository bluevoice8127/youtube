import React from "react";

export default function Shimmer() {
    return (
        <div className="p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array(8).fill(0).map((_, i) => (
                <div key={i} className="bg-gray-800 rounded-lg p-4">
                    <div className="h-48 bg-gray-700 rounded-lg mb-4"></div>
                    <div className="h-4 bg-gray-700 rounded-lg mb-2"></div>
                    <div className="h-4 bg-gray-700 rounded-lg w-1/2"></div>
                </div>
            ))}
        </div>
    );
}

