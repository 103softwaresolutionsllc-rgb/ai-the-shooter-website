import { useCallback, useEffect, useRef, useState } from 'react'

const BASE = import.meta.env.BASE_URL
const LOGO = `${BASE}logo.png`
const SC_URL = 'https://soundcloud.com/user-763606298-8495026'
const YT_URL = 'https://www.youtube.com/@aifreestylefrenzy9070'

const PHOTOS = [
  2406, 2407, 2408, 2409, 2410, 2411, 2412, 2413, 2414, 2415, 2416, 2418, 2419,
  2420, 2421, 2422, 2423, 2424, 2425, 2426,
].map((n, i) => ({
  src: `${BASE}gallery/IMG_${n}.jpg`,
  alt: `A.I. The Shooter — photo ${i + 1}`,
}))

const VIDEOS = [
  {
    id: 'JOWsS5RJvOg',
    title: 'ai the shooter (N.i.K.E)',
    poster: `${BASE}video-nike.jpg`,
  },
  {
    id: 'peTp4HLdsQA',
    title: 'family ties aka My 1st Song by ai the shooter',
    poster: `${BASE}video-family-ties.jpg`,
  },
]

const TRACKS = [
  { title: 'Family Ties', feat: '', plays: '348K' },
  { title: 'N.I.K.E', feat: 'niCCa-I-KILL-eVeRyB0dY', plays: '55.5K' },
  { title: 'FYF', feat: '', plays: '31.1K' },
  { title: '#z', feat: '', plays: '23.4K' },
  { title: 'TRU DEVOTION', feat: '', plays: '10.9K' },
  { title: 'Standin In The Rain', feat: '', plays: '10.4K' },
  { title: 'faith', feat: 'Ft. Skinny Tony', plays: '10.4K' },
  { title: 'Off The Chain', feat: 'Feat. Joe Moses', plays: '8.3K' },
]

const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'music', label: 'Music' },
  { id: 'videos', label: 'Videos' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'social', label: 'Connect' },
]

function CrosshairMark() {
  return (
    <svg
      className="mark"
      viewBox="0 0 48 48"
      fill="none"
      stroke="#f59e0b"
      strokeWidth="2.4"
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="15" />
      <circle cx="24" cy="24" r="3.5" fill="#f59e0b" stroke="none" />
      <path d="M24 2v12M24 34v12M2 24h12M34 24h12" />
    </svg>
  )
}

function SecHead({ title, sub, cta }) {
  return (
    <div className="sec-head">
      <CrosshairMark />
      <div>
        <h2>{title}</h2>
        <p>{sub}</p>
      </div>
      {cta && (
        <>
          <div className="spacer" />
          <a
            className="btn btn-ghost"
            href={cta.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {cta.label} <span className="arr">↗</span>
          </a>
        </>
      )}
    </div>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  useEffect(() => {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) setActive(en.target.id)
        })
      },
      { rootMargin: '-38% 0px -55% 0px' }
    )
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) spy.observe(el)
    })
    return () => spy.disconnect()
  }, [])
  return (
    <header>
      <div className="wrap nav">
        <a
          className="brand"
          href="#home"
          aria-label="A.I. The Shooter — home"
          onClick={() => setOpen(false)}
        >
          <img src={LOGO} alt="" />
          <span>
            A.I. <b>THE SHOOTER</b>
          </span>
        </a>
        <button
          className="menu-btn"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="navLinks"
          onClick={() => setOpen((v) => !v)}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          >
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
        <ul className={`nav-links${open ? ' open' : ''}`} id="navLinks">
          {NAV.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={active === item.id ? 'active' : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a className="btn btn-amber nav-cta" href="#music">
          Listen Now
        </a>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <div className="hero" id="home">
      <img
        className="hero-emblem"
        src={LOGO}
        alt="A.I. The Shooter emblem — portrait inside a steel ring with crosshair"
      />
      <h1>A.I. THE SHOOTER</h1>
      <p className="hero-sub">Rapper | Artist | Creator</p>
      <p className="hero-tag">#AIFreestyleFrenzy</p>
      <div className="hero-btns">
        <a className="btn btn-amber" href="#music">
          Listen Now
        </a>
        <a className="btn btn-ghost" href="#social">
          Follow Me
        </a>
      </div>
      <div className="hero-stats" role="list" aria-label="Highlights">
        <div className="stat" role="listitem">
          <b>
            348<i>K</i>
          </b>
          <span>Plays — “Family Ties”</span>
        </div>
        <div className="stat" role="listitem">
          <b>
            55.5<i>K</i>
          </b>
          <span>Plays — “N.I.K.E”</span>
        </div>
        <div className="stat" role="listitem">
          <b>18</b>
          <span>Tracks on SoundCloud</span>
        </div>
      </div>
    </div>
  )
}

function Ticker() {
  const line = (
    <span>
      A.I. The Shooter <i className="dot" /> #AIFreestyleFrenzy{' '}
      <i className="dot" /> #AITheShooter <i className="dot" /> Rapper · Artist
      · Creator <i className="dot" />
    </span>
  )
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {line}
        {line}
      </div>
    </div>
  )
}

