import { education } from '../../../data/resume'
import Section from '../../ui/Section'
import Reveal from '../../ui/Reveal'
import styles from './styles.module.scss'

export default function Education() {
  return (
    <Section id="education" title="Education">
      <div className={styles.list}>
        {education.map((item) => (
          <Reveal key={item.degree}>
            <div className={styles.head}>
              <h3 className={styles.degree}>{item.degree}</h3>
              <span className={styles.period}>{item.period}</span>
            </div>
            <p className={styles.school}>{item.school}</p>
            {item.note ? <p className={styles.note}>{item.note}</p> : null}
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
