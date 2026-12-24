import type { Item } from "@/core/constants/items";
import { rollDrop } from "@/core/utils/drop";
import { usePersistentState } from "@/hooks/usePersistentState";

/** Quantidade de cada item, por id. */
type Inventory = Record<string, number>;

export function useInventory() {
  const [inventory, setInventory] = usePersistentState<Inventory>("inventory", {});

  function addItem(id: string) {
    setInventory(prev => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  }

  /** Sorteia o item deixado por um inimigo derrotado e já o guarda. */
  function lootEnemy(tier: number, guaranteed = false): Item | null {
    const item = rollDrop(tier, guaranteed);
    if (item) addItem(item.id);
    return item;
  }

  return { inventory, lootEnemy };
}
