import { skills } from '../../../data/resume'
import Section from '../../ui/Section'
import Reveal from '../../ui/Reveal'
import Tag from '../../ui/Tag'
import styles from './styles.module.scss'

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className={styles.groups}>
        {skills.map((group) => (
          <Reveal key={group.category} className={styles.group}>
            <h3 className={styles.category}>{group.category}</h3>
            <ul className={styles.items}>
              {group.items.map((item) => (
                <li key={item}>
                  <Tag>{item}</Tag>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
