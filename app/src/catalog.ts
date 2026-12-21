export const rooms = ["All", "Living Room", "Bedroom", "Dining"] as const;
export type Room = (typeof rooms)[number];
export const sorts = [
  "Featured",
  "Lowest price",
  "Highest price",
  "Best rated",
] as const;
export type Filters = {
  sort: (typeof sorts)[number];
  budget: number;
  query: string;
  room: Room;
};
export const defaults: Filters = {
  sort: "Featured",
  budget: 0,
  query: "",
  room: "All",
};
function piece(
  id: string,
  room: Room,
  name: string,
  dollars: number,
  rating: number,
  reviews: number,
  finish: string,
  dimensions: string,
  description: string,
) {
  return {
    id,
    room,
    name,
    cents: dollars * 100,
    rating,
    reviews,
    finish,
    dimensions,
    description,
  };
}
export const products = [
  piece(
    "moss",
    "Living Room",
    "Moss Lounge Chair",
    429,
    4.9,
    128,
    "Olive chenille",
    "83 × 85 × 74 cm",
    "A low seat for long afternoons. The curved back wraps into soft arms, with a deep cushion you can sink into.",
  ),
  piece(
    "reed",
    "Living Room",
    "Reed Coffee Table",
    349,
    4.8,
    94,
    "Oiled walnut",
    "90 × 90 × 36 cm",
    "A round top floats above a fluted base. The soft edge leaves an easy path around the sofa.",
  ),
  piece(
    "lune",
    "Living Room",
    "Lune Sofa",
    1299,
    4.9,
    76,
    "Ivory bouclé",
    "185 × 92 × 73 cm",
    "Two generous seats in a single curved silhouette. A fine looped weave gives the ivory upholstery its texture.",
  ),
  piece(
    "cove",
    "Living Room",
    "Cove Sideboard",
    829,
    4.7,
    62,
    "Walnut & cane",
    "158 × 42 × 69 cm",
    "Woven fronts soften the solid walnut frame. Adjustable shelves make space for records, ceramics and books.",
  ),
  piece(
    "alma",
    "Dining",
    "Alma Dining Chair",
    219,
    4.9,
    103,
    "Oak & paper cord",
    "54 × 50 × 78 cm",
    "A continuous curved rail supports your back. The woven seat has a slight give, just right for a long dinner.",
  ),
  piece(
    "sora",
    "Dining",
    "Sora Dining Table",
    949,
    4.8,
    56,
    "Natural oak",
    "180 × 94 × 75 cm",
    "An oval table with two broad legs and room for six. The grain runs the length of the softly rounded top.",
  ),
  piece(
    "dawn",
    "Bedroom",
    "Dawn Bed",
    1149,
    4.9,
    112,
    "Honey oak",
    "164 × 210 × 102 cm",
    "A broad oak headboard frames a 160 × 200 cm mattress. Slatted base included. Mattress and linens sold separately.",
  ),
  piece(
    "wren",
    "Bedroom",
    "Wren Nightstand",
    269,
    4.7,
    39,
    "Smoked walnut",
    "48 × 40 × 53 cm",
    "Two quiet drawers hold a book, glasses and bedside essentials. Recessed pulls keep the front free of hardware.",
  ),
  piece(
    "clay",
    "Bedroom",
    "Clay Table Lamp",
    119,
    4.8,
    45,
    "Terracotta & linen",
    "34 × 34 × 51 cm",
    "Light filters through a tapered linen shade and warms the unglazed ceramic base. Fits one E27 bulb.",
  ),
  piece(
    "fern",
    "Living Room",
    "Fern Armchair",
    549,
    4.9,
    85,
    "Cream bouclé & walnut",
    "79 × 82 × 73 cm",
    "A sculpted walnut frame supports a soft, open seat. Pull it close to a sunny window with a book and a cup of tea.",
  ),
];
export type Product = (typeof products)[number];
export const byId = (id: string) => products.find((p) => p.id === id);
export function browse({ room, budget, sort, query }: Filters) {
  return products
    .filter(
      (p) =>
        (room === "All" || p.room === room) &&
        (!budget || p.cents <= budget) &&
        query
          .trim()
          .toLowerCase()
          .split(/\s+/)
          .every((term) =>
            [p.name, p.room, p.finish].join(" ").toLowerCase().includes(term),
          ),
    )
    .sort((a, b) =>
      sort === "Best rated"
        ? b.rating - a.rating
        : sort === "Highest price"
          ? b.cents - a.cents
          : sort === "Lowest price"
            ? a.cents - b.cents
            : 0,
    );
}
export function money(cents: number) {
  return (
    "$" +
    Math.floor(cents / 100).toLocaleString("en-US") +
    (cents % 100 ? "." + String(cents % 100).padStart(2, "0") : "")
  );
}
