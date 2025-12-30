import "./globals.css";

export const metadata = {
  title: "My Next App",
  description: "Belajar Next.js",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen flex flex-col bg-gray-900 text-white">

        {/* HEADER FIXED */}
        <header
          className="fixed top-0 left-0 w-full z-50
          backdrop-blur-xl bg-gray-900/80 border-b border-white/10
          px-6 py-4 shadow-lg"
        >
          <h2 className="text-xl font-bold">Header Global</h2>
        </header>

        {/* SPACER AGAR CONTENT TIDAK TERTUTUP HEADER */}
        <div className="h-20"></div>

        {/* CONTENT */}
        <main className="flex-1 px-4 py-6">
          {children}
        </main>

        {/* FOOTER FIXED */}
        <footer
          className="fixed bottom-0 left-0 w-full z-50
          backdrop-blur-xl bg-gray-900/80 border-t border-white/10
          px-6 py-3 text-center text-sm shadow-lg"
        >
          © 2025 — Global Footer
        </footer>

        {/* SPACER UNTUK FOOTER */}
        <div className="h-16"></div>

      </body>
    </html>
  );
}
