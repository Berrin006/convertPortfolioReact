import profilbild from '../assets/profilbil3.png';

function Hero() {
    return (
        <section className="hero">
            <img
                src={profilbild}
                alt="Porträttbild av Berrin Kizildagli"
                title="It's Me Hi!"
            />
            <h1 className="MyName">Berrin Kizildagli</h1>

            <div className="link-section">
                <a
                    href="/assets/Berrin Kizildagli Cv 20251128.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="CV-fil"
                    className="cv-download-link-wrapper"
                >
                    <button type="button" className="cv-download-btn">
                        CV
                    </button>
                </a>

                <a
                    href="https://www.instagram.com/berrin.foto/"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Instagram"
                >
                    <i className="fa-brands fa-square-instagram"></i>
                </a>

                <a
                    href="https://www.linkedin.com/in/berrin-kizildagli-10ba9b201/"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Linkedin"
                >
                    <i className="fa-brands fa-linkedin"></i>
                </a>

                <a href="/" title="Portfolio">
                    <i className="fa-solid fa-address-book"></i>
                </a>

                <a
                    href="https://github.com/Berrin006"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="GitHub"
                >
                    <i className="fa-brands fa-github"></i>
                </a>
            </div>
        </section>
    );
}

export default Hero;
