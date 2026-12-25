/**
 * Customer reviews shown in the home page slideshow.
 * Copy each one word for word from Google, with the name shown there.
 * The slideshow stays hidden while this list is empty.
 */
export type Review = { name: string; text: string; stars: 1 | 2 | 3 | 4 | 5; when?: string };

export const reviews: Review[] = [
  {
    name: "gena alanis",
    stars: 5,
    text: "Upper edge chimney sweeping services were AWESOME❤️❤️ I called late Wednesday night after my wood stove pipe malfunctioned. I was schedule the next day at 5pm but Nick called at 1230 and said he was on his way over. We arrived at the same time. NICK was so sweet and professional❤️❤️Nick you're a lifesaver!!",
  },
  {
    name: "Sasha Carrillo",
    stars: 5,
    text: "Nik did and exceptional job today. Helped and fixed our needs in a timely manner, as well as giving us tips and advice on what to do. We now have a warm home thanks to Nik.",
  },
  {
    name: "Richard Felter",
    stars: 5,
    text: "Highly recommend them, they do good work showed up on time..you will not be disappointed. Good people to work with.",
  },
];
