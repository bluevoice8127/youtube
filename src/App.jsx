// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// import React from "react";
// import { useEffect, useState } from "react";

// export default function App() {
//   const [videos, setVideos] = useState(null);
//   const [loading, setLoading] = useState(true);
//   useEffect(() => {
//     async function fetchVideos() {
//       try {
//         const response = await fetch(
//           `https://www.googleapis.com/youtube/v3/videos?part=snippet&chart=mostPopular&regionCode=US&maxResults=12&key=${import.meta.env.VITE_RAPID_KEY}`
//         );

//         const data = await response.json();
//         const formattedVideos = data.items.map((video) => ({
//           id: video.id,
//           title: video.snippet.title,
//           channel: video.snippet.channelTitle,
//           thumbnail: video.snippet.thumbnails.high.url,
//         }));

//         setVideos(formattedVideos);
//       } catch (error) {
//         console.error("API Error:", error);
//       } finally {
//         setLoading(false);
//       }
//     }

//     fetchVideos();
//   }, []);

//   if (loading) return <p>Loading...</p>;

//   return (
//     <div>
//       <h1>YouTube Videos</h1>
//       <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
//         {videos && videos.map((video) => (
//           <div key={video.id} style={{ width: '300px' }}>
//             <img src={video.thumbnail} alt={video.title} style={{ width: '100%' }} />
//             <h3>{video.title}</h3>
//             <p>{video.channel}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }




import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import WatchPage from "./components/WatchPage";
import VideoCard from "./components/VideoCard";
import SearchFeed from "./components/searchFeed";
import Navbar from "./components/Navbar";
function Home() {
  const [videos, setVideos] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchVideos() {
      try {
        const response = await fetch(
          `https://www.googleapis.com/youtube/v3/videos?part=snippet&chart=mostPopular&regionCode=US&maxResults=12&key=${import.meta.env.VITE_RAPID_KEY}`
        );

        if (!response.ok) throw new Error("Network response was not ok");

        const data = await response.json();
        const formattedVideos = data.items.map((video) => ({
          id: video.id,
          title: video.snippet.title,
          channel: video.snippet.channelTitle,
          thumbnail: video.snippet.thumbnails.high.url,
        }));

        setVideos(formattedVideos);
      } catch (error) {
        console.error("API Error:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchVideos();
  }, []);

  if (loading) {
    return (
      <div>
        <h1>YouTube Videos</h1>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
          {Array(12)
            .fill(0)
            .map((_, i) => (
              <div
                key={i}
                style={{
                  width: "300px",
                  borderRadius: "8px",
                  overflow: "hidden",
                  background: "#fff",
                }}
              >
                <div
                  className="skeleton"
                  style={{
                    width: "100%",
                    height: "168px",
                    background: "#e0e0e0",
                  }}
                />
                <div style={{ padding: "12px" }}>
                  <div
                    className="skeleton"
                    style={{
                      height: "20px",
                      width: "85%",
                      marginBottom: "8px",
                      borderRadius: "4px",
                    }}
                  />
                  <div
                    className="skeleton"
                    style={{
                      height: "16px",
                      width: "55%",
                      borderRadius: "4px",
                    }}
                  />
                </div>
              </div>
            ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1>YouTube Videos</h1>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
        {videos?.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/watch/:id" element={<WatchPage />} />
        <Route path="/search/:searchTerm" element={<SearchFeed />} />
      </Routes>
    </Router>
  );
}