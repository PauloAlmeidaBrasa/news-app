import { getAxiosClient } from "lib/bff/axiosClient";


const newsApi = getAxiosClient(
  "news-api",
  `${process.env.NEWS_API_URL}/${process.env.NEWS_API_VERSION}`
);


export async function allNewsData() {
  try {
    let response = await newsApi.get(`/news`, {
        // cache: "no-store",
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching news:", error);
  }

}