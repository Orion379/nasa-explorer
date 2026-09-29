import ImageCard from "./ImageCard";

function ImageGrid({ items, onSelect }) {
  if (items.length === 0) {
    return <p>No results. Try a different search.</p>;
  }

  return (
    <div className="image-grid">
      {items.map((item) => (
        <ImageCard key={item.id} item={item} onSelect={onSelect} />
      ))}
    </div>
  );
}

export default ImageGrid;