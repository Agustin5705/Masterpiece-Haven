import { AppDataSource } from "../config/dataSource";
import { Product } from "../entities/Product";
import { ProductRepository } from "../repositories/product.repository";

interface IProduct {
  name: string;
  price: number;
  description: string;
  image: string;
  categoryId: number;
  stock: number;
}

const productsToPreLoad: IProduct[] = [
  {
    name: "Death Dealer III",
    price: 199,
    description:
      "By Frank Frazzetta - A lone warrior stands motionless in the aftermath of carnage, his massive axe buried in the earth. Shrouded in shadow, the Death Dealer looms like a myth — faceless, unyielding. Bones drift through the murky swamp at his feet, remnants of the slain, while a crimson haze lingers in the sky. The silence is thick with violence, the stillness a threat yet to come.",
    image:
      "https://ik.imagekit.io/o9qjvzw7n/frank_frazetta_deathdealeriii.jpg_w=640?updatedAt=1746727297310",
    categoryId: 1,
    stock: 4,
  },
  {
    name: "Thor vs the Giant",
    price: 199,
    description:
      "By Boris Vallejo - High in the jagged mountains, beneath a sky bruised with storm, two titans face each other. Thor, god of thunder, stands resolute, Mjölnir crackling with unseen power. Before him, a towering giant roars defiance, arms raised to hurl a boulder vast as a house. The earth itself seems to hold its breath — moments before a battle that will shake the bones of the world.",
    image:
      "https://ik.imagekit.io/o9qjvzw7n/bor11.1a.jpg?updatedAt=1750354851081",
    categoryId: 2,
    stock: 2,
  },
  {
    name: "The Golden Mermaid",
    price: 299,
    description:
      "By Julie Bell - In the quiet depths where light barely dares to reach, she moves — a golden flash among the coral spires. Her crimson hair flows like fire underwater, her tail gleaming with molten gold. Graceful yet commanding, the mermaid glides with the effortless strength of a sea-born queen. The ocean bends to her presence, ancient and untamed.",
    image:
      "https://ik.imagekit.io/o9qjvzw7n/7013-39-2-745-Goldfish.webp?updatedAt=1750355109114",
    categoryId: 3,
    stock: 0,
  },
  {
    name: "Angelic Renewal",
    price: 99,
    description:
      "By Rebecca Guay - Amid a sky of drifting clouds and silent stars, an angel descends with quiet grace. Wings outstretched, staff in hand, he cradles a woman in a tender, eternal embrace. Light radiates gently from their union — not blinding, but warm, like the first breath after sorrow. In his presence, the heavens whisper of peace, and the soul remembers it is never alone.",
    image:
      "https://ik.imagekit.io/o9qjvzw7n/images_q=tbn:ANd9GcQ8lpWN39PYPyBHmBk8HN7jgGAiVdau24tdQA&s?updatedAt=1750355372118",
    categoryId: 4,
    stock: 9,
  },
  {
    name: "Eowyn and the Lord of the Nazgul",
    price: 249,
    description:
      "By Donato Giancola - On a battlefield strewn with ruin, Éowyn stands defiant — wounded, yet unbowed — before the faceless terror of the Witch-king. The fallen white steed of Théoden lies over the kings broken body, and the severed head of the fell beast smolders nearby. The Witch-king looms, his black crown hovering above empty air, his presence a void of malice.",
    image:
      "https://ik.imagekit.io/o9qjvzw7n/images_q=tbn:ANd9GcREAs9nzZSRwL6KalNpY1rN0KwNJRXfs-nyZA&s?updatedAt=1750355556079",
    categoryId: 5,
    stock: 5,
  },
  {
    name: "He-Man and the Masters of the Universe",
    price: 199,
    description:
      "By Ken Kelly - Amid a storm-charged sky, He-Man raises his blade to the heavens — lightning crashes down, forging light and power in one blinding instant. At his side, the great battle cat snarls, muscles coiled beneath emerald fur. Behind them rises Castle Grayskull, ancient and unknowable, its secrets pulsing in the stone. By the power of Grayskull, I have the Power!.",
    image:
      "https://ik.imagekit.io/o9qjvzw7n/d7feq8y-fb1dc360-63a0-4fef-b78b-551324c12983.jpg_token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiJcL2ZcLzM1YmVlMzJjLTNkNjItNDAwYy1hZjZmLWNiOTJmN2EzZTQxNFwvZDdmZXE4eS1mYjFkYzM2MC02M2EwLTRmZWYtYjc4Yi01NTEzMjRjMTI5ODMuanBnIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.cM_ZEkmgtKop9Bg5ogCqt8owQLDTTCI_8wAKitHfi8Y?updatedAt=1750355812578",
    categoryId: 6,
    stock: 3,
  },
  {
    name: "Stranded",
    price: 99,
    description:
      "By Frank Frazzetta - Beneath twin moons and a sky the color of rust, a weary nomad stumbles across the dunes — beard thick with dust, eyes hollow with distance. Around him move three cyclopean beings, alien yet oddly gentle, their single eyes watching him with quiet curiosity. Though the world is harsh and foreign, a fragile bond forms in the silence. He is lost, but not alone.",
    image:
      "https://ik.imagekit.io/o9qjvzw7n/stranded-frank-frazetta.jpg?updatedAt=1750505437549",
    categoryId: 1,
    stock: 0,
  },
  {
    name: "Red Sonja and the Vision of the Witch",
    price: 199,
    description:
      "By Boris Vallejo - Kneeling among the jagged peaks, Red Sonja steadies her breath, her flame-red hair whipping in the mountain wind. Blood stains her blade, but it is not battle that holds her now — it is the vision. Rising before her in a swirl of unreal color, the face of a witch takes shape, twisted and cruel, hovering like a curse torn from the veil. The mountains fall silent, as if fearing what only she can see.",
    image:
      "https://ik.imagekit.io/o9qjvzw7n/images_q=tbn:ANd9GcSvrWzpVEGCe8OTHD54oj8Yt7u5BYwzS7nhRQ&s?updatedAt=1750505508265",
    categoryId: 2,
    stock: 5,
  },
  {
    name: "The Rise of the Phoenix",
    price: 299,
    description:
      "By Julie Bell - She floats above the void, wrapped in fire not born of any world. Jean Grey, reborn as the Phoenix, radiates power beyond comprehension — her eyes twin stars of destiny, her hair a living flame unraveling through space. The gold and red of her suit gleam like prophecy fulfilled, and all creation seems to tremble at her awakening. This is not ascension. This is rebirth through fire.",
    image:
      "https://ik.imagekit.io/o9qjvzw7n/1254800-bellj2.jpg?updatedAt=1750505722186",
    categoryId: 3,
    stock: 2,
  },
  {
    name: "Blessing of Gaea",
    price: 99,
    description:
      "By Rebecca Guay - In the heart of an ancient forest, a lone knight kneels, his sword grounded before him in silent prayer. His blue cloak spills across the mossy earth, a banner of humility. Upon it rests a forest nymph, serene and radiant, her eyes closed, a soft smile blooming like spring. Her presence is the breath of the woods — gentle, timeless, divine. In this stillness, Gaea whispers her blessing.",
    image:
      "https://ik.imagekit.io/o9qjvzw7n/5067-gaea-s-blessing.jpg?updatedAt=1750505972706",
    categoryId: 4,
    stock: 4,
  },
  {
    name: "Dragon Hoard",
    price: 199,
    description:
      "By Donato Giancola - Coiled atop a mountain of gold, the great dragon lies in decadent wait and in triumph. Smaugs eyes gleam with cunning, his head held high in regal disdain as his claws trail possessively across jeweled relics and ancient crowns. The treasure glows beneath him like stolen starlight, and in the silence of the cavern, his breath rumbles with the satisfaction of greed made flesh.",
    image:
      "https://ik.imagekit.io/o9qjvzw7n/Middle-Earth_Hobbit_Smaug_Donato_Giancola_Art_01.jpg?updatedAt=1750506314457",
    categoryId: 5,
    stock: 2,
  },
  {
    name: "King Arthur and Lady Guinevere",
    price: 249,
    description:
      "By Ken Kelly - Beneath a twilight sky heavy with legend, King Arthur stands in solemn grace — Excalibur in hand, its blade touching the earth like a vow. At his side, Lady Guinevere gazes forward, poised and radiant, her presence as regal as it is fragile. Together they embody a kingdom's glory and its sorrow, bound by love, duty, and the weight of destiny.",
    image:
      "https://ik.imagekit.io/o9qjvzw7n/GMcaQILXcAAGJvy.jpg:large?updatedAt=1750506628895",
    categoryId: 6,
    stock: 8,
  },
  {
    name: "The Sea Witch",
    price: 249,
    description:
      "By Frank Frazzetta - Amid a raging storm, she stands alone upon a jagged rock — unmoved, untouched. Wind howls, waves crash, lightning splits the sky, but her gaze is calm, commanding. The sea bends to her will like a beast tamed. Cloaked in salt and sorcery, the Sea Witch holds the stolen breath of gods in her hands, and the ocean answers only to her.",
    image:
      "https://ik.imagekit.io/o9qjvzw7n/images_q=tbn:ANd9GcQRvPyqS5aWCXBQxcMjMwXi5s2hhHVv35iNLoLbwp3ahf_ozMZoTlK0UiNnoxURjfPQ7q4?updatedAt=1750594445732",
    categoryId: 1,
    stock: 2,
  },
  {
    name: "Stallions in the Sky",
    price: 149,
    description:
      "By Boris Vallejo - She sits atop the bleached skull of a long-dead titan, the bones of forgotten warships strewn across the sky. At her side hovers a metallic sphere — silent, watchful, ancient. Above them, three unicorns gallop across the clouds, their hooves stirring thunder, their manes streaked with starlight. The wind hums with magic and memory. She does not speak — she reigns.",
    image:
      "https://ik.imagekit.io/o9qjvzw7n/images_q=tbn:ANd9GcQxsycBzNEXPFY9xHj3Cw4DNiY7JiJsAUAtig&s?updatedAt=1750595105220",
    categoryId: 2,
    stock: 7,
  },
  {
    name: "Serenity",
    price: 149,
    description:
      "By Julie Bell - Barefoot upon sacred stone, she stands — muscle and poise forged into living sculpture. Her gaze is unshaken, her breath steady. Behind her, a white stallion watches in quiet reverence, knowing her strength needs no armor. Before her, two monstrous serpents rise with fangs bared, hissing defiance. But they do not strike. They dare. And even daring is futile.",
    image:
      "https://ik.imagekit.io/o9qjvzw7n/images_q=tbn:ANd9GcS1cpNl_rIgk3iJGLEp00stWpmqrGLYQq4MOw&s?updatedAt=1750595236397",
    categoryId: 3,
    stock: 1,
  },
  {
    name: "Dreams of Home",
    price: 199,
    description:
      "By Rebecca Guay - A vast plain stretches beneath a sky of soft blue and drifting cotton clouds. At its heart stands a solitary tree — wide, weathered, and full of quiet strength. Its leaves dance gently in the wind, whispering stories only the earth remembers. There is no battle here, no flame, no fury. Only stillness. Only peace. In this place, the soul exhales. All is well.",
    image:
      "https://ik.imagekit.io/o9qjvzw7n/rebeccaguay_plainscommander16.jpg_w=584?updatedAt=1750595616880",
    categoryId: 4,
    stock: 0,
  },
  {
    name: "A Dream of Peace",
    price: 99,
    description:
      "By Donato Giancola - Through the heart of battle she rides — calm, radiant, unarmed. Upon a white steed, her presence parts the storm of war like sunlight through mist. Savage warriors kneel as she passes, and twin dragons — one black as night, the other white as starlight — halt mid-strike, wings still. Armies of light and shadow lower their blades, watching in awe. With a simple gesture, she bids the wild ones rise. In her silence echoes something greater than victory: a dream of peace.",
    image:
      "https://ik.imagekit.io/o9qjvzw7n/images_q=tbn:ANd9GcT7QWPJW-QtvZMJdEIDqRYfmEb_QpsIVmTweQ&s?updatedAt=1750596612192",
    categoryId: 5,
    stock: 5,
  },
  {
    name: "The Amazon Champion",
    price: 399,
    description:
      "By Ken Kelly - She stands tall beneath the sun, every line of her form carved in strength and grace. In one hand, she holds a sword — its tip resting lightly on the earth, gleaming like a promise. Her gaze is steady, unflinching. This is not a warning. It is an invitation — and a challenge. To face her is to face the storm in stillness.",
    image:
      "https://ik.imagekit.io/o9qjvzw7n/mdj_ken-kelly_SW.jpg?updatedAt=1750596276838",
    categoryId: 6,
    stock: 0,
  },
];

export const preLoadProducts = async () => {
  const products = await ProductRepository.find();
  if (!products.length)
    await AppDataSource.createQueryBuilder()
      .insert()
      .into(Product)
      .values(productsToPreLoad)
      .execute();
  console.log("Products preloaded");
};
