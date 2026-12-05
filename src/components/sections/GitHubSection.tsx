'use client'

import { useEffect, useState } from 'react'
import { useInView } from '@/hooks/useInView'
import { githubProfileStats } from '@/data/portfolio'
import SectionHeading from '@/components/ui/SectionHeading'
import { Github, GitBranch, FolderGit2, ArrowUpRight } from 'lucide-react'

interface LiveGitHubState {
  publicRepos: number
  followers: number | null
}

export default function GitHubSection() {
  const { ref, isInView } = useInView({ threshold: 0.08 })
  const [stats, setStats] = useState<LiveGitHubState>({
    publicRepos: githubProfileStats.fallbackPublicRepos,
    followers: null,
  })

  useEffect(() => {
    let cancelled = false
    fetch(`https://api.github.com/users/${githubProfileStats.username}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data && typeof data.public_repos === 'number') {
          setStats({
            publicRepos: data.public_repos,
            followers: typeof data.followers === 'number' ? data.followers : null,
          })
        }
      })
      .catch(() => {
        // Retain verified static fallback silently
      })
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <section
      id="github"
      className="py-20 sm:py-24 relative overflow-hidden"
      ref={ref as React.RefObject<HTMLElement>}
    >
      <div
        className={`max-w-6xl mx-auto px-4 sm:px-6 transition-all duration-700 ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <SectionHeading
          eyebrow="// 05. github_activity"
          title="GitHub &"
          highlight="Open Source"
          subtitle="Public repositories and full-stack builds maintained under github.com/nameissatya."
        />

        <div className="rounded-2xl border border-border-subtle bg-bg-secondary p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border-subtle">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-accent-cyan/10 border border-accent-cyan/30 flex items-center justify-center">
                <Github size={20} className="text-accent-cyan" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-text-primary">
                  @{githubProfileStats.username}
                </h3>
                <p className="font-mono text-xs text-text-muted">
                  {stats.publicRepos} Public Repositories
                  {stats.followers !== null ? ` · ${stats.followers} Followers` : ''}
                </p>
              </div>
            </div>

            <a
              href={githubProfileStats.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs px-4 py-2 rounded-lg border border-accent-cyan/40 bg-accent-cyan/10 text-accent-cyan hover:bg-accent-cyan/20 transition-colors w-fit"
            >
              <GitBranch size={14} aria-hidden="true" />
              View GitHub Profile
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mt-6">
            {githubProfileStats.featuredRepositories.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 rounded-xl border border-border-subtle bg-bg-tertiary/50 hover:border-border-hover transition-colors flex flex-col justify-between gap-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <FolderGit2 size={15} className="text-accent-cyan shrink-0" aria-hidden="true" />
                    <span className="font-mono text-sm font-semibold text-text-primary group-hover:text-accent-cyan transition-colors">
                      {repo.name}
                    </span>
                  </div>
                  <span className="font-mono text-xs px-2 py-0.5 rounded bg-bg-secondary border border-border-subtle text-text-muted shrink-0">
                    {repo.language}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-text-secondary">{repo.summary}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
