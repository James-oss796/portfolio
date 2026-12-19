import { useEffect, useState } from 'react'
import { ArrowUpRight, Code2 } from 'lucide-react'
import { profile } from '../../data/content'

type GitHubRepo = { name: string; html_url: string; description: string | null; language: string | null }
const highlighted = new Map([['gwenbooks', 'GwenBooks'], ['koditrack', 'KodiTrack'], ['web3_pesachain', 'PesaChain']])

export default function RepositoryHighlights() {
  const [repos, setRepos] = useState<GitHubRepo[] | null>(null)
  useEffect(() => {
    const controller = new AbortController()
    fetch(`https://api.github.com/users/${profile.githubName}/repos?sort=updated&per_page=100`, { headers: { Accept: 'application/vnd.github+json' }, signal: controller.signal })
      .then(async (response) => { if (!response.ok) throw new Error('GitHub repositories unavailable'); const value: unknown = await response.json(); if (!Array.isArray(value)) throw new Error('Invalid public repositories response'); return value.filter((item): item is GitHubRepo => typeof item === 'object' && item !== null && 'name' in item && 'html_url' in item && typeof item.name === 'string' && typeof item.html_url === 'string').filter((item) => highlighted.has(item.name.toLowerCase())) })
      .then(setRepos).catch(() => undefined)
    return () => controller.abort()
  }, [])
  if (!repos?.length) return null
  const ordered = [...repos].sort((a, b) => [...highlighted.keys()].indexOf(a.name.toLowerCase()) - [...highlighted.keys()].indexOf(b.name.toLowerCase()))
  return <section className="github-repositories"><div className="github-repositories-heading"><div><span className="eyebrow">PUBLIC REPOSITORY HIGHLIGHTS</span><h2>Open work on <em>GitHub.</em></h2></div><a href={profile.github} target="_blank" rel="noreferrer" className="text-link">All repositories <ArrowUpRight size={15}/></a></div><div className="github-repository-grid">{ordered.map((repo) => <a href={repo.html_url} key={repo.name} target="_blank" rel="noreferrer" className="github-repository"><span><Code2 size={16}/>{repo.language ?? 'Public repository'}</span><b>{highlighted.get(repo.name.toLowerCase()) ?? repo.name}<ArrowUpRight size={15}/></b><small>{repo.description || 'Open the repository to explore the source and project notes.'}</small></a>)}</div></section>
}
