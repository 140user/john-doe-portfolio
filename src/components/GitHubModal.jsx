import { useEffect, useState } from "react";

function GithubModal() {
  const [profile, setProfile] = useState(null);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  useEffect(() => {
    let isMounted = true;

    async function fetchProfile() {
      try {
        setStatus("loading");
        const res = await fetch("https://api.github.com/users/github-john-doe");

        if (!res.ok) {
          throw new Error("GitHub API error");
        }

        const data = await res.json();
        if (isMounted) {
          setProfile(data);
          setStatus("success");
        }
      } catch (e) {
        if (isMounted) setStatus("error");
      }
    }

    fetchProfile();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div
      className="modal fade"
      id="githubModal"
      tabIndex="-1"
      aria-labelledby="githubModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h2 className="modal-title h5" id="githubModalLabel">
              Profil GitHub
            </h2>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Fermer"
            ></button>
          </div>

          <div className="modal-body">
            {status === "loading" && <p>Chargement…</p>}
            {status === "error" && (
              <p>Impossible de charger le profil GitHub.</p>
            )}

            {status === "success" && profile && (
              <div className="text-center">
                {profile.avatar_url && (
                  <img
                    src={profile.avatar_url}
                    alt="Avatar GitHub"
                    className="rounded-circle mb-3"
                    width="120"
                    height="120"
                  />
                )}

                <p className="mb-1">
                  <strong>{profile.name || profile.login}</strong>
                </p>

                {profile.bio && <p className="mb-2">{profile.bio}</p>}

                <p className="mb-2">
                  Repos : <strong>{profile.public_repos}</strong> • Followers :{" "}
                  <strong>{profile.followers}</strong>
                </p>

                {profile.html_url && (
                  <a
                    className="btn btn-outline-primary"
                    href={profile.html_url}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                  >
                    Voir sur GitHub
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              data-bs-dismiss="modal"
            >
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GithubModal;
