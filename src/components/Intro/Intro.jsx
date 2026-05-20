import  { useEffect, useState } from 'react';
import styles from './Intro.module.css';

export default function Intro({ onComplete }) {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Tempo para a barra encher e começar o fade-out (2 segundos)
    const timerFade = setTimeout(() => {
      setFadeOut(true);
    }, 2000);

    // Tempo total antes do componente sumir completamente do DOM (2.5 segundos)
    const timerComplete = setTimeout(() => {
      if (onComplete) onComplete();
    }, 2500);

    return () => {
      clearTimeout(timerFade);
      clearTimeout(timerComplete);
    };
  }, [onComplete]);

  return (
    <div className={`${styles.introContainer} ${fadeOut ? styles.fadeOut : ''}`}>
      <div className={styles.content}>
        <h1 className={styles.title}>
          Bem-<span className={styles.highlight}>vindo</span>
        </h1>
        <h1 className={styles.title}>
          Ao meu-<span className={styles.highlight}>portfólio</span>
        </h1>
        <div className={styles.progressBarContainer}>
          <div className={styles.progressBar}></div>
        </div>
      </div>
    </div>
  );
}