import Calculator from "@/components/Calculator";

export default function Home() {
  return (
    <main className="min-h-screen bg-black flex flex-col items-center justify-center p-6">
      <h1 className="text-white text-3xl font-bold mb-2 tracking-tight">Calculator</h1>
      <p className="text-gray-500 text-sm mb-8">Powered by Next.js API routes</p>
      <Calculator />
    </main>
  );
}
