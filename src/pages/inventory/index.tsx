import type { CSSProperties } from "react";
import { useNavigate } from "react-router";
import { Coins, Hammer } from "lucide-react";
import ReturnHome from "@/components/ReturnHome";
import { getItem, ITEMS, RARITY_COLOR, SLOTS, type Bonus, type Item } from "@/core/constants/items";
import ROUTES from "@/core/constants/routes";
import { canUpgrade, getUpgradeCost, upgradeBonus } from "@/core/utils/upgrade";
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
    const { inventory, equipped, upgrades, toggleEquip, upgradeItem, combat } = usePlayer();
    const navigate = useNavigate();
    const owned = ITEMS.filter(item => inventory[item.id] > 0);

    return (
        <div className="page">
            <div className="rowContainer">
                <ReturnHome />
                <h2>Inventário</h2>
                <button className={styles.shop} onClick={() => navigate(ROUTES.shop)}>
                    <Coins size={18} /> Loja
                </button>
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
                <div className={styles.itemsHeader}>
                    <h3>Itens</h3>
                    <small className={styles.hint}>
                        <Hammer size={14} /> Cópias repetidas melhoram o equipamento, até o nível +5
                    </small>
                </div>
                <div className={styles.items}>
                {owned.length === 0 && (
                    <h4>Sua mochila está vazia. Derrote inimigos para conseguir itens.</h4>
                )}
                {owned.map(item => {
                    const Icon = item.icon;
                    const isEquipped = "slot" in item && equipped[item.slot] === item.id;
                    const amount = inventory[item.id];
                    const level = "slot" in item ? upgrades[item.id] ?? 0 : 0;
                    const cost = getUpgradeCost(level);
                    return (
                        <div key={item.id} className={styles.item} style={rarityStyle(item)}>
                            <Icon size={36} className={styles.itemIcon} />
                            <div className={styles.itemText}>
                                <strong>
                                    {item.name}{level > 0 && ` +${level}`}
                                </strong>
                                <small className={styles.rarity}>
                                    {item.rarity}{"slot" in item && ` · ${item.slot}`}{amount > 1 && ` · x${amount}`}
                                </small>
                                <small>
                                    {"heal" in item
                                        ? `Recupera ${item.heal}% da vida durante a luta`
                                        : describeBonus(upgradeBonus(item.bonus, level))}
                                </small>
                            </div>
                            {"slot" in item && (
                                <button className={styles.equip} onClick={() => toggleEquip(item)}>
                                    {isEquipped ? "Retirar" : "Equipar"}
                                </button>
                            )}
                            {"slot" in item && amount > 1 && cost !== null && (
                                <button
                                    className={styles.upgrade}
                                    disabled={!canUpgrade(amount, level)}
                                    aria-label={`Melhorar ${item.name} para +${level + 1}: gasta ${cost} ${cost === 1 ? "cópia" : "cópias"}`}
                                    title={`Gasta ${cost} ${cost === 1 ? "cópia" : "cópias"}`}
                                    onClick={() => upgradeItem(item.id)}
                                >
                                    <Hammer size={16} /> <span>{amount - 1}/{cost}</span>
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
