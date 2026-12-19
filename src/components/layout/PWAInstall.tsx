import { useEffect, useState } from 'react'
import { Download } from 'lucide-react'

type InstallPrompt = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> }

export default function PWAInstall() {
  const [prompt, setPrompt] = useState<InstallPrompt | null>(null)
  useEffect(() => {
    const onInstall = (event: Event) => { event.preventDefault(); setPrompt(event as InstallPrompt) }
    window.addEventListener('beforeinstallprompt', onInstall)
    return () => window.removeEventListener('beforeinstallprompt', onInstall)
  }, [])
  if (!prompt) return null
  return <button className="icon-button install-button" type="button" aria-label="Install portfolio app" title="Install app" onClick={async () => { await prompt.prompt(); await prompt.userChoice; setPrompt(null) }}><Download size={17}/></button>
}
