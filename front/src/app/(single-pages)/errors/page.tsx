import Image from "next/image";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100 text-center">
      <h1 className="text-4xl font-bold mb-4">404 - Your Page Was Not Found</h1>
      <Image
        src="https://ik.imagekit.io/o9qjvzw7n/maxresdefault.jpg?updatedAt=1746738471246"
        alt="Bob Ross"
        width={400}
        height={400}
      />
      <p className="text-xl mb-4">
        We dont make mistakes, we have happy accidents.
      </p>
    </div>
  );
}
