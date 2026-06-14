import { experience } from '../../../data/resume'
import Section from '../../ui/Section'
import Reveal from '../../ui/Reveal'
import Tag from '../../ui/Tag'
import styles from './styles.module.scss'

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className={styles.timeline}>
        {experience.map((job) => (
          <li key={`${job.org}-${job.period}`} className={styles.item}>
            <Reveal>
              <div className={styles.head}>
                <h3 className={styles.role}>{job.role}</h3>
                <span className={styles.period}>{job.period}</span>
              </div>
              <p className={styles.org}>
                {job.org}
                {job.context ? <span className={styles.context}> · {job.context}</span> : null}
              </p>
              <ul className={styles.stack}>
                {job.stack.map((item) => (
                  <li key={item}>
                    <Tag>{item}</Tag>
                  </li>
                ))}
              </ul>
              <ul className={styles.points}>
                {job.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
