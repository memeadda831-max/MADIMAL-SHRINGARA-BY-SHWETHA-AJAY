import { useState, useEffect, useRef } from 'react'
import heroImg from '@/imports/Screenshot_2026-08-04_230113.png'
import img2 from '@/imports/Screenshot_2026-08-04_230123.png'
import img3 from '@/imports/Screenshot_2026-08-04_230133.png'
import img4 from '@/imports/Screenshot_2026-08-04_230139.png'
import img5 from '@/imports/Screenshot_2026-08-04_230207.png'
import img6 from '@/imports/Screenshot_2026-08-04_230227.png'
import img7 from '@/imports/Screenshot_2026-08-04_230237.png'
import img8 from '@/imports/Screenshot_2026-08-04_230347.png'
import img9 from '@/imports/Screenshot_2026-08-04_230354.png'
import img10 from '@/imports/Screenshot_2026-08-04_230729.png'

/* ─── Scroll Reveal Hook ─── */
function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

/* ─── 3D Balls ─── */
const BALLS = [
  { size: 110, top: '8%', left: '4%', anim: 'floatBall1 9s ease-in-out infinite', delay: '0s', opacity: 0.75 },
  { size: 60,  top: '18%', right: '6%', anim: 'floatBall2 7s ease-in-out infinite', delay: '1s', opacity: 0.65 },
  { size: 80,  top: '45%', left: '1%', anim: 'floatBall3 11s linear infinite', delay: '2s', opacity: 0.55 },
  { size: 40,  top: '35%', right: '3%', anim: 'floatBall4 6s ease-in-out infinite', delay: '0.5s', opacity: 0.7 },
  { size: 90,  bottom: '20%', left: '3%', anim: 'floatBall2 10s ease-in-out infinite', delay: '1.5s', opacity: 0.5 },
  { size: 50,  bottom: '30%', right: '5%', anim: 'floatBall1 8s ease-in-out infinite', delay: '3s', opacity: 0.6 },
  { size: 30,  top: '62%', left: '8%', anim: 'floatBall4 5s ease-in-out infinite', delay: '2.5s', opacity: 0.8 },
  { size: 70,  top: '75%', right: '8%', anim: 'floatBall3 12s linear infinite', delay: '1s', opacity: 0.45 },
  { size: 25,  top: '22%', left: '20%', anim: 'floatBall4 4s ease-in-out infinite', delay: '0.3s', opacity: 0.9 },
  { size: 35,  bottom: '10%', left: '25%', anim: 'floatBall2 7s ease-in-out infinite', delay: '4s', opacity: 0.7 },
  { size: 20,  top: '50%', right: '15%', anim: 'floatBall1 6s ease-in-out infinite', delay: '2s', opacity: 0.85 },
  { size: 45,  top: '88%', left: '50%', anim: 'floatBall3 9s linear infinite', delay: '1.8s', opacity: 0.6 },
]

function FloatingBalls() {
  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
      {BALLS.map((b, i) => (
        <div
          key={i}
          className="ball-3d"
          style={{
            width: b.size, height: b.size,
            top: (b as any).top, left: (b as any).left,
            right: (b as any).right, bottom: (b as any).bottom,
            animation: b.anim, animationDelay: b.delay,
            opacity: b.opacity,
          }}
        />
      ))}
      {/* Pink blur blobs */}
      <div className="blob" style={{ width: 500, height: 500, top: '-10%', left: '-5%', background: 'rgba(248,160,192,0.22)', animationDuration: '12s' }} />
      <div className="blob" style={{ width: 400, height: 400, top: '30%', right: '-8%', background: 'rgba(232,98,138,0.15)', animationDuration: '9s', animationDelay: '2s' }} />
      <div className="blob" style={{ width: 350, height: 350, bottom: '10%', left: '20%', background: 'rgba(255,182,212,0.18)', animationDuration: '14s', animationDelay: '4s' }} />
      <div className="blob" style={{ width: 280, height: 280, top: '60%', right: '15%', background: 'rgba(253,180,210,0.2)', animationDuration: '10s', animationDelay: '1s' }} />
    </div>
  )
}

