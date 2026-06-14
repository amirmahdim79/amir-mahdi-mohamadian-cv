import { teaching } from '../../../data/resume'
import Section from '../../ui/Section'
import Reveal from '../../ui/Reveal'
import styles from './styles.module.scss'

export default function Teaching() {
  return (
    <Section id="teaching" title="Teaching & Research">
      <div className={styles.list}>
        {teaching.map((item) => (
          <Reveal key={item.role}>
            <div className={styles.head}>
              <h3 className={styles.role}>{item.role}</h3>
              <span className={styles.period}>{item.period}</span>
            </div>
            <p className={styles.org}>{item.org}</p>
            <p className={styles.description}>{item.description}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
