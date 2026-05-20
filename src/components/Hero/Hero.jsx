import styles from './Hero.module.css';
import fotoGustavo from '../../assets/gustavo.png';

export default function Hero() {
  return (
    <section id="hero" className={styles.heroContainer}>
      <div className={styles.content}>
        <h1 className={styles.title}>
          Olá, eu sou <span className={styles.highlight}>Gustavo Alves</span>
        </h1>
        
        {/* Efeito de digitação visual da referência */}
        <div className={styles.typingContainer}>
          <span className={styles.typingText}>Desenvolvedor FullStack</span>
          <span className={styles.cursor}>|</span>
        </div>

        <p className={styles.description}>
          Desenvolvedor Fullstack com experiência em desenvolvimento de aplicações web e mobile, 
          além de alta proficiência em Design Gráfico e Audiovisual. Entre em contato para saber mais.
        </p>

        <div className={styles.socials}>
          <a href="#" className={styles.iconLink}>GH</a>
          <a href="#" className={styles.iconLink}>LK</a>
        </div>

        <button className={styles.ctaButton}>Contato</button>
      </div>

      <div className={styles.imageContainer}>
        <img src={fotoGustavo} alt="Gustavo Alves" className={styles.profileImg} />
      </div>
    </section>
  );
}