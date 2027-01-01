import Lenis from 'lenis'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { About } from './components/About'
import { Confidence } from './components/Confidence'
import { Contact } from './components/Contact'
import { FloatingContact } from './components/FloatingContact'
import { Footer } from './components/Footer'
import { Gallery } from './components/Gallery'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { LoadingScreen } from './components/loader/LoadingScreen'
import { Seo } from './components/Seo'
import { EMPTY_QUOTE, Quote } from './components/Quote'
import { Services } from './components/Services'
import { Steps } from './components/Steps'
import { Why } from './components/Why'
import { content } from './data/content'
import { LangContext, reducedMotion, useDraft } from './lib/hooks'

const GREETING =
  'Hello SVS Ready Mix Concrete, I would like to enquire about ready mix concrete for my construction project. Please share the details.'

const savedLang = () => {
  try {
    return localStorage.getItem('svs-lang') === 'ta' ? 'ta' : 'en'
  } catch {
    return 'en'
  }
}

export function App() {
  const [lang, setLangState] = useState(savedLang)
  const [loading, setLoading] = useState(() => !reducedMotion())
  const [playing, setPlaying] = useState(!loading)
  const [quote, setQuote] = useDraft('svs-quote', EMPTY_QUOTE)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  // Hold the page still while the loading animation covers it.
  useEffect(() => {
    document.documentElement.style.overflow = loading ? 'hidden' : ''
    if (loading || reducedMotion()) return
    // Smooth wheel scrolling and gliding menu links. Touch scrolling stays native.
    const lenis = new Lenis({ autoRaf: true, lerp: 0.11, anchors: { offset: -64 } })
    return () => lenis.destroy()
  }, [loading])

  const open = useCallback(() => setPlaying(true), [])
  const finish = useCallback(() => setLoading(false), [])

  const setLang = useCallback((next) => {
    setLangState(next)
    try {
      localStorage.setItem('svs-lang', next)
    } catch {
      /* storage is optional */
    }
  }, [])

  const context = useMemo(() => ({ lang, setLang, t: content[lang] }), [lang, setLang])

  return (
    <LangContext.Provider value={context}>
      <Seo />
      {loading && <LoadingScreen onOpen={open} onDone={finish} />}
      <Header />
      <main>
        <Hero playing={playing} />
        <About />
        <Services onEnquire={(project) => setQuote((v) => ({ ...v, project }))} />
        <Why />
        <Gallery />
        <Steps />
        <Quote values={quote} setValues={setQuote} />
        <Confidence />
        <Contact />
      </main>
      <Footer greeting={GREETING} />
      <FloatingContact greeting={GREETING} />
    </LangContext.Provider>
  )
}
