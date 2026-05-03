export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center text-center p-6">
      <h1 className="text-4xl font-bold mb-4">
        Liquor Store Management System
      </h1>

      <p className="text-lg mb-6">
        Manage stock, sales, and reports all in one place.
      </p>

      <h2 className="text-2xl mb-4">🚀 Coming Soon</h2>

      <form className="flex gap-2">
        <input
          type="email"
          placeholder="Enter your email"
          className="border p-2 rounded"
          required
        />
        <button className="bg-black text-white px-4 py-2 rounded">
          Notify Me
        </button>
      </form>
    </main>
  );
}