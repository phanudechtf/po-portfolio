// Fallback only: "/" is rewritten to the static public/index.html in next.config.ts.
export default function Home() {
  return (
    <main>
      <a href="/index.html">ไปที่ Portfolio</a>
    </main>
  );
}
