import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'Gestão Completa de Livros e Utentes',
    emoji: '📚',
    description: (
      <>
        Executa todas as operações <strong>CRUD</strong> (criar, consultar,
        atualizar e eliminar) sobre o catálogo de livros e os registos de
        leitores, diretamente na consola.
      </>
    ),
  },
  {
    title: 'Empréstimos, Devoluções e Multas',
    emoji: '🔄',
    description: (
      <>
        Controla prazos de entrega, regista devoluções em segundos e calcula
        automaticamente multas por atraso, com os dados guardados em JSON.
      </>
    ),
  },
  {
    title: '100% Python e Trabalho Colaborativo',
    emoji: '🐍',
    description: (
      <>
        Desenvolvido em Python, testado com <code>pytest</code> e gerido com
        Git, GitHub e Scrum.
      </>
    ),
  },
];

function Feature({emoji, title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div
        className="text--center"
        style={{fontSize: '5rem', lineHeight: 1.4}}
        role="img"
        aria-label={title}>
        {emoji}
      </div>
      <div className="text--center padding-horiz--md">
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
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}