export default function Background() {
  return (
    <div className="fixed w-screen h-screen bg-night overflow-hidden -z-10">
      {/* Capa de estrellas - Grupo 1 */}
      <div className="absolute w-full h-full animate-starsFadeA">
        <img
          src="https://ik.imagekit.io/o9qjvzw7n/SkyStarsPatternPNG.png?updatedAt=1747051154733"
          alt="Stars"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Capa de estrellas - Grupo 2 */}
      <div className="absolute w-full h-full animate-starsFadeB">
        <img
          src="https://ik.imagekit.io/o9qjvzw7n/SkyStarsPatternPNGreverse.png?updatedAt=1747051721941"
          alt="Stars"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}
