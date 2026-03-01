import { allNewsData } from '@api/news/newsApi';
import  AllNewsComponent  from '../news/allNews';


export default async function Page() {
  const news = await allNewsData();

  return <AllNewsComponent news={news} />;
}