'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Calendar,
  ChevronDown,
  Cpu,
  Image as ImageIcon,
  Menu,
  Sparkles,
  X,
} from 'lucide-react'

const primary = [
  { href: '/', label: 'Trang chủ' },
  { href: '/projects/', label: 'Dự án' },
  { href: '/experience/', label: 'Học tập' },
]

const secondary = [
  { href: '/skills/', label: 'Kỹ năng', desc: 'Tech Stack, AI & Data', Icon: Cpu },
  { href: '/certificates/', label: 'Chứng chỉ', desc: 'Google Data · VNU-EPT', Icon: Award },
  { href: '/books/', label: 'Sách', desc: 'Tủ sách ML & Software', Icon: BookOpen },
  { href: '/gallery/', label: 'Ảnh', desc: 'Không gian & dự án', Icon: ImageIcon },
  { href: '/hobbies/', label: 'Sở thích', desc: 'AI, nghiên cứu & vũ trụ', Icon: Sparkles },
  { href: '/schedule/', label: 'Lịch học', desc: 'Thời khóa biểu UIT', Icon: Calendar },
]

export default function Nav() {
  const pathname = usePathname()
  const root = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)
  const [more, setMore] = useState(false)

  useEffect(() => {
    setOpen(false)
    setMore(false)
  }, [pathname])

  useEffect(() => {
    function close(e: PointerEvent) {
      if (!root.current?.contains(e.target as Node)) {
        setMore(false)
        setOpen(false)
      }
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setMore(false)
        setOpen(false)
      }
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', escape)
    }
  }, [])

  function item(link: { href: string; label: string }) {
    return (
      <Link
        key={link.href}
        href={link.href}
        className={pathname === link.href ? 'active' : ''}
        aria-current={pathname === link.href ? 'page' : undefined}
      >
        {link.label}
      </Link>
    )
  }

  return (
    <header className="neo-header" ref={root}>
      <div className="container neo-nav-shell">
        <Link className="neo-brand" href="/">
          <span className="brand-tile">TV</span>Lê Tấn Vĩ
        </Link>
        <button
          className="mobile-nav-toggle"
          aria-label={open ? 'Đóng menu' : 'Mở menu'}
          aria-expanded={open}
          aria-controls="portfolio-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
        <nav id="portfolio-nav" aria-label="Điều hướng chính" className={`neo-nav ${open ? 'is-open' : ''}`}>
          {primary.map(item)}
          <Link href="/#about" onClick={() => setOpen(false)}>
            Giới thiệu
          </Link>
          <div className="nav-more">
            <button
              className={more ? 'is-open' : ''}
              aria-expanded={more}
              aria-controls="more-links"
              onClick={() => setMore(!more)}
            >
              Thêm <ChevronDown size={15} className={more ? 'chevron-rot' : ''} />
            </button>
            {more && (
              <div className="more-links cosmic-dropdown" id="more-links">
                {secondary.map(({ href, label, desc, Icon }) => {
                  const active = pathname === href
                  return (
                    <Link
                      key={href}
                      href={href}
                      className={`more-link-item ${active ? 'active' : ''}`}
                      aria-current={active ? 'page' : undefined}
                    >
                      <span className="more-link-icon">
                        <Icon size={16} />
                      </span>
                      <span className="more-link-text">
                        <strong>{label}</strong>
                        <small>{desc}</small>
                      </span>
                    </Link>
                  )
                })}
              </div>
            )}
          </div>
          <div className="mobile-extra">{secondary.map(item)}</div>
          <a className="nav-github" href="https://github.com/TanVi3001" target="_blank" rel="noopener noreferrer">
            GitHub <ArrowUpRight size={17} />
          </a>
        </nav>
      </div>
    </header>
  )
}
