const API_URL = "http://localhost:5000/api/videos";

export async function getVideos() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch videos");
  }

  const result = await response.json();

  return result.data;
}