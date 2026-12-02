'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { saveAs } from 'file-saver'
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Crosshair,
  Download,
  ExternalLink,
  FlipHorizontal2,
  ImagePlus,
  Loader2,
  PlusCircle,
  RotateCcw,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react'
import { useCanvasEditor, type ExportFormat } from '@/hooks/useCanvasEditor'
import { useHatCounter } from '@/hooks/useHatCounter'
import { useHatManager } from '@/hooks/useHatManager'
import { useIsMobile } from '@/hooks/useIsMobile'
import { trackEvent } from '@/lib/analytics'
import type { Dictionary, Locale } from '@/lib/i18n'
import { LiveCounterBadge } from './LiveCounterBadge'

interface ChristmasHatStudioProps {
  locale: Locale
  dict: Dictionary
}

function readFileAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result || ''))
    reader.onerror = () => reject(new Error('Failed to read image file'))
    reader.readAsDataURL(file)
  })
}

export function ChristmasHatStudio({ locale, dict }: ChristmasHatStudioProps) {
  const isMobile = useIsMobile(768)
  const { hatList, currentHat, selectHat } = useHatManager()
  const {
    count: totalCreatedCount,
    isConnected: isCounterLive,
    pops: counterPops,
    bumpKey: counterBumpKey,
    lastCreatedNumber,
    reportCreation,
  } = useHatCounter()

  const {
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
  } = useCanvasEditor(isMobile)

  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const canvasHostRef = useRef<HTMLDivElement | null>(null)
  const carouselRef = useRef<HTMLDivElement | null>(null)

  const [imageName, setImageName] = useState('')
  const [isImageLoading, setIsImageLoading] = useState(false)
  const [uploadError, setUploadError] = useState('')
  const [isDragging, setIsDragging] = useState(false)

  const [exportFormat, setExportFormat] = useState<ExportFormat>('png')
  const [previewOpen, setPreviewOpen] = useState(false)
  const [previewDataUrl, setPreviewDataUrl] = useState('')

  const hasImage = Boolean(imageName)

  const processImageFile = useCallback(
    async (file: File) => {
      if (!file.type.startsWith('image/')) {
        setUploadError(dict.upload.invalidFile)
        return
      }

      setUploadError('')
      setIsImageLoading(true)
      setImageName(file.name || `avatar-${Date.now()}.png`)

      try {
        const dataUrl = await readFileAsDataURL(file)

        // Create a fresh canvas element inside an isolated host so Fabric DOM wrapping never conflicts with React
        const host = canvasHostRef.current
        if (!host) return
        host.innerHTML = ''
        const canvasEl = document.createElement('canvas')
        host.appendChild(canvasEl)

        await initCanvas(canvasEl, dataUrl)
        trackEvent('avatar_upload', { file_type: file.type, locale })

        const initialHatUrl = hatList[currentHat] ?? hatList[0]
        if (initialHatUrl) {
          await applyHat(initialHatUrl, 'replace')
        }
        requestAnimationFrame(() => {
          fitCanvasToContainer()
        })
      } catch (err) {
        console.error('Failed to process uploaded image:', err)
        setUploadError(dict.upload.invalidFile)
        setImageName('')
      } finally {
        setIsImageLoading(false)
      }
    },
    [applyHat, currentHat, dict.upload.invalidFile, fitCanvasToContainer, hatList, initCanvas, locale]
  )

  // Global clipboard paste support (Ctrl+V)
  useEffect(() => {
    const handlePaste = (event: ClipboardEvent) => {
      const items = event.clipboardData?.items
      if (!items) return
      for (const item of items) {
        if (item.type.startsWith('image/')) {
          const file = item.getAsFile()
          if (file) {
            void processImageFile(file)
            break
          }
        }
      }
    }

    window.addEventListener('paste', handlePaste)
    return () => window.removeEventListener('paste', handlePaste)
  }, [processImageFile])

  // Keyboard shortcuts: Delete/Backspace deletes selected hat, Escape closes modal
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && previewOpen) {
        setPreviewOpen(false)
        return
      }
      if (!isCanvasReady || previewOpen) return
      const tag = (event.target as HTMLElement | null)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return

      if ((event.key === 'Delete' || event.key === 'Backspace') && hasSelection) {
        event.preventDefault()
        deleteActiveHat()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [deleteActiveHat, hasSelection, isCanvasReady, previewOpen])

  const handleFileInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      void processImageFile(file)
    }
    // Allow selecting the same file again
    event.target.value = ''
  }

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    setIsDragging(false)
    const file = event.dataTransfer.files?.[0]
    if (file) {
      void processImageFile(file)
    }
  }

  const handleSelectHat = async (index: number) => {
    selectHat(index)
    trackEvent('hat_select', { hat_index: index, locale })
    if (isCanvasReady && hatList[index]) {
      await applyHat(hatList[index], 'replace')
    }
  }

  const handleAddAnotherHat = async () => {
    const hatUrl = hatList[currentHat] ?? hatList[0]
    if (!isCanvasReady || !hatUrl) return
    await applyHat(hatUrl, 'add')
    trackEvent('hat_add_extra', { hat_index: currentHat, total_hats: hatCount + 1, locale })
  }

  const handleFlipHat = () => {
    flipActiveHat()
    trackEvent('hat_flip', { locale })
  }

  const handleResetHats = async () => {
    const hatUrl = hatList[currentHat] ?? hatList[0]
    if (!isCanvasReady || !hatUrl) return
    await resetHats(hatUrl)
  }

  const scrollCarousel = (direction: 'left' | 'right') => {
    const el = carouselRef.current
    if (!el) return
    const offset = direction === 'left' ? -300 : 300
    el.scrollBy({ left: offset, behavior: 'smooth' })
  }

  const openPreview = (format: ExportFormat = exportFormat) => {
    if (!isCanvasReady) return
    const url = exportImage(format, format === 'jpeg' ? 0.92 : 1)
    setPreviewDataUrl(url)
    setPreviewOpen(true)
    trackEvent('avatar_preview', { format, hat_count: hatCount, locale })
    void reportCreation()
  }

  const handleFormatChange = (nextFormat: ExportFormat) => {
    setExportFormat(nextFormat)
    if (previewOpen && isCanvasReady) {
      const url = exportImage(nextFormat, nextFormat === 'jpeg' ? 0.92 : 1)
      setPreviewDataUrl(url)
    }
  }

  const handleDownload = () => {
    if (!isCanvasReady) return
    const url = previewDataUrl || exportImage(exportFormat, exportFormat === 'jpeg' ? 0.92 : 1)
    if (!url) return
    const ext = exportFormat === 'jpeg' ? 'jpg' : 'png'
    saveAs(url, `christmas_hat_${Date.now()}.${ext}`)
    trackEvent('avatar_download', { format: exportFormat, hat_count: hatCount, locale })
  }

  return (
    <section aria-label={dict.title} className="mx-auto max-w-5xl px-4 pt-6 sm:px-6 sm:pt-8">
      {/* Hero Title */}
      <div className="mb-6 text-center sm:mb-8">
        <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-red-200/80 bg-red-50/90 px-3 py-1 text-xs font-semibold text-[#c41e3a] dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{hatList.length} {dict.hats.countLabel}</span>
          </div>
          <LiveCounterBadge
            count={totalCreatedCount}
            isConnected={isCounterLive}
            pops={counterPops}
            bumpKey={counterBumpKey}
            dict={dict}
          />
        </div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {dict.title}
        </h1>
        <p className="mx-auto mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          {dict.heroSubtitle}
        </p>
      </div>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileInputChange}
      />

      {/* Main Studio Card */}
      <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xl shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900/90 dark:shadow-none">
        {/* Step 1: Upload Bar / Dropzone */}
        <div className="border-b border-slate-200/80 p-5 sm:p-6 dark:border-slate-800">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold tracking-wide text-slate-800 uppercase sm:text-base dark:text-slate-100">
              {dict.steps.selectImage}
            </h2>
            {hasImage && (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-[#c41e3a]/40 hover:bg-red-50 hover:text-[#c41e3a] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-red-800 dark:hover:bg-red-950/40 dark:hover:text-red-300 cursor-pointer"
              >
                <ImagePlus className="h-3.5 w-3.5" />
                {dict.upload.changeButton}
              </button>
            )}
          </div>

          {!hasImage ? (
            <div
              role="button"
              tabIndex={0}
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  fileInputRef.current?.click()
                }
              }}
              onDragOver={(e) => {
                e.preventDefault()
                setIsDragging(true)
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition-all sm:py-12 ${
                isDragging
                  ? 'border-[#c41e3a] bg-red-50/70 dark:border-red-500 dark:bg-red-950/30'
                  : 'border-slate-300 bg-slate-50/60 hover:border-[#c41e3a]/60 hover:bg-red-50/30 dark:border-slate-700 dark:bg-slate-800/40 dark:hover:border-red-700 dark:hover:bg-red-950/20'
              }`}
            >
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#c41e3a] to-[#a0162d] text-white shadow-md shadow-red-600/20 transition-transform group-hover:scale-105">
                <Upload className="h-6 w-6" />
              </div>
              <p className="text-sm font-semibold text-slate-800 sm:text-base dark:text-slate-100">
                {isDragging ? dict.upload.dropHint : dict.upload.placeholder}
              </p>
              <p className="mt-1.5 max-w-md text-xs text-slate-500 dark:text-slate-400">
                {dict.upload.supportHint}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#c41e3a] px-4 py-2 text-xs font-semibold text-white shadow-sm transition group-hover:bg-[#a91932]">
                <ImagePlus className="h-4 w-4" />
                {dict.upload.button}
              </span>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200/80 bg-emerald-50/60 px-4 py-2.5 text-xs sm:text-sm dark:border-emerald-900/60 dark:bg-emerald-950/30">
              <div className="flex min-w-0 items-center gap-2 text-emerald-800 dark:text-emerald-300">
                <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                <span className="truncate font-medium">{imageName}</span>
              </div>
              <span className="shrink-0 text-[11px] font-medium text-emerald-700/80 dark:text-emerald-400/80">
                {dict.toolbar.hatCount}: {hatCount}
              </span>
            </div>
          )}

          {uploadError && (
            <p
              role="alert"
              className="mt-3 flex items-center gap-1.5 rounded-xl bg-red-50 px-3.5 py-2 text-xs font-medium text-red-700 dark:bg-red-950/50 dark:text-red-300"
            >
              <AlertTriangle className="h-4 w-4 shrink-0" />
              {uploadError}
            </p>
          )}
        </div>

        {/* Step 2: Hat Selector */}
        <div className="border-b border-slate-200/80 p-5 sm:p-6 dark:border-slate-800">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold tracking-wide text-slate-800 uppercase sm:text-base dark:text-slate-100">
                {dict.steps.selectHat}
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {dict.hats.swipeHint}
              </p>
            </div>
            <div className="hidden items-center gap-1.5 sm:flex">
              <button
                type="button"
                onClick={() => scrollCarousel('left')}
                aria-label={dict.hats.prev}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel('right')}
                aria-label={dict.hats.next}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="flex gap-3 overflow-x-auto pb-2 pt-1 scroll-smooth [scrollbar-width:thin]"
          >
            {hatList.map((hatUrl, index) => {
              const isSelected = currentHat === index
              return (
                <button
                  key={`${hatUrl}-${index}`}
                  type="button"
                  onClick={() => void handleSelectHat(index)}
                  aria-pressed={isSelected}
                  aria-label={`${dict.hats.altPrefix} ${index + 1}`}
                  className={`group relative flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-2xl border p-2 transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#c41e3a] bg-red-50/80 ring-2 ring-[#c41e3a]/30 dark:border-red-500 dark:bg-red-950/40 dark:ring-red-500/30'
                      : 'border-slate-200/90 bg-slate-50/70 hover:border-slate-300 hover:bg-white dark:border-slate-700/80 dark:bg-slate-800/50 dark:hover:border-slate-600 dark:hover:bg-slate-800'
                  }`}
                >
                  {isSelected && (
                    <span className="absolute right-1.5 top-1.5 rounded-full bg-[#c41e3a] px-1.5 py-0.5 text-[10px] font-bold leading-none text-white">
                      {dict.hats.selectedBadge}
                    </span>
                  )}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={hatUrl}
                    alt={`${dict.hats.altPrefix} ${index + 1}`}
                    width={76}
                    height={76}
                    crossOrigin="anonymous"
                    loading={index < 10 ? 'eager' : 'lazy'}
                    decoding="async"
                    className="h-[76px] w-[76px] object-contain transition-transform duration-150 group-hover:scale-105"
                  />
                </button>
              )
            })}
          </div>
        </div>

        {/* Interactive Canvas Panel (always mounted to keep Fabric DOM stable; shown once image uploaded) */}
        <div
          className={
            hasImage ? 'border-b border-slate-200/80 p-5 sm:p-6 dark:border-slate-800' : 'hidden'
          }
          onDragOver={(e) => {
            e.preventDefault()
            setIsDragging(true)
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold tracking-wide text-slate-800 uppercase sm:text-base dark:text-slate-100">
                {dict.steps.previewAndAdjust}
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {dict.toolbar.hint}
              </p>
            </div>

            {/* Canvas Action Toolbar */}
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={handleFlipHat}
                disabled={!isCanvasReady || hatCount === 0}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
              >
                <FlipHorizontal2 className="h-3.5 w-3.5" />
                {dict.toolbar.flipH}
              </button>
              <button
                type="button"
                onClick={centerActiveHat}
                disabled={!isCanvasReady || hatCount === 0}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
              >
                <Crosshair className="h-3.5 w-3.5" />
                {dict.toolbar.center}
              </button>
              <button
                type="button"
                onClick={() => void handleAddAnotherHat()}
                disabled={!isCanvasReady || hatList.length === 0}
                className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-950 cursor-pointer"
              >
                <PlusCircle className="h-3.5 w-3.5" />
                {dict.toolbar.addAnother}
              </button>
              <button
                type="button"
                onClick={deleteActiveHat}
                disabled={!hasSelection}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-red-600 transition hover:border-red-200 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-red-400 dark:hover:border-red-900 dark:hover:bg-red-950/40 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                {dict.toolbar.deleteSelected}
              </button>
              <button
                type="button"
                onClick={() => void handleResetHats()}
                disabled={!isCanvasReady || hatList.length === 0}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {dict.toolbar.reset}
              </button>
            </div>
          </div>

          <div
            ref={containerRef}
            className="canvas-checkerboard relative flex min-h-[260px] w-full items-center justify-center overflow-hidden rounded-2xl border border-slate-200/90 p-2 sm:p-4 dark:border-slate-700/80"
          >
            {isImageLoading && (
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 bg-white/80 backdrop-blur-xs dark:bg-slate-900/80">
                <Loader2 className="h-7 w-7 animate-spin text-[#c41e3a]" />
                <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                  {dict.upload.processing}
                </span>
              </div>
            )}
            <div ref={canvasHostRef} className="canvas-stage mx-auto" />
          </div>
        </div>

        {/* Step 3: Export Controls */}
        <div className="flex flex-col items-stretch justify-between gap-4 bg-slate-50/70 p-5 sm:flex-row sm:items-center sm:p-6 dark:bg-slate-900/50">
          <div>
            <h2 className="text-sm font-bold tracking-wide text-slate-800 uppercase sm:text-base dark:text-slate-100">
              {dict.steps.download}
            </h2>
            <div className="mt-2 flex items-center gap-2">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {dict.export.formatLabel}:
              </span>
              <div
                role="radiogroup"
                aria-label={dict.export.formatLabel}
                className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-xs dark:border-slate-700 dark:bg-slate-800"
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={exportFormat === 'png'}
                  onClick={() => handleFormatChange('png')}
                  className={`rounded-md px-2.5 py-1 font-medium transition cursor-pointer ${
                    exportFormat === 'png'
                      ? 'bg-[#c41e3a] text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {dict.export.formatPng}
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={exportFormat === 'jpeg'}
                  onClick={() => handleFormatChange('jpeg')}
                  className={`rounded-md px-2.5 py-1 font-medium transition cursor-pointer ${
                    exportFormat === 'jpeg'
                      ? 'bg-[#c41e3a] text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {dict.export.formatJpeg}
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            disabled={!isCanvasReady}
            onClick={() => openPreview(exportFormat)}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#c41e3a] to-[#a91932] px-6 py-3 text-sm font-bold text-white shadow-md shadow-red-600/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
          >
            <Download className="h-4 w-4" />
            {dict.export.saveButton}
          </button>
        </div>
      </div>

      {/* Creator Notice & Blog Link (preserved from reference project) */}
      <aside className="mt-5 flex flex-col items-start justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white/90 px-5 py-4 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900/70">
        <div className="space-y-1 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
          <span className="inline-block rounded-md bg-red-50 px-2 py-0.5 text-[11px] font-semibold text-[#c41e3a] dark:bg-red-950/60 dark:text-red-300">
            {dict.notice.badge}
          </span>
          <p>{dict.notice.text}</p>
        </div>
        <a
          href="https://www.taurusxin.com/"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('blog_click', { location: 'notice', locale })}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#c41e3a]/30 bg-red-50/70 px-4 py-2 text-xs font-semibold text-[#c41e3a] transition hover:bg-[#c41e3a] hover:text-white dark:border-red-900/70 dark:bg-red-950/40 dark:text-red-300 dark:hover:bg-red-700 dark:hover:text-white"
        >
          {dict.notice.goToBlog}
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </aside>

      {/* Preview & Save Modal */}
      {previewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="save-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPreviewOpen(false)
          }}
        >
          <div className="relative flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
              <h3
                id="save-dialog-title"
                className="text-base font-bold text-slate-900 dark:text-white"
              >
                {dict.export.dialogTitle}
              </h3>
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                aria-label={dict.export.close}
                className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-5">
              {lastCreatedNumber !== null && (
                <div className="mb-3 flex items-center justify-center">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200/80 bg-red-50/90 px-3 py-1 text-xs font-semibold text-[#c41e3a] dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-300">
                    <span aria-hidden="true">🎉</span>
                    <span>
                      {dict.counter.createdPrefix}
                      <strong className="mx-0.5 font-extrabold tabular-nums">
                        {lastCreatedNumber.toLocaleString(dict.htmlLang)}
                      </strong>
                      {dict.counter.createdSuffix}
                    </span>
                    <span className="rounded-full bg-[#c41e3a] px-1.5 py-0.5 text-[10px] font-bold leading-none text-white">
                      +1
                    </span>
                  </span>
                </div>
              )}

              <p className="mb-3 text-center text-xs font-medium text-slate-600 sm:text-sm dark:text-slate-300">
                {isMobile ? dict.export.mobileHint : dict.export.desktopHint}
              </p>

              <div className="canvas-checkerboard flex items-center justify-center overflow-hidden rounded-2xl border border-slate-200 p-2 dark:border-slate-700">
                {previewDataUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={previewDataUrl}
                    alt={dict.title}
                    className="max-h-[52vh] w-auto rounded-lg object-contain"
                  />
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50/70 px-5 py-4 dark:border-slate-800 dark:bg-slate-900/70">
              <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-xs dark:border-slate-700 dark:bg-slate-800">
                <button
                  type="button"
                  onClick={() => handleFormatChange('png')}
                  className={`rounded-md px-2.5 py-1 font-medium transition cursor-pointer ${
                    exportFormat === 'png'
                      ? 'bg-[#c41e3a] text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  PNG
                </button>
                <button
                  type="button"
                  onClick={() => handleFormatChange('jpeg')}
                  className={`rounded-md px-2.5 py-1 font-medium transition cursor-pointer ${
                    exportFormat === 'jpeg'
                      ? 'bg-[#c41e3a] text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  JPG
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewOpen(false)}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                >
                  {dict.export.close}
                </button>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#c41e3a] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#a91932] cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  {dict.export.downloadLocal}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
