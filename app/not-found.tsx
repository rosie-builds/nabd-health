import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container" style={{ paddingBlock: "6rem 4rem", textAlign: "center" }}>
      <span className="eyebrow" style={{ justifyContent: "center" }}>
        404
      </span>
      <h1 style={{ marginBlock: "0.8rem 0.6rem" }}>Page not found</h1>
      <p style={{ color: "var(--ink-2)", marginBottom: "1.6rem" }}>
        This page does not exist. Try the talent directory or the facilities list.
      </p>
      <div className="cta-actions" style={{ justifyContent: "center" }}>
        <Link href="/talent" className="btn btn-primary">
          Talent directory
        </Link>
        <Link href="/" className="btn btn-ghost">
          Home
        </Link>
      </div>
    </div>
  );
}
