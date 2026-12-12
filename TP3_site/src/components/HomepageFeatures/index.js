import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'Gestão Completa de Livros e Utentes',
    Svg: require('@site/static/img/undraw_docusaurus_mountain.svg').default,
    description: (
      <>
        Executa todas as operações <strong>CRUD</strong> (Criar, Consultar, Atualizar e Eliminar)
        sobre o catálogo de livros e registos de leitores diretamente na consola.
      </>
    ),
  },
  {
    title: 'Empréstimos, Devoluções e Multas',
    Svg: require('@site/static/img/undraw_docusaurus_tree.svg').default,
    description: (
      <>
        Controla prazos de entrega, regista devoluções em segundos e calcula
        automaticamente penalizações por atraso com persistência em ficheiros JSON.
      </>
    ),
  },
  {
    title: '100% Python e Trabalho Colaborativo',
    Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
    description: (
      <>
        Desenvolvido em Python puro sem dependências gráficas pesadas, testado com{' '}
        <code>pytest</code> e gerido com Git, GitHub e metodologias ágeis.
      </>
    ),
  },
];

function Feature({Svg, title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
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
