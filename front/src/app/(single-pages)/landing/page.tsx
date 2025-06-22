import Image from "next/image";
import Link from "next/link";

export default function Landing() {
  return (
    <main className="relative flex flex-col items-center justify-center min-h-screen bg-night text-snow font-medieval gap-10">
      <div className="z-10 text-center">
        <h1 className="text-4xl font-bold mb-4">Masterpiece Haven</h1>
        <p className="text-gray-300 italic max-w-xl mx-auto">
          Your portal to a world of fantasy
        </p>
        <p className="text-gray-300 italic max-w-xl mx-auto">
          The best prints using the greatest modern works
        </p>
      </div>

      <div className="relative z-0">
        <div className="rounded-full border-4 border-white/10 w-72 h-72 md:w-96 md:h-96 flex items-center justify-center">
          <div className="w-full h-full rounded-full bg-gradient-to-tr from-sky/100 to-snow/80 opacity-70 blur-2xl animate-pulse shadow-2xl" />
        </div>
      </div>

      <div className="absolute left-0 top-0 h-screen w-52 z-10 flex flex-col justify-between gap-3 p-6 backdrop-blur-md bg-gradient-to-r from-sky/60 to-night/80 shadow-md">
        <div className="flex flex-col gap-3">
          <Link
            href="/register"
            className="text-snow font-medieval bg-oak px-4 py-2 rounded shadow animate-glowEffect flex items-center justify-center h-10 hover:scale-105 transition-transform"
          >
            Register
          </Link>
        </div>

        <p className="text-center text-snow text-sm italic">
          Join us, dear traveller, create an account to begin exploring a world
          of beauty and fantasy
        </p>
        <p className="text-center text-snow text-sm italic">
          Create an account if you find us for the first time or log in if you
          are returning
        </p>

        <div className="flex flex-col gap-3">
          <Link
            href="/login"
            className="text-snow font-medieval bg-oak px-4 py-2 rounded shadow animate-glowEffect flex items-center justify-center h-10 hover:scale-105 transition-transform"
          >
            Log In
          </Link>
        </div>
      </div>

      <div className="absolute right-0 top-0 h-screen w-52 z-10 flex flex-col justify-between gap-3 p-6 backdrop-blur-md bg-gradient-to-l from-sky/60 to-night/80 shadow-md">
        <div className="flex flex-col gap-3">
          <Link
            href="/products"
            className="text-snow font-medieval bg-oak px-4 py-2 rounded shadow animate-glowEffect flex items-center justify-center h-10 hover:scale-105 transition-transform"
          >
            Explore Works
          </Link>
        </div>

        <p className="text-center text-snow text-sm italic">
          Our galleries are open and ready for you to find the next Masterpiece
          for your home
        </p>
        <p className="text-center text-snow text-sm italic">
          Enter and find the works of the great masters of our time
        </p>

        <div className="flex flex-col gap-3">
          <Link
            href="/"
            className="text-snow font-medieval bg-oak px-4 py-2 rounded shadow animate-glowEffect flex items-center justify-center h-10 hover:scale-105 transition-transform"
          >
            Enter the Gallery
          </Link>
        </div>
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 grid grid-cols-3 gap-4 z-10 mt-12">
        <Link href="/products/1">
          <Image
            width={96}
            height={96}
            src="https://ik.imagekit.io/o9qjvzw7n/frank_frazetta_deathdealeriii.jpg_w=640?updatedAt=1746727297310"
            alt="Death Dealer III"
            className="w-24 h-32 object-cover transition-transform duration-700 hover:scale-125 hover:rotate-0 hover:opacity-100 opacity-80 brightness-75 saturate-150 contrast-75"
          />
        </Link>
        <Link href="/products/2">
          <Image
            width={96}
            height={96}
            src="https://ik.imagekit.io/o9qjvzw7n/bor11.1a.jpg?updatedAt=1750354851081"
            alt="Thor vs Giant"
            className="w-24 h-32 object-cover transition-transform duration-700 hover:scale-125 hover:rotate-0 hover:opacity-100 opacity-80 brightness-75 saturate-150 contrast-75"
          />
        </Link>
        <Link href="/products/3">
          <Image
            width={96}
            height={96}
            src="https://ik.imagekit.io/o9qjvzw7n/7013-39-2-745-Goldfish.webp?updatedAt=1750355109114"
            alt="Golden Mermaid"
            className="w-24 h-32 object-cover transition-transform duration-700 hover:scale-125 hover:rotate-0 hover:opacity-100 opacity-80 brightness-75 saturate-150 contrast-75"
          />
        </Link>
        <Link href="/products/4">
          <Image
            width={96}
            height={96}
            src="https://ik.imagekit.io/o9qjvzw7n/images_q=tbn:ANd9GcQ8lpWN39PYPyBHmBk8HN7jgGAiVdau24tdQA&s?updatedAt=1750355372118"
            alt="Angelic Renewal"
            className="w-24 h-32 object-cover transition-transform duration-700 hover:scale-125 hover:rotate-0 hover:opacity-100 opacity-80 brightness-75 saturate-150 contrast-75"
          />
        </Link>
        <Link href="/products/5">
          <Image
            width={96}
            height={96}
            src="https://ik.imagekit.io/o9qjvzw7n/images_q=tbn:ANd9GcREAs9nzZSRwL6KalNpY1rN0KwNJRXfs-nyZA&s?updatedAt=1750355556079"
            alt="Eowyn and the Lord of the Nazgul"
            className="w-24 h-32 object-cover transition-transform duration-700 hover:scale-125 hover:rotate-0 hover:opacity-100 opacity-80 brightness-75 saturate-150 contrast-75"
          />
        </Link>
        <Link href="/products/6">
          <Image
            width={96}
            height={96}
            src="https://ik.imagekit.io/o9qjvzw7n/d7feq8y-fb1dc360-63a0-4fef-b78b-551324c12983.jpg_token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiJcL2ZcLzM1YmVlMzJjLTNkNjItNDAwYy1hZjZmLWNiOTJmN2EzZTQxNFwvZDdmZXE4eS1mYjFkYzM2MC02M2EwLTRmZWYtYjc4Yi01NTEzMjRjMTI5ODMuanBnIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.cM_ZEkmgtKop9Bg5ogCqt8owQLDTTCI_8wAKitHfi8Y?updatedAt=1750355812578"
            alt="He-Man and the Masters of the Universe"
            className="w-24 h-32 object-cover transition-transform duration-700 hover:scale-125 hover:rotate-0 hover:opacity-100 opacity-80 brightness-75 saturate-150 contrast-75"
          />
        </Link>
      </div>
    </main>
  );
}
