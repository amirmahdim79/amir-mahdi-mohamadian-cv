import { projects } from '../../../data/resume'
import Section from '../../ui/Section'
import Reveal from '../../ui/Reveal'
import Tag from '../../ui/Tag'
import styles from './styles.module.scss'

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className={styles.grid}>
        {projects.map((project) => (
          <Reveal key={project.name} className={styles.card}>
            <article>
              <h3 className={styles.name}>{project.name}</h3>
              <p className={styles.description}>{project.description}</p>
              <ul className={styles.tech}>
                {project.tech.map((item) => (
                  <li key={item}>
                    <Tag>{item}</Tag>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
