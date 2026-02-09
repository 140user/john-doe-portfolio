import { useEffect } from "react";
function Portfolio() {
  useEffect(() => {
  document.title = "Réalisations - John Doe";
}, []);
  return (
    <main className="container my-5">
      <h1 className="mb-4 text-center">Réalisations</h1>

      <div className="row">
        {Array.from({ length: 6 }).map((_, index) => (
          <div className="col-md-4 mb-4" key={index}>
            <div className="card h-100 card-hover">
              <img
                src="/images/project-placeholder.jpg"
                className="card-img-top"
                alt={`Projet ${index + 1}`}
              />
              <div className="card-body text-center">
                <h2 className="card-title h5">Projet {index + 1}</h2>
                <p className="card-text">
                  Description courte du projet réalisé.
                </p>
                <a href="/portfolio" className="btn btn-primary btn-portfolio">
                  Voir le projet
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
export default Portfolio;
