import type { Metadata, Viewport } from "next";


export const metadata: Metadata = {
  metadataBase: new URL("https://maria-faizan-wedding.vercel.app"), // your real domain
  title: "Maria & Faizan – Wedding Invitation",
  description: "Saturday, 9 January 2027 · 1pm · Al-Buraq Marquee, Sangla Hill",
  openGraph: {
    title: "Maria & Faizan – Wedding Invitation",
    description: "Saturday, 9 January 2027 · 1pm · Al-Buraq Marquee, Sangla Hill",
    images: [{ url: "/share.webp", width: 1200, height: 630 }], // file at public/share.jpg
  },
};



// export const metadata: Metadata = {
//   title: "Maria & Faizan – Wedding Invitation",
//   description:
//     "You are cordially invited to the wedding of Maria & Faizan on Saturday, 9 January 2027 at 1pm, Al-Buraq Marquee, Sangla Hill.",
//   openGraph: {
//     title: "Maria & Faizan – Wedding Invitation",
//     description: "Saturday, 9 January 2027 · 1pm · Al-Buraq Marquee, Sangla Hill",
//     type: "website",
//   },
// };

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#12030a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#12030a" }}>{children}</body>
    </html>
  );
}
