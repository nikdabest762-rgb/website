/**
 * Customer reviews shown in the home page slideshow.
 * Copy each one word for word from Google, with the name shown there.
 * The slideshow stays hidden while this list is empty.
 */
export type Review = { name: string; text: string; stars: 1 | 2 | 3 | 4 | 5; when?: string };

export const reviews: Review[] = [];
