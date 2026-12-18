import { Suspense } from "react";
import EvidenceBoard from "./evidence-board/evidenceBoard";
import styles from "./evidence-board/evidenceBoard.module.css";

export default function CluesPage() {
    return (
        <Suspense fallback={
            <div className={styles["clues-page"]}>
                <div className={styles["loading-panel"]}>
                    <h1>Investigation Clues</h1>
                    <p>Retrieving evidence and artwork records...</p>
                </div>
            </div>
        }>
            <EvidenceBoard />
        </Suspense>
    );
}
