import type { CSSProperties } from "react";
import ReturnHome from "@/components/ReturnHome";
import { getItem, ITEMS, RARITY_COLOR, SLOTS, type Bonus, type Item } from "@/core/constants/items";
import { usePlayer } from "@/hooks/usePlayer";
import styles from "./styles.module.css";

function describeBonus({ maxHp, defense, crit, dodge }: Bonus) {
    return [
        maxHp && `+${maxHp} vida`,
        defense && `+${defense} defesa`,
        crit && `+${crit}% crítico`,
        dodge && `+${dodge}% esquiva`,
    ].filter(Boolean).join(", ");
}

const rarityStyle = (item: Item) => ({ "--rarity": RARITY_COLOR[item.rarity] }) as CSSProperties;

export default function InventoryPage() {
    const { inventory, equipped, toggleEquip, combat } = usePlayer();
    const owned = ITEMS.filter(item => inventory[item.id] > 0);

    return (
        <div className="page">
            <div className="rowContainer">
                <ReturnHome />
                <h2>Inventário</h2>
            </div>

            <div className={styles.layout}>
            <section className={styles.section}>
                <h3>Equipamentos</h3>
                <div className={styles.slots}>
                    {SLOTS.map(slot => {
                        const item = getItem(equipped[slot] ?? "");
                        const Icon = item?.icon;
                        return (
                            <div
                                key={slot}
                                className={`${styles.slot} ${item ? styles.filled : ""}`}
                                style={item && rarityStyle(item)}
                            >
                                <div className={styles.slotIcon}>{Icon && <Icon size={32} />}</div>
                                <small>{slot}</small>
                            </div>
                        );
                    })}
                </div>
                <h4 className={styles.summary}>
                    Vida {combat.maxHp} · Defesa {combat.defense} · Crítico {combat.crit}% · Esquiva {combat.dodge}%
                </h4>
            </section>

            <section className={styles.section}>
                <h3>Itens</h3>
                <div className={styles.items}>
                {owned.length === 0 && (
                    <h4>Sua mochila está vazia. Derrote inimigos para conseguir itens.</h4>
                )}
                {owned.map(item => {
                    const Icon = item.icon;
                    const isEquipped = "slot" in item && equipped[item.slot] === item.id;
                    return (
                        <div key={item.id} className={styles.item} style={rarityStyle(item)}>
                            <Icon size={36} className={styles.itemIcon} />
                            <div className={styles.itemText}>
                                <strong>{item.name} {inventory[item.id] > 1 && `x${inventory[item.id]}`}</strong>
                                <small className={styles.rarity}>
                                    {item.rarity}{"slot" in item && ` · ${item.slot}`}
                                </small>
                                <small>
                                    {"heal" in item
                                        ? `Recupera ${item.heal}% da vida durante a luta`
                                        : describeBonus(item.bonus)}
                                </small>
                            </div>
                            {"slot" in item && (
                                <button className={styles.equip} onClick={() => toggleEquip(item)}>
                                    {isEquipped ? "Retirar" : "Equipar"}
                                </button>
                            )}
                        </div>
                    );
                })}
                </div>
            </section>
            </div>
        </div>
    );
}
