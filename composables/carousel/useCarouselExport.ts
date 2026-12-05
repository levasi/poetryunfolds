import {
  blobsToZipDownload,
  elementToPngBlob,
  slideFilename,
} from '~/composables/carousel/useCarouselGenerator'

export interface CarouselExportZipOptions {
  title: string
  slideCount: number
  canvasSize: { width: number; height: number }
  getCaptureRoot: () => HTMLElement | null
  setExportIndex?: (index: number) => void
}

/** Capture each carousel slide as PNG and download a ZIP. */
export async function exportCarouselSlidesZip(opts: CarouselExportZipOptions): Promise<void> {
  const files: Array<{ name: string; blob: Blob }> = []

  for (let i = 0; i < opts.slideCount; i++) {
    opts.setExportIndex?.(i)
    await nextTick()
    await new Promise<void>((r) => requestAnimationFrame(() => r()))
    await document.fonts.ready
    const el = opts.getCaptureRoot()
    if (!el) throw new Error('capture root')
    const blob = await elementToPngBlob(el, { scale: 2, ...opts.canvasSize })
    files.push({ name: slideFilename(opts.title, i), blob })
  }

  const zipName = `${opts.title.replace(/\s+/g, '-').slice(0, 40) || 'poem'}-insta-post.zip`
  await blobsToZipDownload(files, zipName)
}
