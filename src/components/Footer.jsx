function Footer() {
  return (
    <footer className="bg-light mt-5 pt-4 pb-4">
      <div className="container">
        <div className="row text-center text-md-start">
          
          {/* Colonne 1 : Infos */}
          <div className="col-md-4 mb-3">
            <h5>John Doe</h5>
            <p>
              123 Rue du Web<br />
              75000 Paris<br />
              01 23 45 67 89
            </p>
            <div>
              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="me-3"
              >
                <i className="bi bi-github"></i>
              </a>
              <a
                href="https://twitter.com/"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="me-3"
              >
                <i className="bi bi-twitter"></i>
              </a>
              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noopener noreferrer nofollow"
              >
                <i className="bi bi-linkedin"></i>
              </a>
            </div>
          </div>

          {/* Colonne 2 : Navigation */}
          <div className="col-md-4 mb-3">
            <h5>Navigation</h5>
            <ul className="list-unstyled">
              <li>Accueil</li>
              <li>Services</li>
              <li>Réalisations</li>
              <li>Contact</li>
              <li>Mentions légales</li>
            </ul>
          </div>

          {/* Colonne 3 : Réalisations */}
          <div className="col-md-4 mb-3">
            <h5>Dernières réalisations</h5>
            <ul className="list-unstyled">
              <li>Projet 1</li>
              <li>Projet 2</li>
              <li>Projet 3</li>
            </ul>
          </div>

        </div>
      </div>
    </footer>
  );
}

export default Footer;
