"use client";

import styles from "./global-error.module.css";

/** Last-resort boundary (errors in the root layout). Must render its own <html>/<body>; styled with a CSS module because the global stylesheet is not loaded here. */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <head>
        <title>Something went wrong · The Insight Desk</title>
        <meta name="description" content="An unexpected error occurred. Please try again." />
        <meta name="robots" content="noindex" />
      </head>
      <body className={styles.page}>
        <main>
          <h1 className={styles.title}>Something went wrong</h1>
          <p className={styles.text}>An unexpected error occurred. Please try again.</p>
          <button
            type="button"
            onClick={reset}
            className={styles.button}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
