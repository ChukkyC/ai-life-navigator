export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        <nav className="flex justify-between items-center p-6 border-b border-gray-800">
          <h1 className="text-xl font-bold">AI Life Navigator</h1>
          <div className="space-x-6">
            <a href="/" className="hover:text-gray-400">Home</a>
            <a href="/about" className="hover:text-gray-400">About</a>
            <a href="/contact" className="hover:text-gray-400">Login</a>

          </div>
          </nav>
          <main>{children}</main>
      </body>
    </html>  )
}