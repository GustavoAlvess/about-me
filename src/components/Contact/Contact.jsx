import styles from './Contact.module.css';

export default function Contact() {
  return (
    <section id="contact" className={styles.contactSection}>
      <h2 className={styles.titleSection}>Vamos trabalhar <span>juntos?</span></h2>
      <p className={styles.subtitle}>Entre em contato preenchendo o formulário abaixo ou mande uma mensagem direta.</p>
      
      <form className={styles.formContainer} onSubmit={(e) => e.preventDefault()}>
        <div className={styles.inputGroup}>
          <input type="text" placeholder="Seu Nome" required />
          <input type="email" placeholder="Seu E-mail" required />
        </div>
        <input type="text" placeholder="Assunto" required />
        <textarea placeholder="Sua Mensagem..." rows="6" required></textarea>
        <button type="submit" className={styles.btnSubmit}>Enviar Mensagem</button>
      </form>
    </section>
  );
}