import { useEffect, useState } from "react";
import VideoCard from "./VideoCard";
import Shimmer from "./Shimmer";

export default function Feed() {
	const [videos, setVideos] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		async function fetchVideos() {
			try {
				const response = await fetch(
					`https://www.googleapis.com/youtube/v3/videos?part=snippet&chart=mostPopular&regionCode=US&maxResults=30&key=${import.meta.env.VITE_YOUTUBE_API_KEY}`
				);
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

	return (
		<div className="p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
			{loading
				? Array.from({ length: 12 }).map((_, i) => <Shimmer key={i} />)
				: videos.map((video) => <VideoCard key={video.id} video={video} />)}
		</div>
	);
}
