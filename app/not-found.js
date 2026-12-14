import { Action, PageIntro } from "./components/UI";

export default function NotFound() {
  return (
    <>
      <PageIntro
        title="Page not found"
        eyebrow="404"
        description="The page you requested could not be found or may have moved."
      />
      <section className="wrap section">
        <Action href="/">Return home</Action>
      </section>
    </>
  );
}

