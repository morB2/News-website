const NewsCard = ({
  title,
  summary,
  image,
  category,
  time,
  views,
  comments,
}) => (
  <article class="news-card">
    <img src={image} alt={title} />
    <div class="news-card-content">
      <h3>{title}</h3>
      <p>{summary}</p>
      <div class="news-meta">
        <div class="meta-left">
          <span class="category">{category}</span>
          <span class="time">{time}</span>
        </div>
        <div class="meta-right">
          <span class="views">👁️ {views}</span>
          <span class="comments">💬 {comments}</span>
        </div>
      </div>
    </div>
  </article>
);

export default NewsCard;