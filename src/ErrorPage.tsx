import { Link } from "react-router"
import "./ErrorPage.css"

export default function ErrorPage() {
  return (
    <div className="error-container">
      <h1>404</h1>
      <h2>Página não encontrada</h2>
      <p>
        O caminho que você tentou acessar não existe ou foi movido.
      </p>
      <Link to="/" className="home-button">
        Voltar para a página inicial
      </Link>
    </div>
  )
}
