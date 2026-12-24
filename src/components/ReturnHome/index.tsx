import { SquareArrowLeft } from "lucide-react";
import { useNavigate } from 'react-router';
import ROUTES from "@/core/constants/routes";
import styles from "./styles.module.css"

export default function ReturnHome() {
    const navigate = useNavigate();
    return (
        <button className="iconButton" aria-label="Voltar para a Home" onClick={() => navigate(ROUTES.home)}>
            <SquareArrowLeft className={styles.icon} />
        </button>
    )
};
