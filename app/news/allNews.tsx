type News = {
  id: string;
  title: string;
  text: string;
};

export default function AllNewsComponent({ news }: { news: News[] }) {
  return (
    <div>
      <h1>AAMSKLA</h1>
      {news.map((item) => (
        <div key={item.id}>
          <h2>{item.title}</h2>
          <p>{item.text}</p>
        </div>
      ))}
    </div>
  );
}