import Image from "next/image";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center bg-deepBlack">
      <h1 className="text-4xl font-bold mb-4 text-snow animate-fadeText">
        404 - Your Page Was Not Found
      </h1>
      <Image
        src="https://ik.imagekit.io/o9qjvzw7n/maxresdefault.jpg?updatedAt=1746738471246"
        alt="Bob Ross"
        width={400}
        height={400}
        className="w-[450px] h-[250px] animate-fadeImage"
      />
      <p className="text-4xl mb-4 font-medieval font-bold text-snow animate-fadeSlide">
        We dont make mistakes, we have happy accidents.
      </p>
    </div>
  );
}
