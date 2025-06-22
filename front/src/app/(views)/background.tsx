import Image from "next/image";

export default function Background() {
  return (
    <div className="fixed w-screen h-screen bg-night overflow-hidden -z-10">
      <div className="absolute w-full h-full animate-starsFadeA inset-0">
        <Image
          src="https://ik.imagekit.io/o9qjvzw7n/SkyStarsPatternPNG.png?updatedAt=1747051154733"
          alt="Stars"
          fill
          className="w-full h-full object-cover"
        />
      </div>

      <div className="absolute w-full h-full animate-starsFadeB inset-0">
        <Image
          src="https://ik.imagekit.io/o9qjvzw7n/SkyStarsPatternPNGreverse.png?updatedAt=1747051721941"
          alt="Stars"
          fill
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}
