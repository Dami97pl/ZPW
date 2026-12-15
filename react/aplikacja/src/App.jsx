import './App.css'

function App() {
  const imie = "Baltazar";
  const rok = new Date().getFullYear();

  return (
    <div>
      <h1>Moja Pierwsza Aplikacja w React</h1>
      <p>Cześć, {imie}!</p>
      <p>Mamy rok {rok}.</p>
      <p>2 + 2 = {2+2}</p>
    </div>
  )
}

export default App