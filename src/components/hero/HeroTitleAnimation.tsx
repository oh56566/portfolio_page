import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react'
import { computeNextGeneration, fromCellKey, toCellKey } from '../../utils/gameOfLife'

const CELL_SIZE = 5
const PIXELATE_DURATION = 100
const GOL_DURATION = 8000
const FADE_DURATION = 100
const GOL_TICK_MS = 100
const MAX_PARTICLES = 10000

export type HeroTitleAnimationPhase = 'idle' | 'pixelate' | 'gol' | 'fading'

export type HeroTitleAnimationHandle = {
  triggerAnimation: () => void
}

type HeroTitleAnimationProps = {
  text: string
  targetRef: React.RefObject<HTMLElement | null>
  disabled?: boolean
  onPhaseChange?: (phase: HeroTitleAnimationPhase) => void
}

type SampleContext = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D

type CellVisual = {
  x: number
  y: number
  alpha: number
  target: number
}

type Point = {
  x: number
  y: number
}

function sampleAlphaPixels(
  ctx: SampleContext,
  width: number,
  height: number,
  step: number,
): Point[] {
  if (!width || !height) return []
  const imageData = ctx.getImageData(0, 0, width, height)
  const pixels: Point[] = []

  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      const alpha = imageData.data[(y * width + x) * 4 + 3]
      if (alpha > 48) {
        pixels.push({
          x: Math.min(width - 1, x + step * 0.5),
          y: Math.min(height - 1, y + step * 0.5),
        })
      }
    }
  }

  return pixels
}

