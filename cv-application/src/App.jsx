import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import GeneralInfo from './components/GeneralInfo'
import Education from './components/Education'
import Experience from './components/Experience'

import "./styles/App.css";
function App() {
  const [generalInfo, setGeneralInfo] = useState(
    {
    name: "",
    email: "",
    phone: "",
    }
  )

  return (
    <main>
      <h1>CV Application</h1>

      <GeneralInfo
        generalInfo={generalInfo}
        setGeneralInfo={setGeneralInfo}
      />
      <Education />
      <Experience />
    </main>
  )
}

export default App
