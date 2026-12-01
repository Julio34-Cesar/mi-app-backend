import { useEffect, useState } from 'react'

function App() {
  const [apiStatus, setApiStatus] = useState('Comprobando API...')

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL;

    if (!apiUrl) {
      setApiStatus('VITE_API_URL no está configurada')
      return
    }

    fetch(`${apiUrl}/`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }

        return response.json()
      })
      .then((data) => setApiStatus(data.mensaje))
      .catch((error) => setApiStatus(`Error: ${error.message}`))
  }, [])

  return (
    <main>
      <h1>Mi Aplicación</h1>
      <p>{apiStatus}</p>
    </main>
  )
}
useEffect(() => {
  fetch('https://mi-app-backend-wkul.onrender.com/')
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }
      return response.json()
    })
    .then((data) => setApiStatus(data.mensaje))
    .catch((error) => setApiStatus(`Error: ${error.message}`))
}, [])

export default App