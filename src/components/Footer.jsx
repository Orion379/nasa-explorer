function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer>
      <div className="footer-content">
        <p>
          Built with React &amp; the{" "}
          <a href="https://api.nasa.gov/" target="_blank" rel="noreferrer">
            NASA Open APIs
          </a>
          .
        </p>
        <p className="footer-meta">
          © {year} NASA Explorer, a bootcamp project..
        </p>
      </div>
    </footer>
  );
}

export default Footer;