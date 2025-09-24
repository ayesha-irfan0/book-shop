import Image from "next/image";

export default function HomePage() {
  return (
    <div className="container py-16">
      <h1 className="text-4xl font-bold text-center mb-12">
        Welcome to Book Haven 📚
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
          <Image
            src="/images/book1.jpg"
            alt="The Great Gatsby"
            width={400}
            height={300}
            className="rounded mb-4"
          />
          <h3 className="font-bold text-xl">The Great Gatsby</h3>
          <p className="text-gray-600">PKR 800</p>
        </div>

        <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
          <Image
            src="/images/book2.jpg"
            alt="1984"
            width={400}
            height={300}
            className="rounded mb-4"
          />
          <h3 className="font-bold text-xl">1984</h3>
          <p className="text-gray-600">PKR 950</p>
        </div>

        <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
          <Image
            src="/images/book3.jpg"
            alt="To Kill a Mockingbird"
            width={400}
            height={300}
            className="rounded mb-4"
          />
          <h3 className="font-bold text-xl">To Kill a Mockingbird</h3>
          <p className="text-gray-600">PKR 1100</p>
        </div>
      </div>
    </div>
  );
}
