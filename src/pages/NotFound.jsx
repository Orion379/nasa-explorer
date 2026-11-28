import EmptyState from "../components/EmptyState";
import useDocumentTitle from "../hooks/useDocumentTitle";

function NotFound() {
  useDocumentTitle("Page not found");

  return (
    <main>
      <EmptyState
        icon="404"
        title="Lost in space"
        message="That page doesn't exist, or it drifted out of orbit. Let's get you back."
        actionLabel="Back to home"
        actionTo="/"
      />
    </main>
  );
}

export default NotFound;