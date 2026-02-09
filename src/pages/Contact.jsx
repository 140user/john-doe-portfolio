import { useEffect } from "react";
function Contact() {
  useEffect(() => {
  document.title = "Contact - John Doe";
}, []);
  return (
    <main className="container my-5">
      <h1 className="mb-4 text-center">Contact</h1>

      <div className="row">
        {/* Formulaire */}
        <div className="col-md-6 mb-4">
          <h2 className="h4 mb-3">Formulaire de contact</h2>

          <form>
            <div className="mb-3">
              <label className="form-label" htmlFor="name">
                Nom
              </label>
              <input
                type="text"
                id="name"
                className="form-control"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label" htmlFor="email">
                Courriel
              </label>
              <input
                type="email"
                id="email"
                className="form-control"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label" htmlFor="phone">
                Numéro de téléphone
              </label>
              <input
                type="tel"
                id="phone"
                className="form-control"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label" htmlFor="subject">
                Sujet
              </label>
              <input
                type="text"
                id="subject"
                className="form-control"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label" htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                className="form-control"
                rows="5"
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary">
              Envoyer
            </button>
          </form>
        </div>

        {/* Coordonnées + Map */}
        <div className="col-md-6">
          <h2 className="h4 mb-3">Coordonnées</h2>

          <p>
            <strong>Adresse :</strong> 123 Rue du Web, 75000 Paris
            <br />
            <strong>Téléphone :</strong> 01 23 45 67 89
            <br />
            <strong>Email :</strong> contact@johndoe.fr
          </p>

          <div className="ratio ratio-16x9">
            <iframe
              title="Google Map"
              src="https://www.google.com/maps?q=Paris&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Contact;