/* ─── Navigation ─── */
const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Book', href: '#appointment' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])
  return (
    <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? 'rgba(255,248,249,0.92)' : 'rgba(255,248,249,0.6)',
      backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
      borderBottom: scrolled ? '1px solid rgba(232,98,138,0.18)' : 'none',
      transition: 'all 0.4s',
      boxShadow: scrolled ? '0 4px 30px rgba(232,98,138,0.1)' : 'none'
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
        {/* Logo */}
        <a href="#home" style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column' }}>
          <span className="font-script gradient-text" style={{ fontSize: '1.5rem', lineHeight: 1 }}>Madimal Shringara</span>
          <span style={{ fontFamily: 'Poppins', fontSize: '0.6rem', fontWeight: 600, letterSpacing: '0.18em', color: '#b06080', textTransform: 'uppercase', lineHeight: 1.4 }}>by Shwetha Ajay · Makeup Studio</span>
        </a>
        {/* Desktop links */}
        <div style={{ display: 'flex', gap: 28, alignItems: 'center' }} className="hidden-mobile">
          {NAV_LINKS.map((l) => <a key={l.label} href={l.href} className="nav-link">{l.label}</a>)}
          <a href="#appointment" className="btn-primary" style={{ padding: '10px 22px', fontSize: '0.82rem', textDecoration: 'none' }}>Book Now ✨</a>
        </div>
        {/* Hamburger */}
        <button onClick={() => setOpen(!open)} style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: 8 }} className="show-mobile">
          <div style={{ width: 24, height: 2, background: '#e8628a', borderRadius: 2, margin: '5px 0', transition: 'all 0.3s', transform: open ? 'rotate(45deg) translate(5px,5px)' : 'none' }} />
          <div style={{ width: 24, height: 2, background: '#e8628a', borderRadius: 2, margin: '5px 0', opacity: open ? 0 : 1, transition: 'all 0.3s' }} />
          <div style={{ width: 24, height: 2, background: '#e8628a', borderRadius: 2, margin: '5px 0', transition: 'all 0.3s', transform: open ? 'rotate(-45deg) translate(5px,-5px)' : 'none' }} />
        </button>
      </div>
      {/* Mobile menu */}
      <div className={`mobile-menu show-mobile ${open ? 'open' : ''}`} style={{ background: 'rgba(255,248,249,0.98)', backdropFilter: 'blur(20px)' }}>
        {NAV_LINKS.map((l) => (
          <a key={l.label} href={l.href} onClick={() => setOpen(false)}
            style={{ display: 'block', padding: '14px 24px', fontFamily: 'Poppins', fontWeight: 500, fontSize: '0.95rem', color: '#6b2242', textDecoration: 'none', borderBottom: '1px solid rgba(232,98,138,0.1)' }}>
            {l.label}
          </a>
        ))}
        <div style={{ padding: 16 }}>
          <a href="#appointment" className="btn-primary" onClick={() => setOpen(false)} style={{ display: 'block', padding: '14px', textAlign: 'center', fontSize: '0.95rem', textDecoration: 'none', borderRadius: 50 }}>Book Appointment ✨</a>
        </div>
      </div>

      <style>{`
        @media (max-width: 820px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
        @media (min-width: 821px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </nav>
  )
}

/* ─── Hero ─── */
function Hero() {
  return (
    <section id="home" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', paddingTop: 80, overflow: 'hidden' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '60px 24px', width: '100%', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 60, alignItems: 'center', position: 'relative', zIndex: 1 }}>
        {/* Left content */}
        <div>
          <div className="reveal" style={{ transitionDelay: '0.1s' }}>
            <span className="font-script" style={{ color: '#e8628a', fontSize: '1.3rem' }}>Welcome to</span>
          </div>
          <h1 className="font-display reveal" style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', fontWeight: 800, lineHeight: 1.15, color: '#2d1a1e', marginTop: 8, transitionDelay: '0.2s' }}>
            Madimal Shringara<br />
            <span className="gradient-text">by Shwetha Ajay</span>
          </h1>
          <p className="reveal" style={{ fontFamily: 'Poppins', fontWeight: 600, letterSpacing: '0.15em', fontSize: '0.78rem', color: '#b06080', textTransform: 'uppercase', marginTop: 8, transitionDelay: '0.3s' }}>Makeup Studio & Academy · Mangaluru</p>
          <div className="section-divider reveal" style={{ margin: '20px 0', transitionDelay: '0.35s' }} />
          <p className="reveal" style={{ fontFamily: 'Poppins', fontSize: '1rem', color: '#7a4560', lineHeight: 1.8, maxWidth: 460, transitionDelay: '0.4s' }}>
            Where every bride becomes a masterpiece. Premium bridal makeup, party glam, and professional beauty education — crafted with passion, precision, and artistry.
          </p>
          <div className="reveal" style={{ display: 'flex', gap: 16, marginTop: 36, flexWrap: 'wrap', transitionDelay: '0.5s' }}>
            <a href="#appointment" className="btn-primary" style={{ padding: '15px 32px', fontSize: '0.95rem', textDecoration: 'none' }}>Book Your Look ✨</a>
            <a href="#gallery" className="btn-outline" style={{ padding: '15px 32px', fontSize: '0.95rem', textDecoration: 'none', display: 'inline-block' }}>View Gallery</a>
          </div>
          {/* Stats */}
          <div className="reveal" style={{ display: 'flex', gap: 40, marginTop: 48, transitionDelay: '0.6s' }}>
            {[['500+', 'Happy Brides'], ['8+', 'Years Exp.'], ['4.9★', 'Rating']].map(([n, l]) => (
              <div key={l}>
                <div className="stat-number" style={{ fontSize: '2rem' }}>{n}</div>
                <div style={{ fontFamily: 'Poppins', fontSize: '0.75rem', color: '#b06080', fontWeight: 500, marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Hero image */}
        <div className="reveal from-right" style={{ display: 'flex', justifyContent: 'center', transitionDelay: '0.3s' }}>
          <div style={{ position: 'relative', maxWidth: 420 }}>
            {/* Decorative ring */}
            <div style={{ position: 'absolute', inset: -24, borderRadius: '40px 40px 130px 40px', border: '2px dashed rgba(232,98,138,0.3)', zIndex: 0, animation: 'floatBall4 6s ease-in-out infinite' }} />
            <div style={{ position: 'absolute', inset: -12, borderRadius: '35px 35px 120px 35px', background: 'linear-gradient(145deg, rgba(255,182,212,0.25), rgba(232,98,138,0.15))', zIndex: 0 }} />
            <div className="hero-image-wrap" style={{ position: 'relative', zIndex: 1 }}>
              <img src={heroImg} alt="Madimal Shringara bridal makeup artistry — elegant pink silk saree bridal look" style={{ width: '100%', display: 'block', maxHeight: 560, objectFit: 'cover' }} />
            </div>
            {/* Floating badge */}
            <div className="glass-card" style={{ position: 'absolute', bottom: -20, left: -20, padding: '12px 18px', zIndex: 2, animation: 'floatBall4 5s ease-in-out infinite' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: '1.5rem' }}>💄</span>
                <div>
                  <div style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: '0.85rem', color: '#2d1a1e' }}>Bridal Specialist</div>
                  <div className="stars" style={{ fontSize: '0.75rem' }}>★★★★★</div>
                </div>
              </div>
            </div>
            <div className="glass-card" style={{ position: 'absolute', top: 20, right: -20, padding: '10px 16px', zIndex: 2, animation: 'floatBall2 7s ease-in-out infinite', animationDelay: '1s' }}>
              <div style={{ fontFamily: 'Dancing Script', fontWeight: 700, color: '#e8628a', fontSize: '1rem' }}>✨ Premium Artist</div>
            </div>
          </div>
        </div>
      </div>

      {/* Sparkles */}
      <div className="sparkle" style={{ top: '15%', left: '30%', animationDelay: '0.3s' }} />
      <div className="sparkle" style={{ top: '70%', left: '60%', animationDelay: '1.2s' }} />
      <div className="sparkle" style={{ top: '40%', right: '12%', animationDelay: '2.1s' }} />
    </section>
  )
}

/* ─── Marquee Strip ─── */
function MarqueeStrip() {
  const items = ['✦ Bridal Makeup', '✦ Party Glam', '✦ HD Makeup', '✦ Airbrush', '✦ Hairstyling', '✦ Mehendi', '✦ Saree Draping', '✦ Makeup Academy', '✦ Pre-Bridal']
  const doubled = [...items, ...items]
  return (
    <div style={{ background: 'linear-gradient(90deg, #e8628a, #c8457a)', padding: '14px 0', overflow: 'hidden', position: 'relative', zIndex: 1 }}>
      <div className="marquee-inner">
        {doubled.map((t, i) => (
          <span key={i} style={{ fontFamily: 'Poppins', fontWeight: 600, fontSize: '0.85rem', color: 'white', whiteSpace: 'nowrap', padding: '0 28px', letterSpacing: '0.06em' }}>{t}</span>
        ))}
      </div>
    </div>
  )
}

/* ─── Services ─── */
const SERVICES = [
  { icon: '👰', title: 'Bridal Makeup', desc: 'Timeless bridal looks crafted with luxury products. From traditional to fusion — your perfect wedding day starts here.', price: 'Starting ₹8,000' },
  { icon: '💫', title: 'HD Makeup', desc: 'High-definition flawless finish for photoshoots, receptions, and events. Camera-perfect every time.', price: 'Starting ₹4,000' },
  { icon: '💨', title: 'Airbrush Makeup', desc: 'Ultra-light, long-lasting airbrush technique for a smooth, skin-like finish that lasts all day.', price: 'Starting ₹5,500' },
  { icon: '💃', title: 'Party & Occasion', desc: 'Glamorous looks for sangeet, mehndi, receptions, parties, and every special celebration.', price: 'Starting ₹2,500' },
  { icon: '🎓', title: 'Makeup Academy', desc: 'Professional courses for beginners to advanced. Learn from a certified expert and launch your career.', price: 'Courses from ₹15,000' },
  { icon: '💆', title: 'Pre-Bridal Treatments', desc: 'Complete pre-bridal packages including facials, clean-up, and skin prep for your big day glow.', price: 'Starting ₹3,000' },
  { icon: '💇', title: 'Hairstyling', desc: 'From elegant updos to trendy waves — expert styling for every occasion and face shape.', price: 'Starting ₹1,500' },
  { icon: '🌿', title: 'Mehendi & Saree', desc: 'Intricate mehendi designs and expert saree draping to complete your bridal ensemble.', price: 'Starting ₹2,000' },
]

function Services() {
  return (
    <section id="services" style={{ padding: '100px 24px', background: 'linear-gradient(180deg, #ffffff 0%, #fff0f5 100%)', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 64 }}>
          <span className="font-script" style={{ color: '#e8628a', fontSize: '1.2rem' }}>What We Offer</span>
          <h2 className="font-display" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, color: '#2d1a1e', marginTop: 6 }}>Our <span className="gradient-text">Services</span></h2>
          <div className="section-divider" />
          <p style={{ fontFamily: 'Poppins', color: '#7a4560', maxWidth: 520, margin: '16px auto 0', lineHeight: 1.8 }}>Premium beauty services tailored for every occasion — because you deserve to look and feel extraordinary.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 24 }}>
          {SERVICES.map((s, i) => (
            <div key={s.title} className={`service-card reveal`} style={{ padding: '32px 24px', transitionDelay: `${i * 0.07}s` }}>
              <div style={{ fontSize: '2.5rem', marginBottom: 16 }}>{s.icon}</div>
              <h3 className="font-display" style={{ fontSize: '1.15rem', fontWeight: 700, color: '#2d1a1e', marginBottom: 10 }}>{s.title}</h3>
              <p style={{ fontFamily: 'Poppins', fontSize: '0.85rem', color: '#7a4560', lineHeight: 1.7, marginBottom: 16 }}>{s.desc}</p>
              <div style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: '0.85rem', color: '#e8628a' }}>{s.price}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Why Choose Us ─── */
const WHY = [
  { icon: '🏆', title: '8+ Years of Excellence', desc: 'Nearly a decade of crafting unforgettable looks for hundreds of happy brides across Karnataka.' },
  { icon: '💎', title: 'Luxury Products Only', desc: 'We use only top international brands — MAC, NARS, Charlotte Tilbury, and more for lasting, safe results.' },
  { icon: '🎨', title: 'Personalized Artistry', desc: 'Every look is custom-designed to complement your unique features, outfit, and personality.' },
  { icon: '📸', title: 'Camera-Ready Finish', desc: 'Our techniques ensure flawless photos from every angle — in all lighting conditions.' },
  { icon: '🌸', title: 'Hygienic & Safe', desc: 'Fresh brushes, sanitized products, and strict hygiene protocols for every client.' },
  { icon: '⏰', title: 'On-Time, Every Time', desc: 'We respect your schedule and guarantee punctual service for your precious day.' },
]

function WhyChooseUs() {
  return (
    <section id="about" style={{ padding: '100px 24px', background: 'linear-gradient(135deg, #fde8ef 0%, #fff8f9 50%, #fde8ef 100%)', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 64, alignItems: 'center' }}>
        {/* Left image collage */}
        <div className="reveal from-left" style={{ position: 'relative', height: 500, minHeight: 400 }}>
          <div style={{ position: 'absolute', top: 0, left: 0, width: '58%', height: '65%', borderRadius: 24, overflow: 'hidden', boxShadow: '0 20px 50px rgba(232,98,138,0.25)' }}>
            <img src={img10} alt="Happy couple sharing a candid moment — Madimal Shringara clientele" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ position: 'absolute', bottom: 0, right: 0, width: '55%', height: '60%', borderRadius: 24, overflow: 'hidden', boxShadow: '0 20px 50px rgba(232,98,138,0.25)' }}>
            <img src={img4} alt="Bride in elegant pink and gold traditional attire" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ position: 'absolute', bottom: '20%', left: '20%', width: '40%', height: '38%', borderRadius: 20, overflow: 'hidden', boxShadow: '0 16px 40px rgba(0,0,0,0.15)', border: '3px solid white' }}>
            <img src={img9} alt="Bride and groom together on their wedding day" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          {/* Pink blob */}
          <div style={{ position: 'absolute', width: 160, height: 160, borderRadius: '50%', background: 'radial-gradient(circle, rgba(232,98,138,0.15) 0%, transparent 70%)', top: '30%', left: '35%', filter: 'blur(30px)' }} />
        </div>

        {/* Right content */}
        <div>
          <div className="reveal" style={{ transitionDelay: '0.1s' }}>
            <span className="font-script" style={{ color: '#e8628a', fontSize: '1.2rem' }}>Why Trust Us</span>
            <h2 className="font-display" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', fontWeight: 800, color: '#2d1a1e', marginTop: 6 }}>Why Choose <span className="gradient-text">Shwetha?</span></h2>
            <div className="section-divider" style={{ margin: '16px 0' }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginTop: 16 }}>
            {WHY.map((w, i) => (
              <div key={w.title} className="reveal glass-card" style={{ padding: '20px 16px', transitionDelay: `${0.15 + i * 0.08}s` }}>
                <div style={{ fontSize: '1.8rem', marginBottom: 8 }}>{w.icon}</div>
                <h4 style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: '0.88rem', color: '#2d1a1e', marginBottom: 6 }}>{w.title}</h4>
                <p style={{ fontFamily: 'Poppins', fontSize: '0.78rem', color: '#7a4560', lineHeight: 1.6 }}>{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Gallery ─── */
const GALLERY_IMGS = [
  { src: heroImg, alt: 'Elegant pink silk saree bridal makeup by Madimal Shringara' },
  { src: img2, alt: 'Bridal makeup with peach traditional saree, outdoor setting' },
  { src: img3, alt: 'Beautiful couple on their wedding day' },
  { src: img4, alt: 'Bridal makeup look in pink and gold traditional saree' },
  { src: img5, alt: 'Bridal portrait with mehendi hands and elegant makeup' },
  { src: img6, alt: 'Close-up bridal jewelry and makeup detail' },
  { src: img7, alt: 'Grand bridal makeup look with traditional jewelry' },
  { src: img8, alt: 'Candid bridal moment — bride walking through the fields' },
  { src: img9, alt: 'Bride and groom seated together during wedding ceremony' },
  { src: img10, alt: 'Happy couple sharing a candid moment outdoors' },
]

function Gallery() {
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null)
  const [active, setActive] = useState<number | null>(null)

  // Layout: row1=[0 tall, 1, 2], row2=[3, 4 tall, 5], row3=[6, 7, 8 tall, 9]
  const layout: { col: string; row: string }[] = [
    { col: '1', row: '1 / span 2' },   // img0 — tall
    { col: '2', row: '1' },             // img1
    { col: '3', row: '1' },             // img2
    { col: '2', row: '2' },             // img3
    { col: '3', row: '2 / span 2' },   // img4 — tall
    { col: '1', row: '3' },             // img5
    { col: '2', row: '3' },             // img6
    { col: '1', row: '4' },             // img7
    { col: '2', row: '4' },             // img8
    { col: '3', row: '4' },             // img9
  ]

  return (
    <section id="gallery" style={{ padding: '100px 24px', background: '#ffffff', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 64 }}>
          <span className="font-script" style={{ color: '#e8628a', fontSize: '1.2rem' }}>Our Portfolio</span>
          <h2 className="font-display" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, color: '#2d1a1e', marginTop: 6 }}>The <span className="gradient-text">Gallery</span></h2>
          <div className="section-divider" />
          <p style={{ fontFamily: 'Poppins', color: '#7a4560', maxWidth: 480, margin: '16px auto 0', lineHeight: 1.8 }}>A glimpse into the world of beauty we create — every look tells a story.</p>
        </div>

        {/* Desktop masonry grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gridTemplateRows: 'repeat(4, 280px)', gap: 14 }} className="gallery-desktop">
          {GALLERY_IMGS.map((img, i) => (
            <div key={i} className="gallery-item reveal"
              style={{
                gridColumn: layout[i].col,
                gridRow: layout[i].row,
                transitionDelay: `${i * 0.06}s`,
                position: 'relative',
              }}
              onClick={() => setLightbox(img)}>
              <img src={img.src} alt={img.alt} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              {/* Hover overlay */}
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(232,98,138,0.55) 0%, transparent 50%)', opacity: active === i ? 1 : 0, transition: 'opacity 0.3s' }}
                onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)} />
              <div style={{ position: 'absolute', bottom: 14, left: 14, right: 14, opacity: active === i ? 1 : 0, transition: 'opacity 0.3s', pointerEvents: 'none' }}
                onMouseEnter={() => setActive(i)}>
                <span style={{ fontFamily: 'Poppins', color: 'white', fontWeight: 600, fontSize: '0.8rem' }}>{img.alt}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile: simple 2-col grid, full natural height */}
        <div style={{ display: 'none' }} className="gallery-mobile">
          {GALLERY_IMGS.map((img, i) => (
            <div key={i} className="gallery-item reveal"
              style={{ transitionDelay: `${i * 0.06}s` }}
              onClick={() => setLightbox(img)}>
              <img src={img.src} alt={img.alt} style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', display: 'block' }} />
            </div>
          ))}
        </div>

        <style>{`
          @media (max-width: 700px) {
            .gallery-desktop { display: none !important; }
            .gallery-mobile { display: grid !important; grid-template-columns: 1fr 1fr; gap: 10px; }
          }
        `}</style>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div onClick={() => setLightbox(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.88)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, cursor: 'zoom-out' }}>
          <img src={lightbox.src} alt={lightbox.alt} style={{ maxWidth: '90vw', maxHeight: '92vh', objectFit: 'contain', borderRadius: 16, boxShadow: '0 0 80px rgba(232,98,138,0.5)', cursor: 'default' }} onClick={e => e.stopPropagation()} />
          <button onClick={() => setLightbox(null)} style={{ position: 'absolute', top: 20, right: 20, background: 'white', border: 'none', borderRadius: '50%', width: 44, height: 44, fontSize: '1.1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 16px rgba(0,0,0,0.2)' }}>✕</button>
          <div style={{ position: 'absolute', bottom: 24, left: 0, right: 0, textAlign: 'center' }}>
            <span style={{ fontFamily: 'Poppins', color: 'rgba(255,255,255,0.8)', fontSize: '0.85rem' }}>{lightbox.alt}</span>
          </div>
        </div>
      )}
    </section>
  )
}

/* ─── Testimonials / Compliments ─── */
const REVIEWS = [
  { name: 'Simran Kaur', event: 'Bride — December 2024', rating: 5, text: 'Shwetha ma\'am is an absolute gem! She did my bridal makeup and I looked like a QUEEN. My photos came out flawless and everyone at the wedding kept asking who did my makeup. 100% recommend her to every bride!', img: '👰' },
  { name: 'Priya Sharma', event: 'Reception — October 2024', rating: 5, text: 'I\'ve tried many makeup artists in Mangaluru but nobody matches Shwetha. She understands your features, your outfit, and creates the most perfect look. My skin looked like porcelain all night!', img: '💄' },
  { name: 'Manpreet Sandhu', event: 'Sangeet — September 2024', rating: 5, text: 'The makeup lasted the entire night through all the dancing and emotions. The HD finish was incredible. She is so professional, caring, and talented. Book her NOW if you want to be a stunning bride!', img: '✨' },
  { name: 'Deepika Verma', event: 'Pre-Bridal Course Student', rating: 5, text: 'I enrolled in her makeup academy and it changed my life! Shwetha teaches with so much dedication. Her techniques are professional-grade. I now have my own clientele thanks to her!', img: '🎓' },
  { name: 'Harpreet Gill', event: 'Mehendi Bride — August 2024', rating: 5, text: 'Such soft hands and such artistic talent! The mehendi look she created for my ceremony was beyond my dreams. Simple, elegant, and perfectly matching my lehenga. Will always come back!', img: '🌸' },
  { name: 'Ritu Malhotra', event: 'Photoshoot — July 2024', rating: 5, text: 'She did my professional photoshoot makeup and every single photo came out magazine-worthy. Her airbrush technique is elite. I literally felt like a celebrity for the day. Highly highly recommend!', img: '📸' },
]

function Reviews() {
  return (
    <section id="reviews" style={{ padding: '100px 24px', background: 'linear-gradient(180deg, #fff8f9 0%, #fde8ef 100%)', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 64 }}>
          <span className="font-script" style={{ color: '#e8628a', fontSize: '1.2rem' }}>What Clients Say</span>
          <h2 className="font-display" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, color: '#2d1a1e', marginTop: 6 }}>Love & <span className="gradient-text">Compliments</span></h2>
          <div className="section-divider" />
          <p style={{ fontFamily: 'Poppins', color: '#7a4560', maxWidth: 480, margin: '16px auto 0', lineHeight: 1.8 }}>Real stories from real brides — the greatest joy is seeing you shine on your special day.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24 }}>
          {REVIEWS.map((r, i) => (
            <div key={r.name} className={`review-card reveal`} style={{ padding: '32px 28px', transitionDelay: `${i * 0.08}s` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <div style={{ fontSize: '2.5rem' }}>{r.img}</div>
                <div className="stars">{'★'.repeat(r.rating)}</div>
              </div>
              <p style={{ fontFamily: 'Poppins', fontSize: '0.88rem', color: '#5a3050', lineHeight: 1.75, fontStyle: 'italic', marginBottom: 20 }}>"{r.text}"</p>
              <div style={{ borderTop: '1px solid rgba(232,98,138,0.15)', paddingTop: 16 }}>
                <div style={{ fontFamily: 'Poppins', fontWeight: 700, color: '#2d1a1e', fontSize: '0.92rem' }}>{r.name}</div>
                <div style={{ fontFamily: 'Poppins', fontSize: '0.78rem', color: '#b06080', marginTop: 2 }}>{r.event}</div>
              </div>
            </div>
          ))}
        </div>
        {/* Overall rating banner */}
        <div className="reveal glass-card" style={{ marginTop: 48, padding: '32px 40px', textAlign: 'center', display: 'flex', flexWrap: 'wrap', gap: 32, justifyContent: 'center', alignItems: 'center' }}>
          {[['4.9/5', 'Overall Rating'], ['500+', 'Happy Clients'], ['100%', 'Recommend Us'], ['8+', 'Years in Beauty']].map(([n, l]) => (
            <div key={l} style={{ textAlign: 'center' }}>
              <div className="stat-number">{n}</div>
              <div style={{ fontFamily: 'Poppins', fontSize: '0.8rem', color: '#b06080', fontWeight: 600, marginTop: 4 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Featured Compliments (Spotlight) ─── */
const SPOTLIGHT_REVIEWS = [
  {
    name: 'Navneet Kaur',
    event: 'Anand Karaj Bride — January 2025',
    quote: 'I cried happy tears when I saw myself in the mirror. Shwetha ma\'am transformed me into the most beautiful version of myself. Every single family member complimented my makeup. She is truly gifted — I felt like I was glowing from within. This was the best decision I made for my wedding!',
    highlight: 'Felt like glowing from within',
    avatar: '👑',
  },
  {
    name: 'Akansha Mehta',
    event: 'Destination Wedding — Goa, March 2025',
    quote: 'Even in Goa\'s humidity, my makeup stayed flawless for 14 hours straight! The airbrush technique she used was absolute magic. I\'ve never felt so confident and beautiful. She traveled with us and was so professional throughout. Not just a makeup artist — she becomes family!',
    highlight: '14 hours of flawless makeup',
    avatar: '🌺',
  },
  {
    name: 'Gurleen Bhatia',
    event: 'Academy Graduate — Batch 2024',
    quote: 'I joined Shwetha Ma\'am\'s academy with zero knowledge and left as a confident professional. Within 3 months of graduating, I had my own bridal bookings! Her teaching style is patient, detailed, and completely practical. She truly invests in every student\'s success. Forever grateful!',
    highlight: 'From zero to professional artist',
    avatar: '🎓',
  },
]

function FeaturedCompliments() {
  const [active, setActive] = useState(0)
  const current = SPOTLIGHT_REVIEWS[active]
  return (
    <section style={{ padding: '100px 24px', background: 'linear-gradient(135deg, #1a0d10 0%, #2d1020 50%, #1a0d10 100%)', position: 'relative', zIndex: 1, overflow: 'hidden' }}>
      {/* Decorative blobs */}
      <div style={{ position: 'absolute', top: -80, left: -80, width: 320, height: 320, borderRadius: '50%', background: 'rgba(232,98,138,0.12)', filter: 'blur(60px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -60, right: -60, width: 280, height: 280, borderRadius: '50%', background: 'rgba(240,122,170,0.1)', filter: 'blur(50px)', pointerEvents: 'none' }} />
      <div style={{ maxWidth: 900, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 56 }}>
          <span className="font-script" style={{ color: '#f07aaa', fontSize: '1.2rem' }}>Words That Warm Our Heart</span>
          <h2 className="font-display" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, color: 'white', marginTop: 6 }}>
            Client <span style={{ background: 'linear-gradient(135deg, #e8628a, #f07aaa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Spotlights</span>
          </h2>
          <div className="section-divider" />
        </div>

        {/* Main spotlight card */}
        <div className="reveal" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(232,98,138,0.25)', borderRadius: 32, padding: '52px 48px', backdropFilter: 'blur(20px)', textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontSize: '3.5rem', marginBottom: 20 }}>{current.avatar}</div>
          {/* Big quote mark */}
          <div style={{ fontFamily: 'Playfair Display', fontSize: '6rem', color: 'rgba(232,98,138,0.25)', lineHeight: 0.5, marginBottom: 24, userSelect: 'none' }}>"</div>
          <p style={{ fontFamily: 'Poppins', fontSize: 'clamp(1rem, 2vw, 1.18rem)', color: 'rgba(255,255,255,0.88)', lineHeight: 1.85, fontStyle: 'italic', maxWidth: 680, margin: '0 auto 32px' }}>
            {current.quote}
          </p>
          {/* Highlight pill */}
          <div style={{ display: 'inline-block', background: 'linear-gradient(135deg, rgba(232,98,138,0.3), rgba(240,122,170,0.2))', border: '1px solid rgba(232,98,138,0.4)', borderRadius: 50, padding: '8px 22px', marginBottom: 28 }}>
            <span style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: '0.82rem', color: '#f5a8c8', letterSpacing: '0.05em' }}>✦ {current.highlight}</span>
          </div>
          <div>
            <div style={{ fontFamily: 'Poppins', fontWeight: 700, color: 'white', fontSize: '1rem' }}>{current.name}</div>
            <div style={{ fontFamily: 'Poppins', fontSize: '0.82rem', color: 'rgba(240,122,170,0.8)', marginTop: 4 }}>{current.event}</div>
          </div>
          <div className="stars" style={{ marginTop: 16, fontSize: '1.2rem' }}>★★★★★</div>
        </div>

        {/* Selector tabs */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap' }}>
          {SPOTLIGHT_REVIEWS.map((r, i) => (
            <button key={i} onClick={() => setActive(i)}
              style={{ background: active === i ? 'linear-gradient(135deg, #e8628a, #f07aaa)' : 'rgba(255,255,255,0.07)', border: active === i ? 'none' : '1px solid rgba(232,98,138,0.25)', borderRadius: 50, padding: '10px 22px', cursor: 'pointer', fontFamily: 'Poppins', fontWeight: 600, fontSize: '0.82rem', color: active === i ? 'white' : 'rgba(255,255,255,0.6)', transition: 'all 0.3s', boxShadow: active === i ? '0 4px 20px rgba(232,98,138,0.4)' : 'none' }}>
              {r.avatar} {r.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Appointment Section ─── */
function Appointment() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', date: '', time: '', notes: '' })
  const [submitted, setSubmitted] = useState(false)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
    setForm({ name: '', phone: '', email: '', service: '', date: '', time: '', notes: '' })
  }
  return (
    <section id="appointment" style={{ padding: '100px 24px', background: '#ffffff', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 56 }}>
          <span className="font-script" style={{ color: '#e8628a', fontSize: '1.2rem' }}>Reserve Your Spot</span>
          <h2 className="font-display" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, color: '#2d1a1e', marginTop: 6 }}>Book an <span className="gradient-text">Appointment</span></h2>
          <div className="section-divider" />
          <p style={{ fontFamily: 'Poppins', color: '#7a4560', maxWidth: 460, margin: '16px auto 0', lineHeight: 1.8 }}>Secure your date today. Slots fill up fast — especially for wedding season!</p>
        </div>
        {submitted ? (
          <div className="glass-card reveal" style={{ padding: '60px 40px', textAlign: 'center' }}>
            <div style={{ fontSize: '4rem', marginBottom: 16 }}>💌</div>
            <h3 className="font-display" style={{ fontSize: '1.8rem', color: '#e8628a', marginBottom: 12 }}>Booking Request Sent!</h3>
            <p style={{ fontFamily: 'Poppins', color: '#7a4560', lineHeight: 1.7 }}>Thank you! Shwetha will contact you within 24 hours to confirm your appointment. We can't wait to make you look stunning! ✨</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="reveal glass-card" style={{ padding: '48px 40px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 }}>
              <div>
                <label style={{ fontFamily: 'Poppins', fontWeight: 600, fontSize: '0.82rem', color: '#6b2242', display: 'block', marginBottom: 8 }}>Full Name *</label>
                <input required className="form-input" placeholder="Your name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
              </div>
              <div>
                <label style={{ fontFamily: 'Poppins', fontWeight: 600, fontSize: '0.82rem', color: '#6b2242', display: 'block', marginBottom: 8 }}>Phone Number *</label>
                <input required className="form-input" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
              </div>
              <div>
                <label style={{ fontFamily: 'Poppins', fontWeight: 600, fontSize: '0.82rem', color: '#6b2242', display: 'block', marginBottom: 8 }}>Email Address</label>
                <input type="email" className="form-input" placeholder="your@email.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
              </div>
              <div>
                <label style={{ fontFamily: 'Poppins', fontWeight: 600, fontSize: '0.82rem', color: '#6b2242', display: 'block', marginBottom: 8 }}>Service *</label>
                <select required className="form-input" value={form.service} onChange={e => setForm({...form, service: e.target.value})} style={{ cursor: 'pointer' }}>
                  <option value="">Select Service</option>
                  <option>Bridal Makeup</option>
                  <option>HD Makeup</option>
                  <option>Airbrush Makeup</option>
                  <option>Party Glam</option>
                  <option>Pre-Bridal Package</option>
                  <option>Hairstyling</option>
                  <option>Mehendi & Saree</option>
                  <option>Makeup Course</option>
                </select>
              </div>
              <div>
                <label style={{ fontFamily: 'Poppins', fontWeight: 600, fontSize: '0.82rem', color: '#6b2242', display: 'block', marginBottom: 8 }}>Preferred Date *</label>
                <input required type="date" className="form-input" value={form.date} onChange={e => setForm({...form, date: e.target.value})} />
              </div>
              <div>
                <label style={{ fontFamily: 'Poppins', fontWeight: 600, fontSize: '0.82rem', color: '#6b2242', display: 'block', marginBottom: 8 }}>Preferred Time</label>
                <input type="time" className="form-input" value={form.time} onChange={e => setForm({...form, time: e.target.value})} />
              </div>
            </div>
            <div style={{ marginTop: 20 }}>
              <label style={{ fontFamily: 'Poppins', fontWeight: 600, fontSize: '0.82rem', color: '#6b2242', display: 'block', marginBottom: 8 }}>Special Requests / Notes</label>
              <textarea className="form-input" rows={4} placeholder="Tell us about your event, outfit, or any special requirements..." value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} style={{ resize: 'vertical' }} />
            </div>
            <div style={{ textAlign: 'center', marginTop: 32 }}>
              <button type="submit" className="btn-primary" style={{ padding: '16px 48px', fontSize: '1rem' }}>Confirm Booking ✨</button>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}

/* ─── FAQ ─── */
const FAQS = [
  { q: 'How far in advance should I book for bridal makeup?', a: 'We recommend booking at least 3-6 months in advance for bridal bookings, especially for peak wedding season (Oct-Feb). Popular dates fill up very quickly!' },
  { q: 'Do you provide services at home / on-location?', a: 'Yes! We offer on-location services for bridal parties throughout Mangaluru and nearby areas. Travel charges may apply depending on the distance.' },
  { q: 'What makeup brands do you use?', a: 'We exclusively use premium international brands including MAC, NARS, Charlotte Tilbury, Huda Beauty, Kryolan, and other professional-grade products that are skin-safe and long-lasting.' },
  { q: 'Is a trial session available before the wedding?', a: 'Absolutely! We strongly recommend a bridal trial session 1-2 weeks before your wedding. This helps finalize your look and ensures everything is perfect on your big day.' },
  { q: 'Do you offer group packages for bridal parties?', a: 'Yes! We have special packages for complete bridal parties including the bride, bridesmaids, mother of the bride, and family members. Contact us for customized group pricing.' },
  { q: 'How long does the makeup application take?', a: 'Bridal makeup typically takes 2.5-3 hours. Party and occasion makeup takes 45-90 minutes. Please plan accordingly and book your slot with buffer time.' },
  { q: 'Do you teach makeup courses?', a: 'Yes! Our academy offers beginner to advanced courses. Learn professional techniques, business skills, and start your own career in beauty. Contact us for course details and schedules.' },
  { q: 'What payment methods do you accept?', a: 'We accept cash, UPI (PhonePe/Google Pay/Paytm), bank transfer, and all major digital wallets. An advance booking deposit is required to secure your date.' },
]

function FAQ() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section id="faq" style={{ padding: '100px 24px', background: 'linear-gradient(180deg, #fde8ef 0%, #fff8f9 100%)', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 56 }}>
          <span className="font-script" style={{ color: '#e8628a', fontSize: '1.2rem' }}>Got Questions?</span>
          <h2 className="font-display" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, color: '#2d1a1e', marginTop: 6 }}>Frequently Asked <span className="gradient-text">Questions</span></h2>
          <div className="section-divider" />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {FAQS.map((f, i) => (
            <div key={i} className="faq-item reveal" style={{ transitionDelay: `${i * 0.05}s` }}>
              <button onClick={() => setOpen(open === i ? null : i)} style={{ width: '100%', background: 'none', border: 'none', padding: '20px 24px', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
                <span style={{ fontFamily: 'Poppins', fontWeight: 600, fontSize: '0.95rem', color: '#2d1a1e', textAlign: 'left' }}>{f.q}</span>
                <span style={{ color: '#e8628a', fontSize: '1.3rem', flexShrink: 0, transition: 'transform 0.3s', transform: open === i ? 'rotate(45deg)' : 'none' }}>+</span>
              </button>
              <div style={{ maxHeight: open === i ? 200 : 0, overflow: 'hidden', transition: 'max-height 0.4s ease', padding: open === i ? '0 24px 20px' : '0 24px' }}>
                <p style={{ fontFamily: 'Poppins', fontSize: '0.88rem', color: '#7a4560', lineHeight: 1.75 }}>{f.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Map & Contact ─── */
function Contact() {
  return (
    <section id="contact" style={{ padding: '100px 24px', background: '#ffffff', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 64 }}>
          <span className="font-script" style={{ color: '#e8628a', fontSize: '1.2rem' }}>Find Us</span>
          <h2 className="font-display" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, color: '#2d1a1e', marginTop: 6 }}>Visit <span className="gradient-text">Our Studio</span></h2>
          <div className="section-divider" />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 48, alignItems: 'start' }}>
          {/* Info */}
          <div>
            {[
              { icon: '📍', title: 'Studio Address', content: 'Hightech Biomedical Building, SL Mathias Rd, Attavar, Mangaluru, Karnataka 575001' },
              { icon: '📞', title: 'Call / WhatsApp', content: '+91 89701 07319' },
              { icon: '📸', title: 'Instagram', content: 'Makeup by Shringara' },
              { icon: '🕐', title: 'Studio Hours', content: 'Mon–Sun: 8:00 AM – 8:00 PM\n(Appointments preferred)' },
            ].map((item, i) => (
              <div key={item.title} className="reveal" style={{ display: 'flex', gap: 20, marginBottom: 28, transitionDelay: `${i * 0.1}s` }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: 'linear-gradient(135deg, #fde8ef, #f5c8d8)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', flexShrink: 0 }}>{item.icon}</div>
                <div>
                  <div style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: '0.9rem', color: '#2d1a1e', marginBottom: 4 }}>{item.title}</div>
                  <div style={{ fontFamily: 'Poppins', fontSize: '0.85rem', color: '#7a4560', lineHeight: 1.6, whiteSpace: 'pre-line' }}>{item.content}</div>
                </div>
              </div>
            ))}
            <div className="reveal" style={{ display: 'flex', gap: 12, marginTop: 8 }}>
              <a href="tel:+918970107319" className="btn-primary" style={{ padding: '12px 24px', fontSize: '0.85rem', textDecoration: 'none' }}>📞 Call Now</a>
              <a href="https://wa.me/918970107319" target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ padding: '12px 24px', fontSize: '0.85rem', textDecoration: 'none', display: 'inline-block' }}>💬 WhatsApp</a>
            </div>
          </div>
          {/* Map */}
          <div className="reveal from-right map-container" style={{ height: 420 }}>
            <iframe
              title="Madimal Shringara by Shwetha Ajay Studio Location"
              width="100%" height="100%"
              style={{ border: 0, display: 'block' }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU2d3s&q=Hightech+Biomedical+Building,SL+Mathias+Rd,Attavar,Mangaluru,Karnataka+575001"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── CTA Section ─── */
function CTA() {
  return (
    <section style={{ padding: '100px 24px', background: 'linear-gradient(135deg, #c8457a 0%, #e8628a 40%, #f07aaa 70%, #e8628a 100%)', position: 'relative', zIndex: 1, overflow: 'hidden' }}>
      {/* Background decorative blobs */}
      <div style={{ position: 'absolute', top: -60, right: -60, width: 300, height: 300, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', filter: 'blur(40px)' }} />
      <div style={{ position: 'absolute', bottom: -40, left: -40, width: 250, height: 250, borderRadius: '50%', background: 'rgba(255,255,255,0.08)', filter: 'blur(40px)' }} />
      <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <div className="reveal">
          <div style={{ fontSize: '3rem', marginBottom: 16 }}>👑</div>
          <h2 className="font-display" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 800, color: 'white', lineHeight: 1.2, marginBottom: 20 }}>Ready to Look <span style={{ fontFamily: 'Dancing Script', fontStyle: 'italic' }}>Absolutely Stunning?</span></h2>
          <p style={{ fontFamily: 'Poppins', color: 'rgba(255,255,255,0.9)', fontSize: '1.05rem', lineHeight: 1.8, marginBottom: 40, maxWidth: 520, margin: '0 auto 40px' }}>Join hundreds of happy brides who trusted Madimal Shringara by Shwetha Ajay for their most special moments. Book your appointment today and let the magic begin!</p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#appointment" style={{ background: 'white', color: '#e8628a', fontFamily: 'Poppins', fontWeight: 700, padding: '16px 36px', borderRadius: 50, textDecoration: 'none', fontSize: '0.95rem', boxShadow: '0 8px 30px rgba(0,0,0,0.15)', transition: 'transform 0.3s, box-shadow 0.3s', display: 'inline-block' }}
              onMouseEnter={e => { (e.target as HTMLElement).style.transform = 'translateY(-3px)'; (e.target as HTMLElement).style.boxShadow = '0 12px 40px rgba(0,0,0,0.2)' }}
              onMouseLeave={e => { (e.target as HTMLElement).style.transform = 'none'; (e.target as HTMLElement).style.boxShadow = '0 8px 30px rgba(0,0,0,0.15)' }}>
              ✨ Book Appointment
            </a>
            <a href="https://wa.me/918970107319" target="_blank" rel="noopener noreferrer" style={{ background: 'rgba(255,255,255,0.15)', border: '2px solid rgba(255,255,255,0.7)', color: 'white', fontFamily: 'Poppins', fontWeight: 600, padding: '16px 36px', borderRadius: 50, textDecoration: 'none', fontSize: '0.95rem', display: 'inline-block', transition: 'all 0.3s', backdropFilter: 'blur(10px)' }}
              onMouseEnter={e => { (e.target as HTMLElement).style.background = 'rgba(255,255,255,0.25)' }}
              onMouseLeave={e => { (e.target as HTMLElement).style.background = 'rgba(255,255,255,0.15)' }}>
              💬 Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer style={{ background: '#1a0d10', color: 'white', padding: '64px 24px 32px', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 40, marginBottom: 48 }}>
          <div>
            <span className="font-script gradient-text" style={{ fontSize: '1.8rem' }}>Madimal Shringara</span>
            <p style={{ fontFamily: 'Poppins', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.15em', color: '#b06080', textTransform: 'uppercase', marginTop: 4, marginBottom: 16 }}>by Shwetha Ajay · Makeup Studio</p>
            <p style={{ fontFamily: 'Poppins', fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.7 }}>Premium bridal and beauty services in Mangaluru. Where artistry meets elegance for your most cherished moments.</p>
          </div>
          <div>
            <h4 style={{ fontFamily: 'Poppins', fontWeight: 700, color: 'white', marginBottom: 16, fontSize: '0.9rem' }}>Quick Links</h4>
            {['Home', 'Services', 'Gallery', 'Reviews', 'Book Appointment', 'FAQ'].map(l => (
              <a key={l} href={`#${l.toLowerCase().replace(' ', '')}`} style={{ display: 'block', fontFamily: 'Poppins', fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', textDecoration: 'none', marginBottom: 8, transition: 'color 0.2s' }}
                onMouseEnter={e => (e.target as HTMLElement).style.color = '#e8628a'}
                onMouseLeave={e => (e.target as HTMLElement).style.color = 'rgba(255,255,255,0.6)'}>{l}</a>
            ))}
          </div>
          <div>
            <h4 style={{ fontFamily: 'Poppins', fontWeight: 700, color: 'white', marginBottom: 16, fontSize: '0.9rem' }}>Services</h4>
            {['Bridal Makeup', 'HD Makeup', 'Airbrush Makeup', 'Party Glam', 'Hairstyling', 'Makeup Academy'].map(l => (
              <div key={l} style={{ fontFamily: 'Poppins', fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', marginBottom: 8 }}>{l}</div>
            ))}
          </div>
          <div>
            <h4 style={{ fontFamily: 'Poppins', fontWeight: 700, color: 'white', marginBottom: 16, fontSize: '0.9rem' }}>Contact</h4>
            <p style={{ fontFamily: 'Poppins', fontSize: '0.82rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, marginBottom: 12 }}>Hightech Biomedical Building, SL Mathias Rd, Attavar, Mangaluru, Karnataka 575001</p>
            <a href="tel:+918970107319" style={{ display: 'block', fontFamily: 'Poppins', fontSize: '0.85rem', color: '#e8628a', textDecoration: 'none', marginBottom: 6 }}>📞 +91 89701 07319</a>
            <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
              {[
                { href: 'https://instagram.com/makeupbyshringara', label: '📸', bg: '#c13584' },
                { href: 'https://wa.me/918970107319', label: '💬', bg: '#25d366' },
              ].map(b => (
                <a key={b.href} href={b.href} target="_blank" rel="noopener noreferrer" style={{ width: 40, height: 40, borderRadius: '50%', background: b.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', textDecoration: 'none', transition: 'transform 0.2s, box-shadow 0.2s', boxShadow: `0 4px 12px ${b.bg}55` }}
                  onMouseEnter={e => (e.target as HTMLElement).style.transform = 'scale(1.15)'}
                  onMouseLeave={e => (e.target as HTMLElement).style.transform = 'none'}>{b.label}</a>
              ))}
            </div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 24, textAlign: 'center' }}>
          <p style={{ fontFamily: 'Poppins', fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>© 2025 Madimal Shringara by Shwetha Ajay. All rights reserved. Made with 💄 in Mangaluru, Karnataka.</p>
        </div>
      </div>
    </footer>
  )
}

/* ─── Floating Social Buttons ─── */
function FloatingSocial() {
  return (
    <div style={{ position: 'fixed', bottom: 24, right: 20, display: 'flex', flexDirection: 'column', gap: 12, zIndex: 999 }}>
      <a href="https://wa.me/918970107319" target="_blank" rel="noopener noreferrer" className="float-btn" style={{ background: '#25d366', color: 'white', fontSize: '1.5rem' }} title="Chat on WhatsApp">
        <svg viewBox="0 0 24 24" width="26" height="26" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.123 1.533 5.862L0 24l6.308-1.507A11.934 11.934 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.847 0-3.587-.5-5.096-1.375l-.366-.218-3.746.894.946-3.653-.24-.381A9.946 9.946 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
      </a>
      <a href="https://instagram.com/makeupbyshringara" target="_blank" rel="noopener noreferrer" className="float-btn" style={{ background: 'linear-gradient(135deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)', color: 'white', fontSize: '1.5rem' }} title="Follow on Instagram">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="white"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
      </a>
    </div>
  )
}

/* ─── Root App ─── */
export default function App() {
  useReveal()
  return (
    <div style={{ position: 'relative', background: 'var(--background)' }}>
      <FloatingBalls />
      <Navbar />
      <main style={{ position: 'relative', zIndex: 1 }}>
        <Hero />
        <MarqueeStrip />
        <Services />
        <WhyChooseUs />
        <Gallery />
        <Reviews />
        <FeaturedCompliments />
        <Appointment />
        <FAQ />
        <Contact />
        <CTA />
      </main>
      <Footer />
      <FloatingSocial />
    </div>
  )
}
