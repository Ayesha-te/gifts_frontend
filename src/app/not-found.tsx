import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x py-32 text-center">
      <p className="eyebrow">Page not found</p>
      <h1 className="display mt-4 text-5xl">This gift seems to have wandered off</h1>
      <p className="mt-5 text-muted">Let’s find you something lovely instead.</p>
      <Link href="/gifts" className="btn btn-primary mt-10">Shop all gifts</Link>
    </div>
  );
}
