const TIMEOUT_MS = 2000

// Kodni yangi worker'da ishga tushiradi. To'xtatish funksiyasini qaytaradi.
export const runInWorker = (job, onMessage) => {
  const worker = new Worker(new URL('./js.worker.js', import.meta.url), { type: 'module' })
  let done = false
  // Tayyor bo'lgach ham biroz kutiladi: setTimeout va Promise natijalari yetib kelsin.
  const timer = setTimeout(() => {
    worker.terminate()
    if (!done) onMessage({ type: 'error', text: `Kod ${TIMEOUT_MS / 1000} soniyada tugamadi. Cheksiz sikl yo'qmi?` })
    onMessage({ type: 'end' })
  }, TIMEOUT_MS)
  worker.onmessage = ({ data }) => {
    if (data.type === 'done') { done = true; onMessage({ type: 'ready' }) } else onMessage(data)
  }
  worker.onerror = (event) => { done = true; onMessage({ type: 'error', text: event.message }) }
  worker.postMessage(job)
  return () => { clearTimeout(timer); worker.terminate() }
}