export const HeroTitleAnimation = forwardRef<HeroTitleAnimationHandle, HeroTitleAnimationProps>(
  ({ text, targetRef, disabled = false, onPhaseChange }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const stateRef = useRef({
      ctx: null as CanvasRenderingContext2D | null,
      raf: null as number | null,
      phase: 'idle' as HeroTitleAnimationPhase,
      dpr: 1,
      size: { width: 0, height: 0 },
      cellColor: '#f5f5f5',
      currentCells: new Set<string>(),
      visuals: new Map<string, CellVisual>(),
      overlayAlpha: 1,
      pixelateStart: 0,
      golStart: 0,
      fadeStart: 0,
      lastFrame: 0,
      lastGolTick: 0,
    })
    const [phase, setPhase] = useState<HeroTitleAnimationPhase>('idle')

    useEffect(() => {
      onPhaseChange?.(phase)
    }, [onPhaseChange, phase])

    function applyPhase(nextPhase: HeroTitleAnimationPhase) {
      stateRef.current.phase = nextPhase
      setPhase(nextPhase)
    }

    function stopLoop() {
      const s = stateRef.current
      if (s.raf !== null) {
        cancelAnimationFrame(s.raf)
        s.raf = null
      }
    }

    function clearCanvas() {
      const s = stateRef.current
      if (!s.ctx || s.size.width === 0 || s.size.height === 0) return
      s.ctx.save()
      s.ctx.setTransform(s.dpr, 0, 0, s.dpr, 0, 0)
      s.ctx.clearRect(0, 0, s.size.width, s.size.height)
      s.ctx.restore()
    }

    function configureCanvas(): boolean {
      const canvas = canvasRef.current
      if (!canvas) return false

      const rect = canvas.getBoundingClientRect()
      const width = Math.max(1, Math.round(rect.width))
      const height = Math.max(1, Math.round(rect.height))
      const dpr = window.devicePixelRatio || 1
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)

      const s = stateRef.current
      s.dpr = dpr
      s.size = { width, height }

      const ctx = canvas.getContext('2d')
      if (!ctx) return false
      s.ctx = ctx
      return true
    }

    function createCellsFromText(): Set<string> {
      const canvas = canvasRef.current
      const target = targetRef.current
      if (!canvas || !target) return new Set()

      const canvasRect = canvas.getBoundingClientRect()
      const targetRect = target.getBoundingClientRect()
      const width = Math.max(1, Math.round(targetRect.width))
      const height = Math.max(1, Math.round(targetRect.height))

      const samplingCanvas =
        typeof OffscreenCanvas !== 'undefined'
          ? new OffscreenCanvas(width, height)
          : (() => {
              const fallback = document.createElement('canvas')
              fallback.width = width
              fallback.height = height
              return fallback
            })()

      const samplingCtx = samplingCanvas.getContext('2d')
      if (!samplingCtx) return new Set()

      const computedStyle = window.getComputedStyle(target)
      const fontSize = Math.max(12, Math.round(Number.parseFloat(computedStyle.fontSize) || 16))
      const fontWeight = computedStyle.fontWeight || '700'
      const fontFamily = computedStyle.fontFamily || 'sans-serif'
      samplingCtx.clearRect(0, 0, width, height)
      samplingCtx.fillStyle = '#ffffff'
      samplingCtx.textAlign = 'center'
      samplingCtx.textBaseline = 'middle'
      samplingCtx.font = `${fontWeight} ${fontSize}px ${fontFamily}`
      samplingCtx.fillText(text, width / 2, height / 2)

      const sampledPoints = sampleAlphaPixels(samplingCtx, width, height, CELL_SIZE)
      if (sampledPoints.length === 0) return new Set()

      const downsampleStride = Math.ceil(sampledPoints.length / MAX_PARTICLES)
      const reducedPoints =
        downsampleStride > 1
          ? sampledPoints.filter((_, index) => index % downsampleStride === 0)
          : sampledPoints

      const offsetX = targetRect.left - canvasRect.left
      const offsetY = targetRect.top - canvasRect.top

      const s = stateRef.current
      const cells = new Set<string>()
      const visuals = new Map<string, CellVisual>()

      for (const point of reducedPoints) {
        const x = point.x + offsetX
        const y = point.y + offsetY
        const cellX = Math.round(x / CELL_SIZE)
        const cellY = Math.round(y / CELL_SIZE)
        const key = toCellKey(cellX, cellY)

        if (!cells.has(key)) {
          cells.add(key)
          visuals.set(key, { x: cellX, y: cellY, alpha: 1, target: 1 })
        }
      }

      s.currentCells = cells
      s.visuals = visuals
      return cells
    }

    function updateCellVisuals() {
      const visuals = stateRef.current.visuals
      for (const [key, visual] of visuals) {
        visual.alpha += (visual.target - visual.alpha) * 0.2
        if (visual.target <= 0 && visual.alpha < 0.02) {
          visuals.delete(key)
        }
      }
    }

    function applyGenerationTargets(nextCells: Set<string>) {
      const visuals = stateRef.current.visuals
      for (const [key, visual] of visuals) {
        visual.target = nextCells.has(key) ? 1 : 0
      }
      for (const key of nextCells) {
        if (!visuals.has(key)) {
          const { x, y } = fromCellKey(key)
          visuals.set(key, { x, y, alpha: 0, target: 1 })
        }
      }
    }

    function drawCells(ctx: CanvasRenderingContext2D, canvasAlpha: number) {
      const visuals = stateRef.current.visuals
      if (visuals.size === 0) return
      ctx.fillStyle = stateRef.current.cellColor
      for (const visual of visuals.values()) {
        if (visual.alpha <= 0.01) continue
        ctx.globalAlpha = canvasAlpha * visual.alpha
        ctx.fillRect(visual.x * CELL_SIZE, visual.y * CELL_SIZE, CELL_SIZE, CELL_SIZE)
      }
      ctx.globalAlpha = 1
    }

    function drawFrame() {
      const s = stateRef.current
      if (!s.ctx) return
      const { width, height } = s.size

      s.ctx.save()
      s.ctx.setTransform(s.dpr, 0, 0, s.dpr, 0, 0)
      s.ctx.clearRect(0, 0, width, height)

      const phaseNow = s.phase
      if (phaseNow === 'pixelate' || phaseNow === 'gol' || phaseNow === 'fading') {
        drawCells(s.ctx, s.overlayAlpha)
      }

      s.ctx.restore()
    }

    function animate(now: number) {
      const s = stateRef.current
      if (s.phase === 'idle') {
        stopLoop()
        clearCanvas()
        return
      }

      s.lastFrame = now

      if (s.phase === 'pixelate') {
        const elapsed = now - s.pixelateStart
        updateCellVisuals()

        if (elapsed >= PIXELATE_DURATION) {
          applyPhase('gol')
          s.golStart = now
          s.lastGolTick = now
        }
      } else if (s.phase === 'gol') {
        if (now - s.lastGolTick >= GOL_TICK_MS) {
          const nextCells = computeNextGeneration(s.currentCells)
          s.currentCells = nextCells
          applyGenerationTargets(nextCells)
          s.lastGolTick = now
        }

        updateCellVisuals()

        if (now - s.golStart >= GOL_DURATION) {
          applyPhase('fading')
          s.fadeStart = now
          s.overlayAlpha = 1
        }
      } else if (s.phase === 'fading') {
        const fadeElapsed = now - s.fadeStart
        const fadeT = Math.min(1, fadeElapsed / FADE_DURATION)
        s.overlayAlpha = 1 - fadeT
        updateCellVisuals()

        if (fadeT >= 1) {
          s.currentCells = new Set()
          s.visuals = new Map()
          s.overlayAlpha = 1
          applyPhase('idle')
          clearCanvas()
          stopLoop()
          return
        }
      }

      drawFrame()
      s.raf = requestAnimationFrame(animate)
    }

    function triggerAnimation() {
      if (disabled || stateRef.current.phase !== 'idle') return
      if (!configureCanvas()) return

      const textColor = window
        .getComputedStyle(document.documentElement)
        .getPropertyValue('--color-text-primary')
        .trim()
      stateRef.current.cellColor = textColor || '#f5f5f5'

      const initialCells = createCellsFromText()
      if (initialCells.size === 0) return

      const s = stateRef.current
      s.overlayAlpha = 1

      const start = performance.now()
      s.pixelateStart = start
      s.lastFrame = start

      applyPhase('pixelate')
      stopLoop()
      s.raf = requestAnimationFrame(animate)
    }

    useImperativeHandle(
      ref,
      () => ({
        triggerAnimation,
      }),
      // eslint-disable-next-line react-hooks/exhaustive-deps
      [disabled, text],
    )

    useEffect(() => {
      const handleResize = () => {
        if (stateRef.current.phase !== 'idle') {
          configureCanvas()
        }
      }
      window.addEventListener('resize', handleResize)
      return () => {
        window.removeEventListener('resize', handleResize)
      }
    }, [])

    useEffect(() => {
      return () => {
        stopLoop()
      }
    }, [])

    return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 z-20 h-full w-full" />
  },
)

HeroTitleAnimation.displayName = 'HeroTitleAnimation'
