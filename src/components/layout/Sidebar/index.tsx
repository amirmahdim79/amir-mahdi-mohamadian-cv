import { personal, contact, languages } from '../../../data/resume'
import { useScrollSpy } from '../../../hooks/useScrollSpy'
import { MailIcon, GlobeIcon, GithubIcon, LinkedinIcon, PinIcon, DownloadIcon } from '../../ui/icons'
import styles from './styles.module.scss'

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'teaching', label: 'Teaching' },
  { id: 'awards', label: 'Awards' },
]

const navIds = navItems.map((item) => item.id)

const initials = personal.name
  .split(' ')
  .map((part) => part[0])
  .slice(0, 2)
  .join('')

export default function Sidebar() {
  const activeId = useScrollSpy(navIds)

  return (
    <aside className={styles.sidebar}>
      <div className={styles.inner}>
        <div className={styles.identity}>
          <span className={styles.avatar} aria-hidden="true">
            {initials}
          </span>
          <div>
            <h1 className={styles.name}>{personal.name}</h1>
            <p className={styles.role}>{personal.role}</p>
            <p className={styles.location}>
              <PinIcon />
              {personal.location}
            </p>
          </div>
        </div>

        <nav className={styles.nav} aria-label="Sections">
          <ul>
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={activeId === item.id ? styles.active : undefined}
                  aria-current={activeId === item.id ? 'true' : undefined}
                >
                  <span className={styles.bullet} aria-hidden="true" />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ul className={styles.contacts}>
          <li>
            <a href={`mailto:${contact.email}`}>
              <MailIcon />
              <span>{contact.email}</span>
            </a>
          </li>
          <li>
            <a href={contact.website} target="_blank" rel="noopener noreferrer">
              <GlobeIcon />
              <span>{contact.website.replace('https://', '')}</span>
            </a>
          </li>
          <li>
            <a href={contact.github} target="_blank" rel="noopener noreferrer">
              <GithubIcon />
              <span>{contact.github.replace('https://github.com/', '@')}</span>
            </a>
          </li>
          <li>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
              <LinkedinIcon />
              <span>LinkedIn</span>
            </a>
          </li>
        </ul>

        <ul className={styles.languages}>
          {languages.map((language) => (
            <li key={language.name}>
              <span>{language.name}</span>
              <span className={styles.level}>{language.level}</span>
            </li>
          ))}
        </ul>

        <a className={styles.download} href="/resume.pdf" download>
          <DownloadIcon />
          Download CV
        </a>
      </div>
    </aside>
  )
}
