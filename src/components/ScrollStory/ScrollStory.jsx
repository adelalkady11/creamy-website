import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Lenis from "lenis"
import "./ScrollStory.css"
import { frameData1 } from "./frames-data-1.js"
import { frameData2 } from "./frames-data-2.js"
import { frameData3 } from "./frames-data-3.js"
import { frameData4 } from "./frames-data-4.js"

const frameData = [...frameData1, ...frameData2, ...frameData3, ...frameData4]

const FRAME_COUNT = 144
const framePath = (index) => frameData[index]

const stages = [
  {
    title: "رز بلبن القنبلة",
    text: "كل اللي نفسك فيه، متجمع في طبق واحد.",
  },
  {
    title: "فراولة ومكسرات",
    text: "فراولة فريش ومكسرات محمصة بتقرمش في كل معلقة.",
  },
  {
    title: "طبقة فوق طبقة",
    text: "آيس كريم فانيليا، صوص لوتس، ونوتيلا سايحة.",
  },
  {
    title: "وتحت كل ده",
    text: "قشطة بلدي ورز بلبن كريمي على أصوله.",
  },
]

export default function ScrollStory() {
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const stageRefs = useRef([])
  const calloutRefs = useRef([])
  const [loadPercent, setLoadPercent] = useState(0)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false
    let lenis = null
    let trigger = null
    let tickerFn = null

    const images = []
    let loaded = 0

    const drawFrame = (index) => {
      const canvas = canvasRef.current
      const img = images[index]
      if (!canvas || !img || !img.complete) return
      const ctx = canvas.getContext("2d")
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
    }

    const startAnimation = () => {
      if (cancelled) return

      gsap.registerPlugin(ScrollTrigger)

      if (Lenis) {
        lenis = new Lenis({ duration: 1.15, smoothWheel: true })
        lenis.on("scroll", ScrollTrigger.update)
        tickerFn = (time) => lenis.raf(time * 1000)
        gsap.ticker.add(tickerFn)
        gsap.ticker.lagSmoothing(0)
      }

      const playhead = { frame: 0 }
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=320%",
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
        },
      })
      trigger = timeline.scrollTrigger

      timeline.to(playhead, {
        frame: FRAME_COUNT - 1,
        ease: "none",
        duration: 4,
        onUpdate: () => drawFrame(Math.round(playhead.frame)),
      }, 0)

      stages.forEach((_, i) => {
        const el = stageRefs.current[i]
        if (!el) return
        gsap.set(el, { autoAlpha: i === 0 ? 1 : 0, y: i === 0 ? 0 : 40 })
        if (i > 0) {
          timeline.to(el, { autoAlpha: 1, y: 0, duration: 0.35, ease: "power2.out" }, i)
        }
        if (i < stages.length - 1) {
          timeline.to(el, { autoAlpha: 0, y: -40, duration: 0.3, ease: "power2.in" }, i + 0.72)
        }
      })

      calloutRefs.current.forEach((el, i) => {
        if (!el) return
        gsap.set(el, { autoAlpha: 0, scaleX: 0 })
        timeline.to(el, { autoAlpha: 1, scaleX: 1, duration: 0.3, ease: "power2.out" }, 2.05 + i * 0.16)
        timeline.to(el, { autoAlpha: 0, duration: 0.25 }, 2.88)
      })

      drawFrame(0)
      ScrollTrigger.refresh()
    }

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image()
      img.src = framePath(i)
      img.onload = img.onerror = () => {
        loaded += 1
        if (cancelled) return
        setLoadPercent(Math.round((loaded / FRAME_COUNT) * 100))
        if (loaded === FRAME_COUNT) {
          setReady(true)
          startAnimation()
        }
      }
      images.push(img)
    }

    return () => {
      cancelled = true
      if (trigger) trigger.kill()
      if (tickerFn) gsap.ticker.remove(tickerFn)
      if (lenis) lenis.destroy()
    }
  }, [])

  return (
    <>
      {!ready && (
        <div className="scroll-story-loader" role="status" aria-live="polite">
          <span className="scroll-story-loader-logo">كريمي</span>
          <span className="scroll-story-loader-percent">{loadPercent}%</span>
          <div className="scroll-story-loader-bar">
            <div style={{ width: `${loadPercent}%` }} />
          </div>
          <p>بنجهز لك القنبلة...</p>
        </div>
      )}

      <section className="scroll-story" ref={sectionRef}>
        <div className="scroll-story-stage">
          <canvas
            ref={canvasRef}
            className="scroll-story-canvas"
            width="720"
            height="1280"
            aria-label="طبق رز بلبن القنبلة بيتفكك لمكوناته مع النزول في الصفحة"
          />

          <div className="scroll-story-callouts" aria-hidden="true">
            <span className="scroll-story-callout callout-icecream" ref={(el) => (calloutRefs.current[0] = el)}>
              <i />آيس كريم فانيليا
            </span>
            <span className="scroll-story-callout callout-lotus" ref={(el) => (calloutRefs.current[1] = el)}>
              <i />صوص لوتس
            </span>
            <span className="scroll-story-callout callout-nutella" ref={(el) => (calloutRefs.current[2] = el)}>
              <i />نوتيلا
            </span>
            <span className="scroll-story-callout callout-qeshta" ref={(el) => (calloutRefs.current[3] = el)}>
              <i />قشطة بلدي
            </span>
          </div>

          {stages.map((stage, i) => (
            <div
              className={`scroll-story-text scroll-story-text-${i + 1}`}
              key={stage.title}
              ref={(el) => (stageRefs.current[i] = el)}
            >
              <h2>{stage.title}</h2>
              <p>{stage.text}</p>
              {i === stages.length - 1 && (
                <Link className="scroll-story-cta" to="/menu?category=rice-pudding">
                  اطلب القنبلة
                </Link>
              )}
            </div>
          ))}

          <span className="scroll-story-hint" aria-hidden="true">
            انزل لتحت
            <i className="fa-solid fa-chevron-down" />
          </span>
        </div>
      </section>
    </>
  )
}
