import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';

import styles from './equipa.module.css';

const MEMBROS = [
  {
    nome: 'Micael Gonçalves',
    numero: '94122',
    funcao: 'Scrum Master',
    descricao: 'Facilita o processo Scrum, organiza os sprints e garante que o fluxo de Git é seguido.',
    emoji: '🧭',
  },
  {
    nome: 'Gabriel Parreira',
    numero: '94127',
    funcao: 'Product Owner',
    descricao: 'Define e prioriza as user stories do backlog e decide o que entra em cada sprint.',
    emoji: '🎯',
  },
  {
    nome: 'Danny Cortez',
    numero: '94141',
    funcao: 'Developer',
    descricao: 'Implementa as funcionalidades, escreve os testes e mantém o código documentado.',
    emoji: '💻',
  },
];

export default function Equipa() {
  return (
    <Layout title="Equipa" description="A equipa por trás do BiblioConsole">
      <main className="container margin-vert--xl">
        <Heading as="h1">Equipa</Heading>
        <p className={styles.lead}>
          Projeto desenvolvido na UC <strong>Ambientes de Desenvolvimento Colaborativo</strong>,
          Instituto Superior de Engenharia, Universidade do Algarve.
        </p>

        <div className="row margin-top--lg">
          {MEMBROS.map((m) => (
            <div key={m.numero} className="col col--4 margin-bottom--lg">
              <div className={styles.card}>
                <div className={styles.emoji} aria-hidden="true">{m.emoji}</div>
                <Heading as="h2" className={styles.nome}>{m.nome}</Heading>
                <p className={styles.funcao}>{m.funcao}</p>
                <p>{m.descricao}</p>
                <p className={styles.numero}>N.º {m.numero}</p>
              </div>
            </div>
          ))}
        </div>

        <Heading as="h2">Como trabalhamos</Heading>
        <ul>
          <li>
            <strong>Scrum</strong> com sprints de duas semanas e quadro no Trello
            (ver o <Link to="/docs/desenvolvimento/backlog">backlog</Link>).
          </li>
          <li>
            <strong>Git</strong> com ramos por user story e pull requests revistos
            (ver o <Link to="/docs/desenvolvimento/fluxo-git">fluxo de Git</Link>).
          </li>
          <li>
            <strong>Wiki</strong> e <strong>issues</strong> no{' '}
            <Link href="https://github.com/ricopaulozinho-glitch/tp2">repositório do GitHub</Link>.
          </li>
        </ul>
      </main>
    </Layout>
  );
}
