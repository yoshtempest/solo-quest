import type { Item, Rarity } from "@/core/constants/items";

const SELL_PRICE: Record<Rarity, number> = { comum: 10, raro: 25, épico: 60, lendário: 150 };

/** Comprar custa o triplo da venda: não dá para lucrar revendendo. */
export const getSellPrice = (item: Item) => SELL_PRICE[item.rarity];
export const getBuyPrice = (item: Item) => SELL_PRICE[item.rarity] * 3;
