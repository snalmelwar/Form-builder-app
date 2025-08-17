import Link from "next/link";

export default function Home() {
  return (
    <div className="font-sans flex flex-col items-center justify-center min-h-screen p-8 gap-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Build your own form
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Create custom forms with ease
        </p>
        <Link href="/forms/create"className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200">
          Create New Form
        </Link>
        <br>
        </br>
        <Link href="/forms"className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200">
          Show Published Forms
        </Link>
        <br></br>
        <Link href="/drafts"className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200">
          Show Draft Forms
        </Link>
      </div>
    </div>
  );
}
