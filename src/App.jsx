import { useState } from 'react'
import Navbar from './components/Navbar'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Project from './components/Project'
import Skills from './components/Skills' 
import './App.css'

function App(){
    const [activeSection, setActiveSection] = useState('home')

    const scrollToSection = (id) => {
        const element = document.getElementById(id)
        if (element){
            element.scrollIntoView({ behavior: 'smooth' })
            setActiveSection(id)
        }
    }

    return(
        <>
        <Navbar activeSection={activeSection} onNavClick={scrollToSection} onSectionChange={setActiveSection} />
        <main>
            <Hero onCtoClick={() => scrollToSection('contact')} />
                <About />
                <Skills />
                <Project />
                <Contact />
        </main>

        <Footer />
        
        </>
    )

}


export default App