import styles from './Portfolio.module.css';

export default function Portfolio() {
  // Substitua as imagens e os links pelos seus projetos reais
  const meusProjetos = [
    {
      id: 1,
      titulo: "E-Commerce Tech",
      descricao: "Plataforma completa de vendas com painel administrativo.",
      imagem: "https://raw.githubusercontent.com/FelipeSantos92Dev/FelipeSantos92Dev/main/projets-exemplo.png", // Imagem que aparece na tela do notebook
      link: "https://github.com/gustavoalves" // Link para onde o usuário vai ao clicar
    },
    {
      id: 2,
      titulo: "Landing Page Neon",
      descricao: "Site institucional feito para uma agência de design.",
      imagem: "https://raw.githubusercontent.com/FelipeSantos92Dev/FelipeSantos92Dev/main/projets-exemplo.png",
      link: "https://github.com/gustavoalves"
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