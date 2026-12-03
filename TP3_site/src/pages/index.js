import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import CodeBlock from '@theme/CodeBlock';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Terminal from '@site/src/components/Terminal';

import styles from './index.module.css';

const SESSION = `Opção: 11
ID do livro: 1
ID do utente: 1
  Empréstimo #1 registado. Devolver até 2026-12-17.

Opção: 13
  #1   Os Maias          Ana Silva       até 2026-12-17

  ... 20 dias depois ...

Opção: 12
ID do empréstimo: 1
  Devolução registada. Multa: 0.60 €.`;

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={`hero hero--bc ${styles.hero}`}>
      <div className="container">
        <div className={styles.heroGrid}>
          <div>
            <p className={styles.badge}>Python · Consola · Scrum + Git</p>
            <Heading as="h1" className={styles.title}>
              {siteConfig.title}
            </Heading>
            <p className={styles.subtitle}>{siteConfig.tagline}</p>
            <div className={styles.buttons}>
              <Link className="button button--lg button--secondary" to="/docs/intro">
                Começar agora
              </Link>
              <Link className={`button button--lg ${styles.ghost}`} to="/docs/demo">
                Ver demonstração
              </Link>
            </div>
          </div>
          <div>
            <Terminal title="biblioconsole — sessão de exemplo">{SESSION}</Terminal>
          </div>
        </div>
      </div>
    </header>
  );
}

const STATS = [
  {value: '15', label: 'operações no menu'},
  {value: '22', label: 'testes automáticos'},
  {value: '0', label: 'dependências para executar'},
  {value: '57', label: 'user stories no backlog'},
];

function Stats() {
  return (
    <section className={styles.stats}>
      <div className="container">
        <div className={styles.statsGrid}>
          {STATS.map((s) => (
            <div key={s.label} className={styles.stat}>
              <span className={styles.statValue}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Steps() {
  return (
    <section className={styles.steps}>
      <div className="container">
        <Heading as="h2" className={styles.center}>
          Pronto em três passos
        </Heading>
        <div className="row">
          <div className="col col--4">
            <Heading as="h3">1. Obter o código</Heading>
            <CodeBlock language="bash">{`git clone https://github.com/ricopaulozinho-glitch/tp2.git
cd tp2/TP2_app`}</CodeBlock>
          </div>
          <div className="col col--4">
            <Heading as="h3">2. Executar</Heading>
            <CodeBlock language="bash">{`PYTHONPATH=src python -m biblioteca`}</CodeBlock>
            <p>Só precisa de Python 3.10 ou superior.</p>
          </div>
          <div className="col col--4">
            <Heading as="h3">3. Gerir a biblioteca</Heading>
            <p>
              Escolha uma opção do menu, de 0 a 15. Os dados ficam guardados
              automaticamente em <code>dados/biblioteca.json</code>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className={styles.cta}>
      <div className="container">
        <Heading as="h2">Feito em equipa, com Scrum e Git</Heading>
        <p>
          Conheça o backlog, o fluxo de ramos e pull requests e o diário do projeto.
        </p>
        <div className={styles.buttons}>
          <Link className="button button--lg button--secondary" to="/docs/desenvolvimento/backlog">
            Ver o backlog
          </Link>
          <Link className="button button--lg button--outline button--secondary" to="/blog">
            Ler o blog
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description="Aplicação de consola em Python para gerir livros, utentes, empréstimos e multas de uma biblioteca.">
      <HomepageHeader />
      <main>
        <Stats />
        <HomepageFeatures />
        <Steps />
        <Cta />
      </main>
    </Layout>
  );
}
