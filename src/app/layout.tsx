import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ภาณุเดช ทองเฟื่อง — Full-stack Developer",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
