import Link from "next/link";

export default function Landing() {
  return (
    <main className="flex flex-col items-center justify-center h-screen bg-night text-snow">
      <h1 className="text-4xl font-bold font-medieval mb-8">
        Welcome to the Masterpieces Store
      </h1>
      <ul className="flex flex-wrap gap-4">
        {[
          { href: "/", label: "Home" },
          { href: "/products", label: "Products" },
          { href: "/dashboard", label: "Dashboard" },
          { href: "/cart", label: "Cart" },
          { href: "/register", label: "Register" },
          { href: "/login", label: "Log In" },
        ].map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-snow font-medieval bg-oak px-3 py-2 rounded shadow active:scale-95"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
