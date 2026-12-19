import { useEffect, useState } from 'react'
import { Download } from 'lucide-react'
import Button from '../ui/Button'

type InstallPrompt = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> }

export default function PWAInstall() {
  const [prompt, setPrompt] = useState<InstallPrompt | null>(null)
  useEffect(() => {
    const onInstall = (event: Event) => { event.preventDefault(); setPrompt(event as InstallPrompt) }
    window.addEventListener('beforeinstallprompt', onInstall)
    return () => window.removeEventListener('beforeinstallprompt', onInstall)
  }, [])
  if (!prompt) return null
  return <Button className="install-button" type="button" variant="outline" iconOnly ariaLabel="Install portfolio app" tooltip="Install app" leadingIcon={<Download size={17}/>} onClick={async () => { await prompt.prompt(); await prompt.userChoice; setPrompt(null) }}/>
}
