type News = {
  id: string;
  title: string;
  content: string;
};

export default function AllNews({ news }: { news: News[] }) {
  return (
    <div>
      <h1>AAMSKLA</h1>
      {news.map((item) => (
        <div key={item.id}>
          <h2>{item.title}</h2>
          <p>{item.content}</p>
        </div>
      ))}
    </div>
  );
}