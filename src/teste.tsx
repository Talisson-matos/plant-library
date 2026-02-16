import React, { useState, useEffect } from 'react'

import './Teste.css'

const baseSession = [
    { id: 's1-1', text: "Primeiro Slide", img: "https://picsum.photos/id/1018/1600/900" },
    { id: 's1-2', text: "Segundo Slide", img: "https://picsum.photos/id/1015/1600/900" },
    { id: 's1-3', text: "Terceiro Slide", img: "https://picsum.photos/id/1019/1600/900" }
]

// Sessões futuras (cada item é um array de slides da sessão)
const otherSessions = [
    [
        { id: 'pA-1', text: "Planta A - 1", img: "https://picsum.photos/id/1020/1600/900" },
        { id: 'pA-2', text: "Planta A - 2", img: "https://picsum.photos/id/1024/1600/900" }
    ],
    [
        { id: 'pB-1', text: "Planta B - 1", img: "https://picsum.photos/id/1021/1600/900" },
        { id: 'pB-2', text: "Planta B - 2", img: "https://picsum.photos/id/1025/1600/900" }
    ],
    [
        { id: 'pC-1', text: "Planta C - 1", img: "https://picsum.photos/id/1022/1600/900" },
        { id: 'pC-2', text: "Planta C - 2", img: "https://picsum.photos/id/1026/1600/900" }
    ],
    [
        { id: 'pD-1', text: "Planta D - 1", img: "https://picsum.photos/id/1023/1600/900" },
        { id: 'pD-2', text: "Planta D - 2", img: "https://picsum.photos/id/1027/1600/900" }
    ]
]

// Monta todas as sessões em um array onde index 0 = sessão base
const sessionsData = [baseSession, ...otherSessions]


export default function Teste() {
    // currentSession: índice em sessionsData (0 = base, 1..n = outras sessões)
    const [currentSession, setCurrentSession] = useState(0)
    // currentSlide: índice dentro da sessão atual
    const [currentSlide, setCurrentSlide] = useState(0)

    // Controle do fan (visível apenas quando no último slide da sessão atual)
    const [showFan, setShowFan] = useState(false)
    const [fanOpen, setFanOpen] = useState(false)

    // Slides da sessão atual (derivado)
    const slides = sessionsData[currentSession]

    useEffect(() => {
        // Quando mudar de sessão, resetar o slide para 0
        setCurrentSlide(0)
    }, [currentSession])

    useEffect(() => {
        // Mostrar o fan apenas quando estivermos no último slide da sessão atual
        if (currentSlide === slides.length - 1) {
            setShowFan(true)
            // pequena espera para ativar animação de abertura
            setTimeout(() => setFanOpen(true), 40)
        } else {
            // recolher fan se não estivermos no último slide
            setFanOpen(false)
            // aguarda animação antes de esconder completamente
            setTimeout(() => setShowFan(false), 300)
        }
    }, [currentSlide, slides.length])

    const nextSlide = () => {
        if (currentSlide < slides.length - 1) {
            setCurrentSlide((c) => c + 1)
        }
    }

    const prevSlide = () => {
        if (currentSlide > 0) {
            setCurrentSlide((c) => c - 1)
        }
    }

    // Ao clicar em uma thumbnail inferior (miniaturas da sessão atual)
    const goToSlide = (index: any) => {
        setCurrentSlide(index)
    }

    // Ao clicar em uma thumbnail do leque: substitui a sessão atual
    const openSession = (sessionIndex: any) => {
        // sessionIndex refere-se a otherSessions (0..3)
        const targetSessionIndex = sessionIndex + 1 // porque sessionsData[0] é base
        setFanOpen(false)
        setTimeout(() => {
            setShowFan(false)
            setCurrentSession(targetSessionIndex)
            setCurrentSlide(0)
        }, 260) // espera a animação de recolher
    }

    // Botão central semi-circular: volta ao menu inicial (sessão base)
 const goHome = () => {
  setFanOpen(false) // recolhe animação do leque
  setTimeout(() => {
    setShowFan(false)
    setCurrentSession(0) // volta para sessão inicial
    setCurrentSlide(0)   // volta para primeiro slide
     // redireciona para a rota inicial (ajuste conforme necessário)
  }, 260)
}

    return (
        <div className="carousel">
            <div
                className="slide"
                style={{ backgroundImage: `url(${slides[currentSlide].img})` }}
            >
                <div className="overlay-left">
                    <h2>{slides[currentSlide].text}</h2>
                    <p className="sub">Sessão {currentSession} • Slide {currentSlide + 1} / {slides.length}</p>
                </div>

                <button
                    className="arrow left"
                    onClick={prevSlide}
                    disabled={currentSlide === 0}
                    aria-label="Anterior"
                >
                    ◀
                </button>

                <button
                    className="arrow right"
                    onClick={nextSlide}
                    disabled={currentSlide === slides.length - 1}
                    aria-label="Próximo"
                >
                    ▶
                </button>
            </div>

            {/* Mini thumbnails da sessão atual (apenas slides desta sessão) */}
            <div className="thumbnails-row">
                {slides.map((s, i) => (
                    <button
                        key={s.id}
                        className={`thumb-mini ${i === currentSlide ? 'active' : ''}`}
                        onClick={() => goToSlide(i)}
                        aria-label={`Ir para slide ${i + 1}`}
                    >
                        <img src={s.img} alt={s.text} />
                    </button>
                ))}
            </div>

            {/* Fan menu: aparece apenas quando showFan === true */}
        {/* Fan menu: aparece apenas quando showFan === true */}
{showFan && (
  <div className={`fan-container ${fanOpen ? 'open' : ''}`} aria-hidden={!fanOpen}>
    <div className="fan-inner">
      <button className="fan-central" onClick={goHome} aria-label="Voltar ao menu">
        ⌂
      </button>

      <div className="fan-thumbs">
        {otherSessions.map((sess, idx) => (
          <button
            key={idx}
            className="fan-thumb"
            style={{ ['--i']: idx } as React.CSSProperties}        // <-- define o índice inline
            onClick={() => openSession(idx)}
            aria-label={`Abrir sessão ${idx + 1}`}
          >
            <img src={sess[0].img} alt={`Sessão ${idx + 1}`} />
          </button>
        ))}
      </div>
    </div>
  </div>
)}
        </div>
    )
}