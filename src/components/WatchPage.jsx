import { useEffect } from "react";
import { useParams } from "react-router-dom";

export default function WatchPage() {
  const { id } = useParams();

  useEffect(() => {
    async function fetchVideoDetails() {
      try {
        const response = await fetch(
          `https://www.googleapis.com/youtube/v3/videos?part=snippet&id=${id}&key=${import.meta.env.VITE_YOUTUBE_API_KEY}`
        );

        const data = await response.json();
        if (data.items.length > 0) {
          const item = data.items[0];
          const videoData = {
            id: item.id,
            title: item.snippet.title,
            thumbnail: item.snippet.thumbnails.high.url,
            channel: item.snippet.channelTitle,
          };

          // Save to history
          const storedHistory = JSON.parse(localStorage.getItem("history")) || [];
          // Remove if already exists
          const existingIndex = storedHistory.findIndex(v => v.id === id);
          if (existingIndex !== -1) {
            storedHistory.splice(existingIndex, 1);
          }
          // Add to front
          storedHistory.unshift(videoData);
          // Limit to 50
          if (storedHistory.length > 50) {
            storedHistory.splice(50);
          }
          localStorage.setItem("history", JSON.stringify(storedHistory));
        }
      } catch (error) {
        console.error("Video details API Error:", error);
      }
    }

    if (id) {
      fetchVideoDetails();
    }
  }, [id]);

  return (
    <div className="p-4 flex justify-center">
      <div className="w-full max-w-4xl aspect-video bg-black rounded-lg overflow-hidden shadow-lg">
        <iframe
          width="100%"
          height="100%"
          src={`https://www.youtube.com/embed/${id}?autoplay=1`}
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}