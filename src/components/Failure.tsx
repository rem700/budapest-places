'use client';
/** Shown instead of a page that failed. A reload usually helps: the files may have changed after an update. */
export function Failure({ title, text, action }: { title: string; text: string; action: string }) {
  return (
    <main className="wrap missing" role="alert">
      <h2>{title}</h2>
      <p>{text}</p>
      <button className="btn dark" onClick={() => window.location.reload()}>
        {action}
      </button>
    </main>
  );
}
