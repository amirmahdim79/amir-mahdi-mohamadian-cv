import { certifications, honors } from '../../../data/resume'
import Section from '../../ui/Section'
import Reveal from '../../ui/Reveal'
import styles from './styles.module.scss'

export default function Awards() {
  return (
    <Section id="awards" title="Awards & Certifications">
      <div className={styles.columns}>
        <Reveal className={styles.column}>
          <h3 className={styles.subhead}>Honors</h3>
          <ul className={styles.list}>
            {honors.map((item) => (
              <li key={item.title}>
                <p className={styles.title}>{item.title}</p>
                <p className={styles.meta}>{item.meta}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className={styles.column}>
          <h3 className={styles.subhead}>Certifications</h3>
          <ul className={styles.list}>
            {certifications.map((item) => (
              <li key={item.title}>
                <p className={styles.title}>{item.title}</p>
                <p className={styles.meta}>{item.meta}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}
