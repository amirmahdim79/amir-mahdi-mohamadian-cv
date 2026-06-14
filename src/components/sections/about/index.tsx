import { personal } from '../../../data/resume'
import Reveal from '../../ui/Reveal'
import styles from './styles.module.scss'

const firstName = personal.name.split(' ')[0]

export default function About() {
  return (
    <section id="about" className={styles.about} aria-label="Introduction">
      <Reveal>
        <p className={styles.greeting}>Hi, I&apos;m {firstName}</p>
        <h2 className={styles.headline}>I build production web apps and applied-AI platforms.</h2>
        <p className={styles.summary}>{personal.summary}</p>
      </Reveal>
    </section>
  )
}
