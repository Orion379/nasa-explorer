import ImageCard from "./ImageCard";

function ImageGrid({ items }) {
  if (items.length === 0) {
    return <p>No results. Try a different search.</p>;
  }

  return (
    <div className="image-grid">
      {items.map((item) => (
        <ImageCard key={item.id} item={item} />
      ))}
    </div>
  );
}

export default ImageGrid;