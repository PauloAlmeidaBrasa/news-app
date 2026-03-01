import axios from "axios";

export const api = axios.create({
  baseURL:`${process.env.NEWS_API_URL}/${process.env.NEWS_API_VERSION}`,
  headers: {
    "Content-Type": "application/json",
  },
});

export async function allNews() {
  console.log("Fetching news from backend API...");
  const { data } = await api.get(`/newss`, {
    // cache: "no-store",
  });

  return data;
}