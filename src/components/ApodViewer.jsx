function ApodViewer({ apod }) {
  return (
    <article>
      <h2>{apod.title}</h2>
      <p>
        {apod.date}
        {apod.credit && ` · © ${apod.credit}`}
      </p>

      {apod.isRenderable ? (
        apod.mediaType === "image" ? (
          <img src={apod.mediaUrl} alt={apod.alt} width="600" />
        ) : (
          <iframe
            src={apod.mediaUrl}
            title={apod.title}
            width="600"
            height="340"
            allowFullScreen
          />
        )
      ) : (
        <p>
          NASA's image service is temporarily unavailable for this entry.{" "}
          <a
            href={`https://apod.nasa.gov/apod/ap${apod.date
              ?.slice(2)
              .replace(/-/g, "")}.html`}
            target="_blank"
            rel="noreferrer"
          >
            View on NASA's site
          </a>
          .
        </p>
      )}

      <p>{apod.explanation}</p>
    </article>
  );
}

export default ApodViewer;