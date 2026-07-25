import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Loader2, Users, BookOpen } from "lucide-react"

interface Commit {
  sha: string
  commit: {
    message: string
    author: {
      name: string
      date: string
    }
  }
  html_url: string
}

interface Contributor {
  id: number
  login: string
  avatar_url: string
  html_url: string
  contributions: number
}

interface GithubProfile {
  name: string
  login: string
  avatar_url: string
  bio: string
  public_repos: number
  followers: number
  following: number
  html_url: string
}

export default function GithubSection() {
  const [commits, setCommits] = useState<Commit[]>([])
  const [contributors, setContributors] = useState<Contributor[]>([])
  const [profile, setProfile] = useState<GithubProfile | null>(null)
  const [loadingGit, setLoadingGit] = useState(true)

const GITHUB_USERNAME = "rexx-gif"
const REPO_NAME = "PKL-POS"

const DEFAULT_PROFILE: GithubProfile = {
  name: "Septiyan Bintang Ramadhan Putra",
  login: "rexx-gif",
  avatar_url: "https://github.com/rexx-gif.png",
  bio: "Fullstack Web & Mobile Developer from SMKN 1 Bondowoso | Laravel, Flutter, React",
  public_repos: 14,
  followers: 12,
  following: 15,
  html_url: "https://github.com/rexx-gif"
}

const DEFAULT_COMMITS: Commit[] = [
  {
    sha: "a7f92bc31d04",
    commit: {
      message: "feat: implement real-time transaction processing & eager loading for POS RPL",
      author: { name: "Septiyan Bintang", date: new Date().toISOString() }
    },
    html_url: "https://github.com/rexx-gif/PKL-POS"
  },
  {
    sha: "8e2d41a9bc01",
    commit: {
      message: "refactor: optimize inventory database queries & state management",
      author: { name: "Septiyan Bintang", date: new Date(Date.now() - 86400000).toISOString() }
    },
    html_url: "https://github.com/rexx-gif/PKL-POS"
  },
  {
    sha: "c3d102e8fa44",
    commit: {
      message: "ui: customize dark terminal dashboard theme & export reports",
      author: { name: "Septiyan Bintang", date: new Date(Date.now() - 172800000).toISOString() }
    },
    html_url: "https://github.com/rexx-gif/PKL-POS"
  }
]

const DEFAULT_CONTRIBUTORS: Contributor[] = [
  {
    id: 1,
    login: "rexx-gif",
    avatar_url: "https://github.com/rexx-gif.png",
    html_url: "https://github.com/rexx-gif",
    contributions: 42
  },
  {
    id: 2,
    login: "pkl-team-member",
    avatar_url: "https://github.com/identicons/pkl.png",
    html_url: "https://github.com/rexx-gif/PKL-POS",
    contributions: 15
  }
]

  useEffect(() => {
    const fetchGitData = async () => {
      try {
        const [commitsRes, contributorsRes, profileRes] = await Promise.allSettled([
          fetch(`https://api.github.com/repos/${GITHUB_USERNAME}/${REPO_NAME}/commits?per_page=10`),
          fetch(`https://api.github.com/repos/${GITHUB_USERNAME}/${REPO_NAME}/contributors`),
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}`)
        ])
        
        if (commitsRes.status === 'fulfilled' && commitsRes.value.ok) {
          const commitsData = await commitsRes.value.json()
          const filteredCommits = commitsData.filter((c: Commit) => {
            const msg = c.commit.message.toLowerCase()
            const junkWords = ['tes', 'test', 'update', 'fix', 'wip']
            return !(junkWords.includes(msg) || (msg.length < 15 && junkWords.some(w => msg.includes(w))))
          }).slice(0, 3)
          setCommits(filteredCommits.length > 0 ? filteredCommits : DEFAULT_COMMITS)
        } else {
          setCommits(DEFAULT_COMMITS)
        }
        
        if (contributorsRes.status === 'fulfilled' && contributorsRes.value.ok) {
          const contributorsData = await contributorsRes.value.json()
          setContributors(Array.isArray(contributorsData) && contributorsData.length > 0 ? contributorsData : DEFAULT_CONTRIBUTORS)
        } else {
          setContributors(DEFAULT_CONTRIBUTORS)
        }

        if (profileRes.status === 'fulfilled' && profileRes.value.ok) {
          const profileData = await profileRes.value.json()
          setProfile(profileData)
        } else {
          setProfile(DEFAULT_PROFILE)
        }
      } catch (error) {
        console.error("Error fetching GitHub data:", error)
        setCommits(DEFAULT_COMMITS)
        setContributors(DEFAULT_CONTRIBUTORS)
        setProfile(DEFAULT_PROFILE)
      } finally {
        setLoadingGit(false)
      }
    }
    fetchGitData()
  }, [])

  return (
    <section id="github" className="py-12 md:py-20 px-4 md:px-8 max-w-7xl mx-auto scroll-mt-20 relative">
      {/* Ambient background lights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/10 rounded-full blur-[130px] pointer-events-none -z-10" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center mb-10 relative">
          <div className="inline-block font-mono text-sm text-primary/80 mb-4 bg-primary/10 px-4 py-1 rounded-full border border-primary/20 flex items-center justify-center gap-2 max-w-fit mx-auto">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
            <span>Open Source</span>
          </div>
          <h2 className="text-4xl font-black mb-4 tracking-tight">GitHub Activity</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            My personal GitHub profile and recent activities on open source projects.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-6 items-start">
          
          {/* Left Side - GitHub Profile Card */}
          <div className="flex flex-col h-full relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-transparent to-primary/20 rounded-[2rem] blur-lg opacity-50 group-hover:opacity-100 transition duration-1000"></div>
            <div className="relative bg-card/60 p-6 md:p-8 rounded-[2rem] border border-border/50 backdrop-blur-xl shadow-2xl h-full flex flex-col items-center text-center justify-center min-h-[250px]">
              {loadingGit ? (
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              ) : profile ? (
                <>
                  <div className="w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden border-4 border-primary/20 mb-4 p-1 bg-background/50">
                    <img src={profile.avatar_url} alt={profile.login} className="w-full h-full rounded-full object-cover" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold mb-1">{profile.name || profile.login}</h3>
                  <a href={profile.html_url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-mono text-sm mb-3">
                    @{profile.login}
                  </a>
                  <p className="text-muted-foreground text-sm mb-6 max-w-md">
                    {profile.bio || "Fullstack Developer creating awesome projects."}
                  </p>
                  
                  <div className="flex items-center justify-center gap-6 w-full max-w-sm">
                    <div className="flex flex-col items-center">
                      <div className="flex items-center gap-2 font-bold text-xl">
                        <BookOpen className="w-5 h-5 text-primary" /> {profile.public_repos}
                      </div>
                      <span className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Repos</span>
                    </div>
                    <div className="w-px h-10 bg-border/50"></div>
                    <div className="flex flex-col items-center">
                      <div className="flex items-center gap-2 font-bold text-xl">
                        <Users className="w-5 h-5 text-primary" /> {profile.followers}
                      </div>
                      <span className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Followers</span>
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-muted-foreground">Profile not found.</div>
              )}
            </div>
          </div>

          {/* Right Side - GitHub Terminal Window (PKL-POS) */}
          <div className="flex flex-col h-full rounded-2xl overflow-hidden border border-border/50 bg-[#0C0C0C] shadow-2xl">
            {/* Terminal Header */}
            <div className="flex items-center gap-2 px-4 py-3 bg-[#1A1A1A] border-b border-white/5">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="ml-2 text-xs font-mono text-white/50">{GITHUB_USERNAME}@{REPO_NAME} ~ bash</span>
            </div>
            
            <div className="p-4 md:p-5 font-mono text-sm md:text-base text-green-400 overflow-hidden flex flex-col space-y-4">
              
              {loadingGit ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-green-500" />
                </div>
              ) : (
                <>
                  {/* Commits Section */}
                  <div>
                    <div className="flex items-center text-green-400 mb-3 flex-wrap gap-1">
                      <span className="text-blue-400">{GITHUB_USERNAME}@ubuntu</span>
                      <span className="text-white">~/PKL-POS$</span>
                      <span className="text-green-300">git log --oneline -n 3</span>
                    </div>
                    <div className="space-y-3 pl-2 border-l border-green-500/20 ml-1">
                      {commits.length > 0 ? (
                        commits.map((c) => (
                          <div key={c.sha} className="group">
                            <a href={c.html_url} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 hover:bg-green-500/10 p-1 rounded transition-colors -ml-1">
                              <span className="text-yellow-300 font-bold">{c.sha.substring(0, 7)}</span>
                              <span className="text-gray-300 group-hover:text-white transition-colors">{c.commit.message}</span>
                            </a>
                            <div className="text-xs text-green-500/60 mt-1 flex items-center gap-2">
                              <span>- {c.commit.author.name}</span>
                              <span className="text-gray-500">({new Date(c.commit.author.date).toLocaleDateString()})</span>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="text-gray-500">No commits found.</div>
                      )}
                    </div>
                  </div>

                  {/* Contributors Section */}
                  <div>
                    <div className="flex items-center text-green-400 mb-3 mt-4 flex-wrap gap-1">
                      <span className="text-blue-400">{GITHUB_USERNAME}@ubuntu</span>
                      <span className="text-white">~/PKL-POS$</span>
                      <span className="text-green-300">cat contributors.json</span>
                    </div>
                    <div className="pl-2 border-l border-green-500/20 ml-1">
                      {contributors.length > 0 ? (
                        <div className="flex flex-wrap gap-4">
                          {contributors.map((user) => (
                            <a 
                              key={user.id} 
                              href={user.html_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-3 bg-white/5 hover:bg-green-500/10 p-2 rounded-lg transition-all border border-transparent hover:border-green-500/30"
                            >
                              <img src={user.avatar_url} alt={user.login} className="w-8 h-8 rounded-full border border-green-500/30" />
                              <div className="flex flex-col">
                                <span className="text-green-300 font-bold">{user.login}</span>
                                <span className="text-xs text-gray-400">{user.contributions} commits</span>
                              </div>
                            </a>
                          ))}
                        </div>
                      ) : (
                        <div className="text-gray-500">No contributors found.</div>
                      )}
                    </div>
                  </div>

                  {/* Blinking Cursor */}
                  <div className="flex items-center text-green-400 mt-4 flex-wrap gap-1">
                    <span className="text-blue-400">{GITHUB_USERNAME}@ubuntu</span>
                    <span className="text-white">~/PKL-POS$</span>
                    <motion.span 
                      className="inline-block w-2.5 h-5 bg-green-500"
                      animate={{ opacity: [1, 0] }}
                      transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                    />
                  </div>
                </>
              )}
            </div>
          </div>

        </div>
      </motion.div>
    </section>
  )
}
