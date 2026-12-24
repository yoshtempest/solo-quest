import { getItem, type Bonus, type Equipment, type Item, type Slot } from "@/core/constants/items";
import { getBuyPrice, getSellPrice } from "@/core/utils/shop";
import { rollDrop } from "@/core/utils/drop";
import { canUpgrade, getUpgradeCost, upgradeBonus } from "@/core/utils/upgrade";
import { usePersistentState } from "@/hooks/usePersistentState";

/** Quantidade de cada item, por id. */
type Inventory = Record<string, number>;
type Equipped = Partial<Record<Slot, string>>;

export function useInventory() {
  const [inventory, setInventory] = usePersistentState<Inventory>("inventory", {});
  const [equipped, setEquipped] = usePersistentState<Equipped>("equipped", {});
  /** Nível de melhoria de cada equipamento, por id. */
  const [upgrades, setUpgrades] = usePersistentState<Record<string, number>>("upgrades", {});

  const [coins, setCoins] = usePersistentState("coins", 0);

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

  /** Gasta cópias repetidas para subir o nível do equipamento. */
  function upgradeItem(id: string) {
    const level = upgrades[id] ?? 0;
    if (!canUpgrade(inventory[id] ?? 0, level)) return;
    changeAmount(id, -(getUpgradeCost(level) ?? 0));
    setUpgrades(prev => ({ ...prev, [id]: level + 1 }));
  }

  const earnCoins = (amount: number) => setCoins(prev => prev + amount);

  /** Vende uma cópia repetida; a última sempre fica. */
  function sellItem(id: string) {
    const item = getItem(id);
    if (!item || (inventory[id] ?? 0) < 2) return;
    changeAmount(id, -1);
    earnCoins(getSellPrice(item));
  }

  function buyItem(id: string) {
    const item = getItem(id);
    if (!item || coins < getBuyPrice(item)) return;
    changeAmount(id, 1);
    earnCoins(-getBuyPrice(item));
  }

  const equipmentBonus: Required<Bonus> = { maxHp: 0, defense: 0, crit: 0, dodge: 0 };
  for (const id of Object.values(equipped)) {
    const item = id ? getItem(id) : undefined;
    if (!item || !("bonus" in item)) continue;
    const bonus = upgradeBonus(item.bonus, upgrades[item.id] ?? 0);
    equipmentBonus.maxHp += bonus.maxHp ?? 0;
    equipmentBonus.defense += bonus.defense ?? 0;
    equipmentBonus.crit += bonus.crit ?? 0;
    equipmentBonus.dodge += bonus.dodge ?? 0;
  }

  return {
    inventory, equipped, upgrades, equipmentBonus, coins, earnCoins, sellItem, buyItem,
    lootEnemy, toggleEquip, consumeItem, upgradeItem,
  };
}
