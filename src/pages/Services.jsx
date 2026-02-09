import { useEffect } from "react";
function Services() {
  useEffect(() => {
  document.title = "Services - John Doe";
}, []);
  return (
    <main className="container my-5">
      <h1 className="mb-4 text-center">Services</h1>

      <div className="row">
        <div className="col-md-4 mb-4">
          <div className="card h-100 text-center card-hover">            <div className="card-body">
              <i className="bi bi-display fs-1"></i>
              <h2 className="card-title h5 mt-3">Développement web</h2>
              <p className="card-text">
                Création de sites web modernes, responsives et performants.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card h-100 text-center card-hover">            <div className="card-body">
              <i className="bi bi-phone fs-1"></i>
              <h2 className="card-title h5 mt-3">Responsive design</h2>
              <p className="card-text">
                Adaptation de votre site pour mobile, tablette et desktop.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card h-100 text-center card-hover">            <div className="card-body">
              <i className="bi bi-search fs-1"></i>
              <h2 className="card-title h5 mt-3">Référencement (SEO)</h2>
              <p className="card-text">
                Optimisation du contenu et de la structure pour Google.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Services;
