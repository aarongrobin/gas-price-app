import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chicago Gas Price",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
