import Link from "next/link";
import { DropMark } from "@/components/Logo";

export default function NotFound() {
  return (
    <div className="container">
      <div className="success" style={{ padding: "120px 20px" }}>
        <DropMark uid="404" size={84} className="hero-drop" />
        <h1 style={{ marginTop: 24 }}>
          <span className="metallic-gold">404</span> — страница не найдена
        </h1>
        <p>К сожалению, такой страницы не существует или она была перемещена.</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/" className="btn btn-gold btn-lg">На главную</Link>
          <Link href="/catalog" className="btn btn-outline btn-lg">В каталог</Link>
        </div>
      </div>
    </div>
  );
}
