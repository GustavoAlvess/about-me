import styles from './Services.module.css';

export default function Services() {
  const listaServicos = [
    { id: 1, titulo: 'Desenvolvimento Web', desc: 'Criação de sites modernos, landing pages e aplicações web completas e responsivas.' },
    { id: 2, titulo: 'Design Gráfico', desc: 'Identidade visual marcante, criação de logotipos e materiais artesanais digitais estruturados.' },
    { id: 3, titulo: 'Produção Audiovisual', desc: 'Edição e Captação de vídeos corporativos, animações em motion design e cortes profissionais para redes sociais.' }
  ];

  return (
    <section id="services" className={styles.servicesSection}>
      <h2 className={styles.titleSection}>Meus <span>Serviços</span></h2>
      <div className={styles.cardsGrid}>
        {listaServicos.map(serv => (
          <div key={serv.id} className={styles.card}>
            <div className={styles.icon}>{serv.icone}</div>
            <h3>{serv.titulo}</h3>
            <p>{serv.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}