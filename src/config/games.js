export const games = {
  orbitalWarfare: {
    id: "orbital-warfare",
    name: "Orbital Warfare",
    url: "https://orbital-warfare.jamesplant.me/",
    page: "/games/orbital-warfare",
  },
  lastBlossom: {
    id: "the-last-blossom",
    name: "The Last Blossom",
    url: "https://the-last-blossom.jamesplant.me/",
  },
  drive: {
    id: "drive",
    name: "DRIVE",
    url: "https://drive.jamesplant.me/",
  },
};

export const orbitalMapUrl = (seed) =>
  `${games.orbitalWarfare.url}?seed=${seed}`;
