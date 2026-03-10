export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black text-white">
      <h1 className="text-5x1 font-bold mb-6">
        AI Life Navigator
      </h1>
      <p className="text-xl mb-8 text-gray-300 text-center max-w-xl">
      Discover your purpose. Build discipline. Develop real skills.
      Replace endless scrolling with meaningful growth.
      </p>
      <button className="bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition">
        Get Started
      </button>
    </main>
  );
}