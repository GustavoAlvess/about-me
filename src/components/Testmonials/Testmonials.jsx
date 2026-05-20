import styles from './Testimonials.module.css';

export default function Testimonials() {
  const depoimentos = [
    { id: 1, nome: 'Lucas Silva', cargo: 'Diretor de Arte', texto: 'O Gustavo entregou o projeto antes do prazo e com uma qualidade impecável. A atenção aos detalhes visuais no frontend foi surpreendente.' },
    { id: 2, nome: 'Mariana Costa', cargo: 'CEO da TechStart', texto: 'Excelente desenvolvedor. Conseguiu alinhar perfeitamente nossas necessidades de código com um design moderno e fluido.' }
  ];

  return (
    <section id="testimonials" className={styles.testimonialsSection}>
      <h2 className={styles.titleSection}>Depoimentos</h2>
      <div className={styles.boxContainer}>
        {depoimentos.map(dep => (
          <div key={dep.id} className={styles.box}>
            <p className={styles.texto}>"{dep.texto}"</p>
            <div className={styles.infoUser}>
              <h4>{dep.nome}</h4>
              <span>{dep.cargo}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}