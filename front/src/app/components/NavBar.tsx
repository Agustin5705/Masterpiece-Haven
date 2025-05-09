import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-blue-500 p-4">
      <ul className="flex space-x-4">
        <li>
          <Link href="/" className="text-white">
            Home
          </Link>
        </li>
        <li>
          <Link href="/products" className="text-white">
            Products
          </Link>
        </li>
        <li>
          <Link href="/dashboard" className="text-white">
            Dashboard
          </Link>
        </li>
        <li>
          <Link href="/cart" className="text-white">
            Cart
          </Link>
        </li>
      </ul>
    </nav>
  );
}
