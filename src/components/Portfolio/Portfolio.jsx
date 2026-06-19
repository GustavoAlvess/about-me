import styles from './Portfolio.module.css';

export default function Portfolio() {
  // Substitua as imagens e os links pelos seus projetos reais
  const meusProjetos = [
    {
      id: 1,
      titulo: "BookVerse",
      descricao: "Plataforma literária para estudantes.",
      imagem: "https://i.ibb.co/ZpcYHJHC/Captura-de-tela-2026-06-19-091658.png", // Imagem que aparece na tela do notebook
      link: "https://book-verse-front.vercel.app/" // Link para onde o usuário vai ao clicar
    },
    {
      id: 2,
      titulo: "Glow Agenda",
      descricao: "Plataforma de agendamentos online com gerenciamento para administrador.",
      imagem: "https://i.ibb.co/zVPq8vVK/Captura-de-tela-2026-06-19-092043.png",
      link: "https://glow-agenda-pi.vercel.app/"
    }
  ];

  return (
    <section className={styles.portfolio} id="portfolio">
      <h2 className={styles.heading}>Meu <span>Portfólio</span></h2>

      <div className={styles.portfolioContainer}>
        {meusProjetos.map((projeto) => (
          <div key={projeto.id} className={styles.projectCard}>
            
            {/* --- MOCKUP DO NOTEBOOK --- */}
            <a href={projeto.link} target="_blank" rel="noopener noreferrer" className={styles.laptopWrapper}>
              <div className={styles.laptopScreen}>
                <div className={styles.screenContent}>
                  <img src={projeto.imagem} alt={projeto.titulo} />
                  <div className={styles.screenOverlay}>
                    <i className="bx bx-link-external"></i>
                    <span>Acessar Projeto</span>
                  </div>
                </div>
              </div>
              <div className={styles.laptopBase}>
                <div className={styles.laptopNotch}></div>
              </div>
            </a>

            {/* --- INFORMAÇÕES DO PROJETO --- */}
            <div className={styles.projectInfo}>
              <h3>{projeto.titulo}</h3>
              <p>{projeto.descricao}</p>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}
