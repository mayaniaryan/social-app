import { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Arial, sans-serif", background: "#101114", color: "#f5f5f5" }}>
        {children}
      </body>
    </html>
  );
}
