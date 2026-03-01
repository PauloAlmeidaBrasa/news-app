import {  NextResponse } from "next/server";
import { allNewsData } from "@api/news/newsApi";

export async function GET() {
  try {
    const news = await allNewsData();
    return NextResponse.json(news);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
} 