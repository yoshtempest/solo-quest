import { getItem, type Bonus, type Equipment, type Item, type Slot } from "@/core/constants/items";
import { rollDrop } from "@/core/utils/drop";
import { usePersistentState } from "@/hooks/usePersistentState";

/** Quantidade de cada item, por id. */
type Inventory = Record<string, number>;
type Equipped = Partial<Record<Slot, string>>;

export function useInventory() {
  const [inventory, setInventory] = usePersistentState<Inventory>("inventory", {});
  const [equipped, setEquipped] = usePersistentState<Equipped>("equipped", {});

  function changeAmount(id: string, change: number) {
    setInventory(prev => ({ ...prev, [id]: Math.max((prev[id] ?? 0) + change, 0) }));
  }

  /** Sorteia o item deixado por um inimigo derrotado e já o guarda. */
  function lootEnemy(tier: number, guaranteed = false): Item | null {
    const item = rollDrop(tier, guaranteed);
    if (item) changeAmount(item.id, 1);
    return item;
  }

  /** Equipa o item no lugar do atual ou, se já estiver em uso, retira. */
  function toggleEquip(item: Equipment) {
    setEquipped(prev => ({
      ...prev,
      [item.slot]: prev[item.slot] === item.id ? undefined : item.id,
    }));
  }

  function consumeItem(id: string) {
    changeAmount(id, -1);
  }

  const equipmentBonus: Required<Bonus> = { maxHp: 0, defense: 0, crit: 0, dodge: 0 };
  for (const id of Object.values(equipped)) {
    const item = id ? getItem(id) : undefined;
    if (!item || !("bonus" in item)) continue;
    equipmentBonus.maxHp += item.bonus.maxHp ?? 0;
    equipmentBonus.defense += item.bonus.defense ?? 0;
    equipmentBonus.crit += item.bonus.crit ?? 0;
    equipmentBonus.dodge += item.bonus.dodge ?? 0;
  }

  return { inventory, equipped, equipmentBonus, lootEnemy, toggleEquip, consumeItem };
}
