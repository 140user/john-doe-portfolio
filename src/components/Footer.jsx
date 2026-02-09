import { Link } from "react-router-dom";
function Footer() {
  return (
    <footer className="bg-dark text-white mt-5 pt-4 pb-4">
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
                className="me-3 social-link"
              >
                <i className="bi bi-github"></i>
              </a>
              <a
                href="https://twitter.com/"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="me-3 social-link"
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
    <li>
      <Link className="footer-link" to="/">Accueil</Link>
    </li>
    <li>
      <Link className="footer-link" to="/services">Services</Link>
    </li>
    <li>
      <Link className="footer-link" to="/portfolio">Réalisations</Link>
    </li>
    <li>
      <Link className="footer-link" to="/contact">Contact</Link>
    </li>
    <li>
      <Link className="footer-link" to="/mentions-legales">Mentions légales</Link>
    </li>
  </ul>
</div>


          {/* Colonne 3 : Réalisations */}
<div className="col-md-4 mb-3">
  <h5>Dernières réalisations</h5>
  <ul className="list-unstyled">
    <li>
      <Link className="footer-link" to="/portfolio">Projet 1</Link>
    </li>
    <li>
      <Link className="footer-link" to="/portfolio">Projet 2</Link>
    </li>
    <li>
      <Link className="footer-link" to="/portfolio">Projet 3</Link>
                    </li>
                </ul>
            </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
