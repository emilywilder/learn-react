export class FadeInAnimation {
    node: HTMLElement
    duration: number
    startTime: number | null
    frameId: number | null

    constructor(node: HTMLElement) {
        this.node = node
        this.duration = 0
        this.startTime = null
        this.frameId = null
    }

    start(duration: number): void {
        this.duration = duration
        this.onProgress(0)
        this.startTime = performance.now()
        this.frameId = requestAnimationFrame(() => this.onFrame())
    }

    onFrame() {
        const timePassed = performance.now() - (this.startTime || 0)
        const progress = Math.min(timePassed / this.duration, 1)
        this.onProgress(progress)
        if (progress === 1) {
            this.stop()
        } else {
            // We still have more frames to paint
            this.frameId = requestAnimationFrame(() => this.onFrame())
        }
    }

    onProgress(progress: number | null) {
        if (progress) {
            this.node.style.opacity = progress.toString()
        }
    }

    stop() {
        this.frameId && cancelAnimationFrame(this.frameId)
        this.startTime = null
        this.frameId = null
        this.duration = 0
    }
}
