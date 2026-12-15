// The invitation itself lives in /public/invitation (index.html, style.css, script.js, music.mp3).
// This page simply shows it full screen.
export default function Page() {
  return (
    <iframe
      src="/invitation/index.html"
      title="Maria & Faizan – Wedding Invitation"
      allow="autoplay"
      style={{ position: "fixed", inset: 0, width: "100%", height: "100%", border: 0 }}
    />
  );
}
