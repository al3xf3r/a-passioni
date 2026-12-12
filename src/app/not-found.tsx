import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main>
        <section style={{ background: "#0d0b0c", color: "#f5f2ee", padding: "180px 24px 120px", textAlign: "center" }}>
          <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(5rem, 16vw, 9rem)", lineHeight: 1, color: "var(--color-primary-light)" }}>404</div>
          <h1 style={{ color: "#f7f4ef", margin: "16px 0 12px", fontSize: "clamp(1.8rem, 4vw, 2.6rem)" }}>Pagina non trovata</h1>
          <p style={{ color: "rgba(245,242,238,0.75)", margin: "0 auto 8px", maxWidth: 480 }}>
            La pagina che cerchi non esiste o è stata spostata.
          </p>
          <p style={{ color: "rgba(245,242,238,0.5)", margin: "0 auto 36px", maxWidth: 480, fontSize: "0.95rem" }}>
            The page you are looking for does not exist or has been moved.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/" className="btn btn-primary">Torna alla home</Link>
            <Link href="/en" className="btn btn-outline" style={{ color: "#f5f2ee", borderColor: "rgba(245,242,238,0.4)" }}>English home</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
