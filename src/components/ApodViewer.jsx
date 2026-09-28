function ApodViewer({ apod }) {
  return (
    <article>
      <h2>{apod.title}</h2>
      <p>
        {apod.date}
        {apod.credit && ` · © ${apod.credit}`}
      </p>

      {apod.mediaType === "image" ? (
        <img src={apod.mediaUrl} alt={apod.alt} width="600" />
      ) : (
        <iframe
          src={apod.mediaUrl}
          title={apod.title}
          width="600"
          height="340"
          allowFullScreen
        />
      )}

      <p>{apod.explanation}</p>
    </article>
  );
}

export default ApodViewer;