import { useEffect, useMemo, useState } from 'react'
import { IdiomaContexto, textos } from './i18n'

const CLAVE = 'idioma'

function idiomaInicial() {
  if (typeof window === 'undefined') return 'es'
  try {
    const guardado = window.localStorage.getItem(CLAVE)
    if (guardado === 'es' || guardado === 'en') return guardado
  } catch {
    // localStorage puede lanzar en modo privado o con cookies bloqueadas
  }
  return navigator.language?.startsWith('en') ? 'en' : 'es'
}

export function IdiomaProvider({ children }) {
  const [idioma, setIdioma] = useState(idiomaInicial)

  useEffect(() => {
    // Mantener el atributo lang al dia importa para lectores de pantalla,
    // que eligen la voz segun ese valor.
    document.documentElement.lang = idioma
    try {
      window.localStorage.setItem(CLAVE, idioma)
    } catch {
      // Sin persistencia, pero la sesion actual sigue funcionando
    }
  }, [idioma])

  const valor = useMemo(
    () => ({
      idioma,
      t: textos[idioma],
      alternar: () => setIdioma((i) => (i === 'es' ? 'en' : 'es')),
    }),
    [idioma],
  )

  return (
    <IdiomaContexto.Provider value={valor}>{children}</IdiomaContexto.Provider>
  )
}
