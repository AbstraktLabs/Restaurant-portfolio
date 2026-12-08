// Every photo used outside the hero, keyed by name so site.ts can refer to them.
// Food photos are Pexels stock placeholders: swap the files in src/assets/stock
// for the restaurant's own photos and keep the same file names.
import courtyardGarden from "@/assets/courtyard-garden.jpg";
import courtyardHut from "@/assets/courtyard-hut.jpg";
import chiya from "@/assets/stock/chiya.jpg";
import chiyaCheers from "@/assets/stock/chiya-cheers.jpg";
import chiyaSun from "@/assets/stock/chiya-sun.jpg";
import chowmein from "@/assets/stock/chowmein.jpg";
import copperBowl from "@/assets/stock/copper-bowl.jpg";
import friedChicken from "@/assets/stock/fried-chicken.jpg";
import jholMomo from "@/assets/stock/jhol-momo.jpg";
import momoDark from "@/assets/stock/momo-dark.jpg";
import momoTop from "@/assets/stock/momo-top.jpg";
import sekuwa from "@/assets/stock/sekuwa.jpg";
import skewers from "@/assets/stock/skewers.jpg";

export const photos = {
  courtyardGarden,
  courtyardHut,
  chiya,
  chiyaCheers,
  chiyaSun,
  chowmein,
  copperBowl,
  friedChicken,
  jholMomo,
  momoDark,
  momoTop,
  sekuwa,
  skewers,
};

export type PhotoKey = keyof typeof photos;
