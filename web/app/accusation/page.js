'use client';
import characters from '../characters/characterData.js';
import styles from './accusation.module.css';
import { useState } from 'react';
export default function AccusationCard() {
    const [selectedCharacter, setSelectedCharacter] = useState(null);
    const [gameOver, setGameOver] = useState(false);
    const [isCorrect, setIsCorrect] = useState(false);
    const murderer = 'Julian Croft';

    const handleAccusation = () => {
        if (!selectedCharacter) return;
        const correct = selectedCharacter.name === murderer;

        setIsCorrect(correct);
        setGameOver(true);
    };
    return (
        <div className={styles.backgroundPage}>

        {!gameOver ? (
        <>
        <div className={styles.topStamp}>
            CASE FILE NO. 008 • SUSPECT LINEUP
        </div>


        <div className={styles.employeeBadgeContainer}>
            {characters.filter((character) => character.characterID !== 1).map((character)=>(

                <button
                    key={character.characterID}
                    type="button"

                    // highlights the badge if this character is selected
                    className={`${styles.employeeBadge} ${
                        selectedCharacter?.characterID === character.characterID
                            ? styles.selectedBadge
                            : ''
                        }`}

                    onClick={() => setSelectedCharacter(character)}
                >
                    <div className={styles.badgeHeader} style={{ backgroundColor: character.borderColor }} ></div>

                    <div className={styles.imageContainer}>
                        <img
                            src={character.image}
                            alt={character.name}
                            className={styles.badgeImage}
                            
                        />
                    </div>
                    <div className={styles.museumLogo}></div>
                    <div className={styles.name}>
                        {character.name}
                    </div>

                    <div className={styles.employeeID}>
                        ID: {character.employeeID}
                    </div>



                    <div className={styles.jobTitle} style={{ backgroundColor: character.borderColor }}>
                        {character.jobTitle}
                    </div>
                    <div className={styles.badgeFooter}>
                        <div className={styles.barcode}></div>
                            <div className={styles.footerRight}>
                                <div className={styles.department}>
                                    DEPT: {character.department}
                                </div>
                                <div className={styles.exp}>EXP: 05 01 2028</div>
                            </div>
                    </div>
                    
                    </button>
                
            ))}
            <button
            

            type="button"
            className={styles.finalAccusationButton}
            onClick={handleAccusation}
            disabled={!selectedCharacter}
            >
                        ACCUSE
            </button>
        <div className={styles.bottomStamp}>
            CONFIDENTIAL • FINAL VERDICT
        </div>
        </div> 
        </>) : (<div className={styles.endingContainer}>
        <div className={styles.caseFile}>
            <div className={styles.caseHeader}>
                <span>GIVERNY POLICE DEPARTMENT • INTERNAL INVESTIGATION</span>
                <span>CASE FILE NO. 008</span>
            </div>

            <div className={styles.caseDivider}></div>

            <div className={styles.caseContent}>
                <p className={styles.caseLabel}>
                    FINAL INVESTIGATION REPORT
                </p>

                <h1 className={isCorrect ? styles.solvedTitle : styles.failedTitle}>
                    {isCorrect ? 'CASE SOLVED' : 'WRONG ACCUSATION'}
                </h1>

                <div className={styles.statusStamp}>
                    {isCorrect ? 'MYSTERY RESOLVED' : 'CASE UNRESOLVED'}
                </div>

                {isCorrect ? (
                    <p className={styles.endingStory}>
                        You correctly identified <strong>{murderer}</strong> as the murderer.

                        After years of working at the museum, Julian had watched its popularity steadily decline.
                        Visitor numbers were falling, funding was becoming harder to secure, and the museum was at risk of shutting down.

                        Desperate to save its reputation and secure its future, Bastien began investigating suspicious activity hidden within the museum's records.
                        What he uncovered threatened to expose years of secrets, including Julian Croft and his father's involvement in an illegal smuggling operation across Europe.

                        Fearing that Bastien would reveal the truth and destroy everything he had built, Julian silenced him before the records could come to light.

                        With the truth finally uncovered, the museum's darkest secret is no longer buried.
                    </p>
                ) : (
                    <p className={styles.endingStory}>
                        Your accusation against <strong>{selectedCharacter.name}</strong> was incorrect.

                        The evidence pointed in the wrong direction, allowing the real culprit to remain hidden.
                        Bastien Moreau's murder remains unsolved, and the secrets buried within the museum's records are still waiting to be uncovered.
                    </p>
                )}
            </div>

            <div className={styles.caseFooter}>
                <span>THE CURATOR'S LAST SHIFT</span>
                <span>{isCorrect ? 'INVESTIGATION CLOSED' : 'INVESTIGATION INCOMPLETE'}</span>
            </div>
        </div>
    </div>
    )}
                </div>
                
       
                    
               
    );
}