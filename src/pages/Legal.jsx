import { useEffect } from "react";
function Legal() {
  useEffect(() => {
  document.title = "Mentions légales - John Doe";
}, []);
  return <h1>Accueil</h1>;
}

export default Legal;
