import GithubModal from "../components/GitHubModal.jsx";
import { useEffect } from "react";
function Home() {
  useEffect(() => {
  document.title = "Accueil - John Doe";
}, []);
  return (
    <main>
      {/* HERO */}
      <section
        className="d-flex align-items-center justify-content-center text-center"
        style={{
          minHeight: "100vh",
          backgroundImage: "url('/images/hero.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="text-white">
          <h1>John Doe</h1>
          <h2 className="mb-4">Développeur Web</h2>
          <button
             className="btn btn-primary"
                data-bs-toggle="modal"
              data-bs-target="#githubModal"
>
  En savoir plus
</button>
        </div>
      </section>

      {/* A PROPOS */}
      <section className="container my-5">
        <div className="row align-items-center">
          {/* Texte */}
          <div className="col-md-6 mb-4">
            <h2>À propos</h2>
            <p>
              John Doe est un développeur web en formation, passionné par la
              création de sites modernes, accessibles et performants.
            </p>
          </div>

          {/* Compétences */}
          <div className="col-md-6">
            <h2>Compétences</h2>

            <p>HTML</p>
            <div className="progress mb-3">
              <div className="progress-bar" style={{ width: "90%" }}>
                90%
              </div>
            </div>

            <p>CSS</p>
            <div className="progress mb-3">
              <div className="progress-bar" style={{ width: "85%" }}>
                85%
              </div>
            </div>

            <p>JavaScript</p>
            <div className="progress mb-3">
              <div className="progress-bar" style={{ width: "75%" }}>
                75%
              </div>
            </div>

            <p>React</p>
            <div className="progress">
              <div className="progress-bar" style={{ width: "70%" }}>
                70%
              </div>
            </div>
          </div>
        </div>
      </section>
      <GithubModal />
    </main>
  );
}

export default Home;
