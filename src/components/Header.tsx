import Navbar from "./Navbar";

export default function Header() {
  return (
    <header className="bg-blue-600 text-white px-6 py-4 flex justify-between">
      <h1 className="font-bold text-xl">Book Haven</h1>
      <Navbar />
    </header>
  );
}
