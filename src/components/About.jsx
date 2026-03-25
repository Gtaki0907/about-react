function About() {
    return (
        <section id="about" className="about">
            <div className="section-inner">
                <h2 className="section-title">About Me</h2>
                <div className="about-content">
                    <div className="about-text">
                        <p>
                            I'm passionate developer with a keen eye for design and a love for
                            building things that live on the web development started with curiosity
                            and has evolved into a full-fiedged career crafting digital expirience
                        </p>
                    </div>
                    <p>
                        when i'm not coding, you'll find me exploring new technologies,
                        contributing to open source, or diving into good book. i believe
                        in conitnuous learning and pushing the boundaries of what's possible on the web
                    </p>
                    <div className="about-stats">
                        <div className="stat">
                            <span className="stat-num">2+</span>
                            <span className="stat-label">Years Expirience</span>
                        </div>
                        <div className="stat">
                            <span className="stat-num">20+</span>
                            <span className="stat-label">Projects Complited</span>
                        </div>
                        <div className="stat">
                            <span className="stat-num">5+</span>
                            <span className="stat-label">Technologies</span>
                        </div>
                    </div>
                    <div className="about-visual">
                        <div className="about-card">
                            <div className="about-inner">
                                <div className="code-block">
                                    <span className="code-line">const dev = {'{'}</span>
                                    <span className="code-line indent">passion: "coding"</span>
                                    <span className="code-line indent">focus: "frontend"</span>
                                    <span className="code-line indent">always: "learning"</span>
                                    <span className="code-line">{'{'}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About