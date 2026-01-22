import projectListImg from "../assets/projectlistlinkbild.png";
import zooImg from "../assets/systemmentorzoolinkbild.png";

function Projects() {
    return (
        <section id="projects" className="about-section">
            <h2 className="projects">Projects 🗂️</h2>

            <div className="project-item">
                <h3>Produkt List</h3>
                <p>
                    <img src={projectListImg} alt="länkbild" />
                    <a
                        href="https://github.com/Berrin006/ProductApp"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        GitHub (Kod)
                    </a>
                </p>
            </div>

            <div className="project-item">
                <h3>SystemMentorZoo</h3>
                <p>
                    <a
                        href="https://berrin006.github.io/SystemMentorZoo/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <img src={zooImg} alt="länkbild" />
                    </a>
                    <a
                        href="https://github.com/Berrin006/SystemMentorZoo"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        GitHub (Kod)
                    </a>
                </p>
            </div>
        </section>
    );
}

export default Projects;
