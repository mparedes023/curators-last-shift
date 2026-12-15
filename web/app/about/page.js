import Link from "next/link";
import styles from "./about.module.css";

const creators = [
    {
        name: "Stanley Nguyen",
        username: "stanng66",
        initials: "SN",
        role: "Backend & Deployment",
        description: "Worked on authentication, database integration, application infrastructure and backend deployment."
    },
    {
        name: "Melissa Paredes",
        username: "mparedes023",
        initials: "MP",
        role: "Frontend & User Experience",
        description: "Worked on character profiles, notebook functionality, interface design and frontend deployment."
    },
    {
        name: "Eton Miller",
        username: "codenoob1738",
        initials: "EM",
        role: "Full-Stack Development",
        description: "Worked on clue management, artwork integration, the investigation dashboard, authentication and API testing."
    }
];

export default function AboutPage() {
    return (
        <section className={`home-container ${styles.aboutPage}`}>

            <div className="home-topline">
                <span>CASE FILE No. 008</span>
                <span>DEVELOPMENT PERSONNEL</span>
            </div>

            <div className={`home-content ${styles.aboutContent}`}>

                <div className={styles.stamp}>
                    DECLASSIFIED
                </div>

                <h1 className={styles.title}>
                    About the Creators
                </h1>

                <p className={styles.subtitle}>
                    THE TEAM BEHIND THE MYSTERY
                </p>

                <p className={styles.introduction}>
                    Behind every mystery is a team of creators.
                    Meet the developers responsible for bringing
                    The Curator&apos;s Last Shift to life.
                </p>

                <div className={styles.creatorGrid}>
                    {creators.map((creator) => (
                        <article
                            key={creator.username}
                            className={styles.creatorCard}
                        >
                            <div className={styles.avatar}>
                                {creator.initials}
                            </div>

                            <p className={styles.profileLabel}>
                                DEVELOPER PROFILE
                            </p>

                            <h2>{creator.name}</h2>

                            <p className={styles.role}>
                                {creator.role}
                            </p>

                            <p className={styles.description}>
                                {creator.description}
                            </p>

                            <a
                                href={`https://github.com/${creator.username}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.githubLink}
                            >
                                @{creator.username}
                            </a>
                        </article>
                    ))}
                </div>

                <div className={styles.projectInfo}>
                    <h3>Humber Polytechnic</h3>
                    <p>Computer Programming</p>
                    <p>CPAN 212 — Modern Web Technologies</p>
                    <p>Group 8</p>
                </div>

                <Link href="/" className={styles.backLink}>
                    ← Back to Home
                </Link>

            </div>

            <footer className={`home-footer ${styles.aboutFooter}`}>
                <span>Every mystery has a story.</span>
                <span>THIS IS OURS.</span>
            </footer>

        </section>
    );
}