function Music() {
  const player =
    'https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/user-763606298-8495026' +
    '&color=%23f59e0b&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true'
  return (
    <section id="music">
      <div className="wrap">
        <SecHead
          title="Music"
          sub="Listen to my latest tracks on SoundCloud — the full catalog, streaming free."
          cta={{ href: SC_URL, label: 'SoundCloud Profile' }}
        />
        <div className="music-grid">
          <div>
            <div className="player-card">
              <iframe
                title="A.I. The Shooter on SoundCloud"
                scrolling="no"
                allow="autoplay"
                src={player}
              />
            </div>
            <p className="player-note">Player and catalog via SoundCloud.</p>
          </div>
          <div className="tracks" aria-label="Top tracks by plays">
            <div className="tracks-head">
              <h3>Top Tracks</h3>
              <span>By plays · Nov 2026</span>
            </div>
            {TRACKS.map((t, i) => (
              <a
                key={t.title}
                className={`track${i < 3 ? ' top' : ''}`}
                href={SC_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t.title} — listen on SoundCloud`}
              >
                <span className="rank">{i + 1}</span>
                <span className="t">
                  <b>{t.title}</b>
                  <span>{t.feat || 'A.I. The Shooter'}</span>
                </span>
                <span className="plays">
                  <b>{t.plays}</b>
                  <span>plays</span>
                </span>
                <span className="go">→</span>
              </a>
            ))}
            <p className="tracks-foot">
              Play counts as shown on SoundCloud, November 2026.
            </p>
          </div>
        </div>
        <div className="music-cta">
          <a
            className="btn btn-amber"
            href={SC_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            View SoundCloud <span className="arr">↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}

function VideoCard({ video, n }) {
  const [playing, setPlaying] = useState(false)
  return (
    <article className="video-card">
      <div className="video-frame">
        {playing ? (
          <iframe
            title={video.title}
            src={`https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            className="video-poster"
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play video: ${video.title}`}
          >
            <img
              src={video.poster}
              alt={`Video thumbnail — ${video.title}`}
              loading="lazy"
            />
            <span className="play">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 4.8v14.4c0 .8.9 1.3 1.6.9l11-7.2c.6-.4.6-1.4 0-1.8l-11-7.2c-.7-.4-1.6.1-1.6.9z" />
              </svg>
            </span>
          </button>
        )}
      </div>
      <div className="video-meta">
        <span className="n">{n}</span>
        <div>
          <b>{video.title}</b>
          <span>Official video · ai freestyle frenzy</span>
        </div>
      </div>
    </article>
  )
}

function Videos() {
  return (
    <section id="videos" className="alt">
      <div className="wrap">
        <SecHead
          title="Videos"
          sub="Freestyles and visuals from the AI Freestyle Frenzy channel."
          cta={{ href: YT_URL, label: 'YouTube Channel' }}
        />
        <div className="video-grid">
          {VIDEOS.map((v, i) => (
            <VideoCard key={v.id} video={v} n={i + 1} />
          ))}
        </div>
        <div className="videos-cta">
          <a
            className="btn btn-amber"
            href={YT_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit YouTube Channel <span className="arr">↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}

function Gallery() {
  const [index, setIndex] = useState(null)
  const closeRef = useRef(null)
  const close = useCallback(() => setIndex(null), [])
  const step = useCallback(
    (d) =>
      setIndex((i) => (i === null ? i : (i + d + PHOTOS.length) % PHOTOS.length)),
    []
  )
  useEffect(() => {
    if (index === null) return
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [index === null, close, step])

  return (
    <section id="gallery">
      <div className="wrap">
        <SecHead
          title="Photo Gallery"
          sub="Exclusive behind-the-scenes & shots. Tap any photo to view it full-size."
        />
        <div className="gallery-grid">
          {PHOTOS.map((p, i) => (
            <button
              key={p.src}
              className="g-card"
              type="button"
              aria-label={`View photo ${i + 1} of ${PHOTOS.length}`}
              onClick={() => setIndex(i)}
            >
              <img src={p.src} alt={p.alt} loading="lazy" />
              <span className="veil">
                <span>View</span>
              </span>
            </button>
          ))}
        </div>
      </div>
      {index !== null && (
        <div
          className="lightbox open"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onClick={close}
        >
          <button
            className="lb-btn lb-close"
            ref={closeRef}
            aria-label="Close"
            onClick={close}
          >
            ×
          </button>
          <button
            className="lb-btn lb-prev"
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation()
              step(-1)
            }}
          >
            ‹
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={PHOTOS[index].src} alt={PHOTOS[index].alt} />
            <figcaption>
              {index + 1} / {PHOTOS.length}
            </figcaption>
          </figure>
          <button
            className="lb-btn lb-next"
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation()
              step(1)
            }}
          >
            ›
          </button>
        </div>
      )}
    </section>
  )
}

const SOCIAL_ICONS = {
  youtube:
    'M23 7.2s-.2-1.6-.9-2.3c-.9-.9-1.9-.9-2.4-1C16.6 3.6 12 3.6 12 3.6s-4.6 0-7.7.3c-.5.1-1.5.1-2.4 1-.7.7-.9 2.3-.9 2.3S.8 9.1.8 11v1.8c0 1.9.2 3.8.2 3.8s.2 1.6.9 2.3c.9.9 2 .9 2.6 1 1.9.2 7.5.3 7.5.3s4.6 0 7.7-.4c.5-.1 1.5-.1 2.4-1 .7-.7.9-2.3.9-2.3s.2-1.9.2-3.8V11c0-1.9-.2-3.8-.2-3.8zM9.7 15.1V8.4l6.2 3.4-6.2 3.3z',
  soundcloud:
    'M1.2 10.4l.3 1.9-.3 1.9a.6.6 0 0 1-.6-.6v-2.7c0-.3.3-.5.6-.5zm1.4-.4.4 2.3-.4 2.4a.4.4 0 0 1-.4-.4V10c0-.2.3-.2.4 0zm1.5-.7.4 3-.4 3.1a.4.4 0 0 1-.4-.4V9.7c0-.3.2-.5.4-.4zm1.5-1 .4 4-.4 4a.4.4 0 0 1-.4-.4v-7.2c0-.3.2-.5.4-.4zm1.5-.5.4 4.5-.4 4.5c0 .2-.1.4-.3.4-.2 0-.3-.2-.3-.4V8.2c0-.2.2-.4.4-.4zm9.6 1.1c-.4 0-.8.1-1.1.2a5.2 5.2 0 0 0-4-2.3c-.2 0-.3 0-.4.2l-.2.4v9.4c0 .2.1.3.3.3h6.4c1.9 0 3.4-1.5 3.4-3.4 0-2-1.6-4.8-3.9-4.8z',
  instagram:
    'M12 2.2c3.2 0 3.6 0 4.9.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.9.1s-3.6 0-4.9-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 4 4 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 3.6a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zm0 10.2a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z',
  facebook:
    'M24 12.1C24 5.4 18.6 0 12 0S0 5.4 0 12.1C0 18.1 4.4 23.1 10.1 24v-8.4H7.1v-3.6h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 1-2 1.9v2.4h3.3l-.5 3.6h-2.8V24C19.6 23.1 24 18.1 24 12.1z',
  snapchat:
    'M12 2a7.6 7.6 0 0 0-7.6 7.6c0 2 .8 3.5 1.7 4.8.4.6.2 1-.2 1.6-.3.4-.7 1-.4 1.5.3.4 1 .4 1.7.2.5-.1 1-.1 1.4.1.8.4 1.6.6 2.4.6s1.6-.2 2.4-.6c.4-.2.9-.2 1.4-.1.7.2 1.4.2 1.7-.2.3-.5-.1-1.1-.4-1.5-.4-.6-.6-1-.2-1.6.9-1.3 1.7-2.8 1.7-4.8A7.6 7.6 0 0 0 12 2zM8.6 11.1a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6zm6.8 0a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6z',
  slaps:
    'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-2.2 14.8V7.2c0-.6.7-1 1.2-.7l7 4.8c.5.3.5 1 0 1.4l-7 4.8c-.5.3-1.2-.1-1.2-.7z',
}

function SocialIcon({ path }) {
  return (
    <span className="s-ico">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d={path} />
      </svg>
    </span>
  )
}

const SOCIALS = [
  { label: 'YouTube', handle: '@aifreestylefrenzy9070', href: YT_URL, icon: 'youtube' },
  { label: 'SoundCloud', handle: 'ai the rapper · ai_wayfly', href: SC_URL, icon: 'soundcloud' },
  { label: 'Instagram', handle: '@ai_wayfly', href: 'https://www.instagram.com/ai_wayfly/', icon: 'instagram' },
  { label: 'Facebook', handle: 'ai.realpage', href: 'https://www.facebook.com/ai.realpage', icon: 'facebook' },
  { label: 'Slaps', handle: 'Aitheshooter', href: 'https://slaps.com/user/Aitheshooter', icon: 'slaps' },
]

function Connect() {
  const [copied, setCopied] = useState(false)
  const copySnap = async () => {
    const handle = '@aistayfresh'
    const done = () => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    }
    try {
      await navigator.clipboard.writeText(handle)
      done()
    } catch {
      const ta = document.createElement('textarea')
      ta.value = handle
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      try {
        document.execCommand('copy')
        done()
      } catch {
        /* clipboard unavailable */
      }
      document.body.removeChild(ta)
    }
  }
  return (
    <section id="social" className="alt">
      <div className="wrap">
        <SecHead
          title="Connect With Me"
          sub="Every official page, one tap away. Lynwood, California."
        />
        <div className="social-grid">
          <a
            className="s-card"
            href={SOCIALS[0].href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <SocialIcon path={SOCIAL_ICONS.youtube} />
            <div>
              <h3>YouTube</h3>
              <p>@aifreestylefrenzy9070</p>
            </div>
            <span className="go">↗</span>
          </a>
          <a
            className="s-card"
            href={SOCIALS[1].href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <SocialIcon path={SOCIAL_ICONS.soundcloud} />
            <div>
              <h3>SoundCloud</h3>
              <p>ai the rapper · ai_wayfly</p>
            </div>
            <span className="go">↗</span>
          </a>
          <a
            className="s-card"
            href={SOCIALS[2].href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <SocialIcon path={SOCIAL_ICONS.instagram} />
            <div>
              <h3>Instagram</h3>
              <p>@ai_wayfly</p>
            </div>
            <span className="go">↗</span>
          </a>
          <a
            className="s-card"
            href={SOCIALS[3].href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <SocialIcon path={SOCIAL_ICONS.facebook} />
            <div>
              <h3>Facebook</h3>
              <p>ai.realpage</p>
            </div>
            <span className="go">↗</span>
          </a>
          <div className="s-card">
            <SocialIcon path={SOCIAL_ICONS.snapchat} />
            <div>
              <h3>Snapchat</h3>
              <p>@aistayfresh</p>
            </div>
            <button
              className={`copy-btn${copied ? ' done' : ''}`}
              type="button"
              onClick={copySnap}
            >
              {copied ? 'Copied ✓' : 'Copy'}
            </button>
          </div>
          <a
            className="s-card"
            href={SOCIALS[4].href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <SocialIcon path={SOCIAL_ICONS.slaps} />
            <div>
              <h3>Slaps</h3>
              <p>Aitheshooter</p>
            </div>
            <span className="go">↗</span>
          </a>
        </div>
        <div className="tags">
          <span className="tag">
            <b>#</b>AIFreestyleFrenzy
          </span>
          <span className="tag">
            <b>#</b>AITheShooter
          </span>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer>
      <div className="f-brand">
        <img src={LOGO} alt="" />
        <span>A.I. THE SHOOTER</span>
      </div>
      <p className="copy">© {year} A.I. The Shooter. All Rights Reserved.</p>
      <div className="dev">
        <p>Developed by 103 Software Solutions LLC</p>
        <p>© {year} 103 Software Solutions LLC. All rights reserved.</p>
      </div>
      <nav className="f-links" aria-label="Legal">
        <a
          href="https://103-software-solutions-llc.vercel.app/privacy.html"
          target="_blank"
          rel="noopener noreferrer"
        >
          Privacy Policy
        </a>
        <span aria-hidden="true">|</span>
        <a
          href="https://103-software-solutions-llc.vercel.app/terms.html"
          target="_blank"
          rel="noopener noreferrer"
        >
          Terms of Service
        </a>
        <span aria-hidden="true">|</span>
        <a
          href="https://103-software-solutions-llc.vercel.app/contact.html"
          target="_blank"
          rel="noopener noreferrer"
        >
          Contact
        </a>
      </nav>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Ticker />
        <Music />
        <Videos />
        <Gallery />
        <Connect />
      </main>
      <Footer />
    </>
  )
}
