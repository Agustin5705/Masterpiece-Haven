import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-t from-deepBlack to-night/80 text-snow p-6 text-center mt-10 border-t-4 border-night/100 shadow-md">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-around items-center gap-x-4">
        {/* 🔹 Logo y nombre */}
        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center gap-3">
            <Image
              src="/swords.png"
              alt="Logo"
              width={24}
              height={24}
              className="invert"
            />

            <h2 className="text-xl font-semibold">Masterpiece Haven</h2>
          </div>
          <p className="text-sm">
            &copy; 2025 Masterpiece Haven. All rights reserved.
          </p>
        </div>

        {/* 🔹 Enlaces */}
        <nav className="flex space-x-4 text-sm">
          <a href="/about" className="hover:underline">
            About Us
          </a>
          <a href="/contact" className="hover:underline">
            Contact
          </a>
          <a href="/policy" className="hover:underline">
            Privacy Policy
          </a>
        </nav>

        {/* 🔹 Redes sociales */}
        <div className="flex space-x-4">
          <a
            href="https://twitter.com"
            target="_blank"
            className="hover:text-sky"
          >
            Twitter
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            className="hover:text-sky"
          >
            Facebook
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            className="hover:text-sky"
          >
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}
