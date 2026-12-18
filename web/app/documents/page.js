'use client';
import {useState} from 'react';
import styles from './report.module.css';


export default function Documents(){

    // additional context for the game
    // array to store all case documents that are too big to be in the investigation dashboard
    const documents =[
        "/assets/clues/caseReport.png",
        "/assets/clues/ferryTicket2.png",
        "/assets/clues/accessLog.png",

    ];
    const [currentDocument,setCurrentDocument]=useState(0);


    function nextDocument() {
        setCurrentDocument((currentDocument + 1) % documents.length);
    }

    function previousDocument() {
        setCurrentDocument((currentDocument - 1 + documents.length) % documents.length);
    }
    return (
        <div className={styles.docContainer}>
            <div className={styles.topStamp}>
                CASE DOCUMENTS
            </div>
        <div className={styles.caseDocumentsContainer}>
            <div className={styles.leftArrow} onClick={previousDocument}> ← </div>
                <div className={`${styles.reportContainer} ${currentDocument === 0 ? styles.firstDocument : ''}`}>
                <img src={documents[currentDocument]} alt="Case document" />
            </div>   
            <div className={styles.rightArrow} onClick={nextDocument}> → </div>        
        </div>
        </div>
    )
}