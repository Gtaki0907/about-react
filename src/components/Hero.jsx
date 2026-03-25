function Hero({onCtaClick}){
    return(
        <section id="home" className="hero">
            <div className="hero-bg">
                <div className="hero-grid"></div>
            </div>
            <div className="hero-content">
                <p className="hero-greeting">Hello, I'm</p>
                <h1 className="hero-title">
                    <span className="hero-name">Your Name</span>
                </h1>
                <p className="hero-subtitle">
                    Frontend Developer &amp; Creative Problem Solver
                </p>
                <p className="hero-desc">
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quaerat saepe architecto
                     tempore maxime corrupti, culpa nam laborum velit vel repellat 
                </p>
                <div className="hero-cta">
                    <button className="btn btn-primary" onClick={onCtaClick}>
                        Get in Touch
                    </button>
                    <a href="#projects" className="btn btn-outline">
                        View Projects
                    </a>
                </div>
            </div>
            <div className="hero-scroll">
                <span>Scroll</span>
                <div className="scroll-line"></div>
            </div>
        </section>
    )
}

export default Hero