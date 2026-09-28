function ImageCard({ item }) {
  return (
    <article className="image-card">
      {item.thumbnail ? (
        <img src={item.thumbnail} alt={item.title} loading="lazy" />
      ) : (
        <div className="image-card__placeholder">No preview</div>
      )}
      <h3>{item.title}</h3>
      {item.date && <p>{item.date}</p>}
    </article>
  );
}

export default ImageCard;