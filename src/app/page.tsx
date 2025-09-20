// src/app/page.tsx

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center px-6">
      <div className="grid md:grid-cols-2 gap-10 items-center max-w-5xl">
        {/* Left Content */}
        <div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 leading-tight mb-6">
            Build Beautiful Websites <br /> with <span className="text-blue-600">Next.js + Tailwind</span>
          </h1>
          <p className="text-gray-600 text-lg mb-6">
            Ye ek aur alag design ka example hai jisme grid layout use kiya gaya hai.  
            Ek side text aur doosri side image.
          </p>
          <div className="flex space-x-4">
            <a
              href="/about"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
            >
              Learn More
            </a>
            <a
              href="/contact"
              className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
            >
              Contact Us
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <img
            src="rose.jpg"
            alt="rose.jpg"
            className="rounded-xl shadow-lg"
          />
        </div>
      </div>
    </main>
  );
}
