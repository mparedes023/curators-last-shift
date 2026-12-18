import Image from "next/image";
import styles from "./gallery.module.css";

export default function GalleryPage() {
    return (
        <section className={styles.galleryPage}>
            <div className={styles.topStamp}>
                MUSEUM MAP
            </div>

            <p className={styles.pageDescription}>
                Explore the museum's galleries, trace the movements of those inside, and uncover inconsistencies in their alibis.
            </p>

            <div className={styles.galleryCard}>
                <div className={styles.galleryList}>
                    <div className={styles.galleryContainer}>
                        <p>Gallery 107, Main Hall</p>
                        <p>Gallery 143, East Wing</p>
                        <p>Gallery 206, North Gallery</p>
                        <p>Gallery 272, West Wing</p>
                    </div>
                    <div className={styles.stampBadge}>
                        ARCHIVAL FLOORPLAN • WING B-2
                    </div> 
                </div>

                <div className={styles.mapContainer}>
                    <Image
                        src="/assets/map/museum-gallery-map.png"
                        alt="Museum map"
                        width={1200}
                        height={900}
                        loading="eager"
                    />
                </div>
            </div>
        </section>
    );
}