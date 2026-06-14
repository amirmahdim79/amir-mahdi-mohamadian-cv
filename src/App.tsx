import Sidebar from './components/layout/Sidebar'
import About from './components/sections/about'
import Experience from './components/sections/experience'
import Projects from './components/sections/projects'
import Skills from './components/sections/skills'
import Education from './components/sections/education'
import Teaching from './components/sections/teaching'
import Awards from './components/sections/awards'
import styles from './App.module.scss'

export default function App() {
  return (
    <div className={styles.layout}>
      <Sidebar />
      <main className={styles.content}>
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Teaching />
        <Awards />
        <footer className={styles.footer}>Built with React &amp; Vite — {new Date().getFullYear()}</footer>
      </main>
    </div>
  )
}
