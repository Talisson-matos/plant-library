import './App.css'
import { NavLink } from 'react-router'

function App() {
  return (
    <div className="container">
      <NavLink to="/teste">Teste</NavLink>
      <input type="text" placeholder="Digite aqui..." />
    </div>
  )
}

export default App
