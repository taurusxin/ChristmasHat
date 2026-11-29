'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Canvas, FabricImage } from 'fabric'

export type ExportFormat = 'png' | 'jpeg'

const CANVAS_CONFIG = {
  maxWidth: {
    mobile: 800,
    desktop: 1600,
  },
  hat: {
    initialTop: 40,
    cornerColor: '#c41e3a',
    cornerStrokeColor: '#ffffff',
    borderColor: '#c41e3a',
    cornerStyle: 'circle' as const,
    transparentCorners: false,
    cornerSizeDesktop: 16,
    cornerSizeMobile: 24,
    touchCornerSize: 36,
    padding: 4,
  },
}

function loadHtmlImage(src: string, crossOrigin?: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new window.Image()
    if (crossOrigin) {
      img.crossOrigin = crossOrigin
    }
    img.onload = () => resolve(img)
    img.onerror = (err) => reject(err)
    img.src = src
  })
}

export function useCanvasEditor(isMobile: boolean) {
  const canvasRef = useRef<Canvas | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const logicalSizeRef = useRef<{ width: number; height: number }>({ width: 0, height: 0 })
  const isMobileRef = useRef(isMobile)

  const [isCanvasReady, setIsCanvasReady] = useState(false)
  const [hatCount, setHatCount] = useState(0)
  const [hasSelection, setHasSelection] = useState(false)

  useEffect(() => {
    isMobileRef.current = isMobile
  }, [isMobile])

  const fitCanvasToContainer = useCallback(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    const { width, height } = logicalSizeRef.current
    if (!canvas || !container || width === 0 || height === 0) return

    const availableWidth = Math.max(container.clientWidth, 240)
    const displayWidth = Math.min(availableWidth, width)
    const displayHeight = Math.round((displayWidth / width) * height)

    canvas.setDimensions(
      { width: `${displayWidth}px`, height: `${displayHeight}px` },
      { cssOnly: true }
    )
    canvas.calcOffset()
    canvas.requestRenderAll()
  }, [])

  // Keep canvas responsively scaled on container resize
  useEffect(() => {
    const container = containerRef.current
    if (!container || typeof ResizeObserver === 'undefined') return

    const observer = new ResizeObserver(() => {
      fitCanvasToContainer()
    })
    observer.observe(container)
    return () => observer.disconnect()
  }, [fitCanvasToContainer, isCanvasReady])

  const syncStats = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) {
      setHatCount(0)
      setHasSelection(false)
      return
    }
    const objects = canvas.getObjects()
    setHatCount(objects.length)
    setHasSelection(Boolean(canvas.getActiveObject()))
  }, [])

  const dispose = useCallback(() => {
    if (canvasRef.current) {
      canvasRef.current.dispose()
      canvasRef.current = null
    }
    logicalSizeRef.current = { width: 0, height: 0 }
    setIsCanvasReady(false)
    setHatCount(0)
    setHasSelection(false)
  }, [])

  useEffect(() => {
    return () => {
      if (canvasRef.current) {
        canvasRef.current.dispose()
        canvasRef.current = null
      }
    }
  }, [])

  const initCanvas = useCallback(
    async (canvasEl: HTMLCanvasElement, imgSrc: string) => {
      const imgEl = await loadHtmlImage(imgSrc)
      const naturalW = imgEl.naturalWidth || imgEl.width
      const naturalH = imgEl.naturalHeight || imgEl.height

      const maxWidth = isMobileRef.current
        ? CANVAS_CONFIG.maxWidth.mobile
        : CANVAS_CONFIG.maxWidth.desktop

      const scale = naturalW > maxWidth ? maxWidth / naturalW : 1
      const targetWidth = Math.round(naturalW * scale)
      const targetHeight = Math.round(naturalH * scale)

      // Dispose previous Fabric instance to prevent memory leaks
      if (canvasRef.current) {
        canvasRef.current.dispose()
        canvasRef.current = null
      }

      const canvas = new Canvas(canvasEl, {
        width: targetWidth,
        height: targetHeight,
        selection: !isMobileRef.current,
        allowTouchScrolling: isMobileRef.current,
        stopContextMenu: true,
        fireRightClick: false,
        fireMiddleClick: false,
        preserveObjectStacking: true,
      })

      const backgroundImage = new FabricImage(imgEl, {
        scaleX: scale,
        scaleY: scale,
        left: 0,
        top: 0,
        originX: 'left',
        originY: 'top',
        selectable: false,
        evented: false,
      })

      canvas.backgroundImage = backgroundImage
      canvas.requestRenderAll()

      canvas.on('selection:created', syncStats)
      canvas.on('selection:updated', syncStats)
      canvas.on('selection:cleared', syncStats)
      canvas.on('object:added', syncStats)
      canvas.on('object:removed', syncStats)

      canvasRef.current = canvas
      logicalSizeRef.current = { width: targetWidth, height: targetHeight }
      setIsCanvasReady(true)
      syncStats()

      requestAnimationFrame(() => {
        fitCanvasToContainer()
      })
    },
    [fitCanvasToContainer, syncStats]
  )

  const createHatObject = useCallback(async (hatUrl: string, offsetIndex = 0) => {
    const { width } = logicalSizeRef.current
    const hatImgEl = await loadHtmlImage(hatUrl, 'anonymous')
    const naturalW = hatImgEl.naturalWidth || hatImgEl.width || 200
    const initialScale = (width * 0.48) / naturalW

    const hat = new FabricImage(hatImgEl, {
      top: CANVAS_CONFIG.hat.initialTop + offsetIndex * 28,
      left: width / 2 + offsetIndex * 24,
      originX: 'center',
      originY: 'top',
      scaleX: initialScale,
      scaleY: initialScale,
      cornerColor: CANVAS_CONFIG.hat.cornerColor,
      cornerStrokeColor: CANVAS_CONFIG.hat.cornerStrokeColor,
      borderColor: CANVAS_CONFIG.hat.borderColor,
      cornerStyle: CANVAS_CONFIG.hat.cornerStyle,
      transparentCorners: CANVAS_CONFIG.hat.transparentCorners,
      cornerSize: isMobileRef.current
        ? CANVAS_CONFIG.hat.cornerSizeMobile
        : CANVAS_CONFIG.hat.cornerSizeDesktop,
      touchCornerSize: CANVAS_CONFIG.hat.touchCornerSize,
      padding: CANVAS_CONFIG.hat.padding,
      borderScaleFactor: 2,
    })

    hat.setControlVisible('mt', false)
    return hat
  }, [])

  const applyHat = useCallback(
    async (hatUrl: string, mode: 'replace' | 'add' = 'replace') => {
      const canvas = canvasRef.current
      if (!canvas) return

      const existingObjects = canvas.getObjects()

      if (mode === 'replace' && existingObjects.length > 0) {
        const target =
          (canvas.getActiveObject() as FabricImage | undefined) ??
          (existingObjects[existingObjects.length - 1] as FabricImage)

        // Preserve user's adjusted position, angle, flip, and visual width when swapping styles
        const prevLeft = target.left
        const prevTop = target.top
        const prevAngle = target.angle
        const prevFlipX = target.flipX
        const prevScaledWidth = target.getScaledWidth()

        const newHat = await createHatObject(hatUrl, 0)
        const naturalW = newHat.width || 200
        const matchedScale = prevScaledWidth / naturalW

        newHat.set({
          left: prevLeft,
          top: prevTop,
          angle: prevAngle,
          flipX: prevFlipX,
          scaleX: matchedScale,
          scaleY: matchedScale,
        })

        canvas.remove(target)
        canvas.add(newHat)
        canvas.setActiveObject(newHat)
        canvas.requestRenderAll()
        syncStats()
        return
      }

      const newHat = await createHatObject(hatUrl, mode === 'add' ? existingObjects.length : 0)
      canvas.add(newHat)
      canvas.setActiveObject(newHat)
      canvas.requestRenderAll()
      syncStats()
    },
    [createHatObject, syncStats]
  )

  const flipActiveHat = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const target = canvas.getActiveObject() ?? canvas.getObjects().at(-1)
    if (!target) return
    target.set('flipX', !target.flipX)
    canvas.setActiveObject(target)
    canvas.requestRenderAll()
  }, [])

  const centerActiveHat = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const target = canvas.getActiveObject() ?? canvas.getObjects().at(-1)
    if (!target) return
    const { width } = logicalSizeRef.current
    target.set({
      left: width / 2,
      top: CANVAS_CONFIG.hat.initialTop,
      angle: 0,
    })
    target.setCoords()
    canvas.setActiveObject(target)
    canvas.requestRenderAll()
  }, [])

  const deleteActiveHat = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const activeObjects = canvas.getActiveObjects()
    if (activeObjects.length === 0) return
    activeObjects.forEach((obj) => canvas.remove(obj))
    canvas.discardActiveObject()
    canvas.requestRenderAll()
    syncStats()
  }, [syncStats])

  const resetHats = useCallback(
    async (hatUrl: string) => {
      const canvas = canvasRef.current
      if (!canvas) return
      canvas.getObjects().forEach((obj) => canvas.remove(obj))
      const freshHat = await createHatObject(hatUrl, 0)
      canvas.add(freshHat)
      canvas.setActiveObject(freshHat)
      canvas.requestRenderAll()
      syncStats()
    },
    [createHatObject, syncStats]
  )

  const exportImage = useCallback((format: ExportFormat = 'png', quality = 0.92): string => {
    const canvas = canvasRef.current
    if (!canvas) return ''

    const prevActive = canvas.getActiveObject()
    canvas.discardActiveObject()
    canvas.renderAll()

    const dataUrl = canvas.toDataURL({
      format,
      quality,
      multiplier: 1,
    })

    if (prevActive) {
      canvas.setActiveObject(prevActive)
      canvas.requestRenderAll()
    }

    return dataUrl
  }, [])

  return {
    containerRef,
    isCanvasReady,
    hatCount,
    hasSelection,
    initCanvas,
    applyHat,
    flipActiveHat,
    centerActiveHat,
    deleteActiveHat,
    resetHats,
    exportImage,
    fitCanvasToContainer,
    dispose,
  }
}
