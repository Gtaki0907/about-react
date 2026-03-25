function Contact(){
    return(
        <section id="contact" className="contact"> 
            <div className="section-inner">
                <h2 className="section-title">Get In Touch</h2>
                <div className="contact-content">
                    <p>
                        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Facere doloremque rem corporis est. At quae, est iste iusto maxime repellendus doloribus temporibus odio deserunt ullam corrupti incidunt, sapiente repellat suscipit.
                    </p>
                    <a href="mailto:hello@example.com" className="contact-email">
                        hello@example.com
                    </a>
                    <div className="contact-social">
                        <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="Github">
                            github
                        </a>
                        <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                            LinkedIn
                        </a>
                        <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                            Twitter
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Contact