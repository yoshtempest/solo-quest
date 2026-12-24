import type { CSSProperties, ReactNode } from "react";
import { useNavigate } from "react-router";
import { Coins, SquareArrowLeft } from "lucide-react";
import { ITEMS, POTIONS, RARITY_COLOR, type Item } from "@/core/constants/items";
import ROUTES from "@/core/constants/routes";
import { getBuyPrice, getSellPrice } from "@/core/utils/shop";
import { usePlayer } from "@/hooks/usePlayer";
import styles from "./styles.module.css";

export default function ShopPage() {
    const navigate = useNavigate();
    const { coins, inventory, buyItem, sellItem } = usePlayer();
    const repeated = ITEMS.filter(item => inventory[item.id] > 1);

    return (
        <div className="page">
            <div className="rowContainer">
                <button
                    className="iconButton"
                    aria-label="Voltar para o inventário"
                    onClick={() => navigate(ROUTES.inventory)}
                >
                    <SquareArrowLeft size={28} />
                </button>
                <h2>Loja</h2>
                <h3 className={styles.coins} aria-label={`${coins} moedas`} aria-live="polite">
                    <Coins size={20} /> {coins}
                </h3>
            </div>
            <div className={styles.layout}>
                <section className={styles.section}>
                    <h3>Comprar</h3>
                    {POTIONS.map(item => (
                        <Row key={item.id} item={item} detail={`Recupera ${item.heal}% da vida · você tem ${inventory[item.id] ?? 0}`}>
                            <button
                                className={styles.action}
                                disabled={coins < getBuyPrice(item)}
                                aria-label={`Comprar ${item.name} por ${getBuyPrice(item)} moedas`}
                                onClick={() => buyItem(item.id)}
                            >
                                <Coins size={16} /> {getBuyPrice(item)}
                            </button>
                        </Row>
                    ))}
                </section>
                <section className={styles.section}>
                    <h3>Vender repetidos</h3>
                    {repeated.length === 0 && (
                        <h4>Você não tem itens repetidos. Eles aparecem ao vencer mais lutas.</h4>
                    )}
                    <div className={styles.repeated}>
                        {repeated.map(item => (
                            <Row key={item.id} item={item} detail={`${item.rarity} · x${inventory[item.id]}`}>
                                <button
                                    className={styles.action}
                                    aria-label={`Vender ${item.name} por ${getSellPrice(item)} moedas`}
                                    onClick={() => sellItem(item.id)}
                                >
                                    <Coins size={16} /> +{getSellPrice(item)}
                                </button>
                            </Row>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}

function Row({ item, detail, children }: { item: Item; detail: string; children: ReactNode }) {
    return (
        <div className={styles.row} style={{ "--rarity": RARITY_COLOR[item.rarity] } as CSSProperties}>
            <item.icon size={26} className={styles.icon} />
            <div className={styles.text}>
                <strong>{item.name}</strong>
                <small>{detail}</small>
            </div>
            {children}
        </div>
    );
}
