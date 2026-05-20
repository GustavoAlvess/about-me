import styles from './Education.module.css';

export default function Education() {
  const experiencias = [
    {
      id: 1,
      ano: '2026',
      titulo: 'Técnico em Desenvolvimento de Sistemas - SENAI (Em andamento)',
      descricao: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laboriosam recusandae totam, magni cumque iste dignissimos iure dicta, repudiandae eos sequi reprehenderit ducimus amet voluptate? Eos tempora labore facere obcaecati sapiente.'
    },
    {
      id: 2,
      ano: '2025',
      titulo: 'Início do Curso Técnico integrado ao Ensino Médio - SESI',
      descricao: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laboriosam recusandae totam, magni cumque iste dignissimos iure dicta, repudiandae eos sequi reprehenderit ducimus amet voluptate? Eos tempora labore facere obcaecati sapiente.'
    },
    {
      id: 3,
      ano: '2022 em diante',
      titulo: 'Designer gráfico (Autônomo / Freelancer)',
      descricao: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laboriosam recusandae totam, magni cumque iste dignissimos iure dicta, repudiandae eos sequi reprehenderit ducimus amet voluptate? Eos tempora labore facere obcaecati sapiente.'
    }
  ];

  return (
    <section id="education" className={styles.educationSection}>
      <h2 className={styles.titleSection}>Acadêmico</h2>
      
      <div className={styles.timeline}>
        {experiencias.map((exp) => (
          <div key={exp.id} className={styles.timelineItem}>
            <div className={styles.timelineDot}>
              <span className={styles.timelineYear}>{exp.ano}</span>
            </div>
            <div className={styles.timelineCard}>
              <h3>{exp.titulo}</h3>
              <p>{exp.descricao}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}