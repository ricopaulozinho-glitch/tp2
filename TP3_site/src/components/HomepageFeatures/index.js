import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'Catálogo completo',
    emoji: '📖',
    description: (
      <>
        Adicione, edite, pesquise e remova livros. O <strong>ISBN é único</strong> e o
        número de exemplares disponíveis é sempre calculado por si.
      </>
    ),
  },
  {
    title: 'Utentes sob controlo',
    emoji: '🧑‍🎓',
    description: (
      <>
        Registo com email validado, edição, pesquisa e <strong>suspensão</strong> de
        utentes que não cumprem as regras.
      </>
    ),
  },
  {
    title: 'Empréstimos sem esforço',
    emoji: '🔁',
    description: (
      <>
        Prazo de <strong>14 dias</strong>, limite de 3 livros por utente e controlo
        automático de disponibilidade.
      </>
    ),
  },
  {
    title: 'Multas automáticas',
    emoji: '⏱️',
    description: (
      <>
        Ao devolver com atraso, a multa de <strong>0,10 € por dia</strong> é calculada
        e mostrada na hora.
      </>
    ),
  },
  {
    title: 'Dados seguros',
    emoji: '💾',
    description: (
      <>
        Tudo fica num ficheiro JSON com <strong>gravação atómica</strong>: nunca fica um
        ficheiro a meio, mesmo que o programa feche.
      </>
    ),
  },
  {
    title: 'Simples e testado',
    emoji: '✅',
    description: (
      <>
        Só Python, <strong>sem dependências</strong>, com testes <code>pytest</code> a
        cobrir as regras de negócio.
      </>
    ),
  },
];

function Feature({emoji, title, description}) {
  return (
    <div className="col col--4 margin-bottom--lg">
      <div className={styles.card}>
        <div className={styles.emoji} aria-hidden="true">
          {emoji}
        </div>
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          Tudo o que uma pequena biblioteca precisa
        </Heading>
        <div className="row">
          {FeatureList.map((props) => (
            <Feature key={props.title} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
