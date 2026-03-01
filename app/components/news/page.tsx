import AllNews from '@components/news/allNews';
import { allNews } from '@api/news/newsApi';


export default async function Page() {
  // const news = await allNews();

  return <AllNews news={[]} />;
}