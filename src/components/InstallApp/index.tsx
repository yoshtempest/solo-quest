import { useSyncExternalStore } from "react";
import { Download } from "lucide-react";
import { canInstall, installApp, needsManualInstall, subscribeInstall } from "@/services/install";

export default function InstallApp() {
    const installable = useSyncExternalStore(subscribeInstall, canInstall);

    if (installable) {
        return (
            <button onClick={installApp}>
                <div className="rowContainer">
                    <Download />
                    Instalar aplicativo
                </div>
            </button>
        );
    }

    if (needsManualInstall()) {
        return (
            <h4 className="textCenter">
                Para instalar: toque em Compartilhar e depois em "Adicionar à Tela de Início"
            </h4>
        );
    }

    return null;
}
