import { RARITY_COLOR, type Item } from "@/core/constants/items";
import { usePopup } from "@/hooks/usePoppup";

/** Anuncia o item deixado pelo inimigo; épicos e lendários ganham comemoração. */
export function useLootNotice() {
  const { open } = usePopup();

  return (item: Item | null) => {
    if (!item) return;
    const isRare = item.rarity === "épico" || item.rarity === "lendário";
    open(
      `Item obtido: ${item.name} (${item.rarity})`,
      4,
      isRare ? { title: `Item ${item.rarity}!`, color: RARITY_COLOR[item.rarity] } : undefined
    );
  };
}
