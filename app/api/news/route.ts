import  { AxiosError } from "axios";
import { NextRequest, NextResponse } from "next/server";
import { api } from "@api/news/newsApi";

async function handler(request: NextRequest): Promise<NextResponse> {


  const { pathname, search } = request.nextUrl;
  const endpoint = pathname.replace("/api", "");

  console.log(`Received request for endpoint: ${endpoint} with method: ${request.method} and query: ${search}`);

  if (endpoint) {

    let body = undefined;
    if (request.method !== "GET" && request.method !== "HEAD") {
      try {
        body = await request.json();
      } catch (error) {
        console.log("Failed to parse request body as JSON:", error);
      }
    }
    try {
      const response = await api.request({
        url: endpoint,
        method: request.method,
        data: body,
        validateStatus: () => true,
      });

      console.log(`Received response from backend API: ${response.data}`);
      return NextResponse.json(response.data, { status: response.status });
    } catch (e) {
      const axiosError = e as AxiosError;

      console.log("Failed to parse request body as JSON:", e);

      const errorMessage =
        axiosError.response?.data ||
        axiosError.message ||
        "Internal Server Error";

      return NextResponse.json(
        { error: errorMessage },
        {
          status: axiosError.response?.status || 500,
        }
      );
    }
  } else {
    return NextResponse.json({ data: "Api Not Found" }, { status: 404 });
  }

}

export { handler as GET, handler as POST, handler as PUT, handler as DELETE };

// import { NextResponse } from "next/server";

// export async function GET() {
//   const response = await fetch(process.env.NEWS_API_URL, {
//     // headers: {
//     //   "x-internal-token": process.env.INTERNAL_SECRET!,
//     // },
//     cache: "no-store",
//   });

//   if (!response.ok) {
//     return NextResponse.json({ error: "Failed" }, { status: 500 });
//   }

//   const data = await response.json();

//   return NextResponse.json(data);
// }