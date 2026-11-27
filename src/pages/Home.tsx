import { Brand } from '@/components/Brand'
import { Button } from '@/components/ui/button'
import { PhotoCredits } from '@/components/PhotoCredits'
import { useState } from 'react'

function MobileMenu() {
  const [open, setOpen] = useState(false)
  return <div className="relative md:hidden"><button type="button" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(value => !value)} className="min-h-11 rounded-md border border-border px-3 text-sm focus-visible:outline-2 focus-visible:outline-ring">{open ? 'Close menu' : 'Menu'}</button>{open && <div id="mobile-nav" className="absolute right-0 top-full z-20 mt-2 grid min-w-36 rounded-md border border-border bg-background p-2 shadow-raised"><a onClick={() => setOpen(false)} href="#experience" className="flex min-h-11 items-center px-3 text-sm">Experience</a><a onClick={() => setOpen(false)} href="#teaching" className="flex min-h-11 items-center px-3 text-sm">Teaching</a><a onClick={() => setOpen(false)} href="#about" className="flex min-h-11 items-center px-3 text-sm">About</a></div>}</div>
}

const roles = [
  { role: 'Senior Automation Engineer', place: 'Nisum', detail: 'Designing automated functional test suites with mabl and evaluating AI-assisted test generation, self-healing, cross-browser, and API testing.' },
  { role: 'Automation Lead', place: 'Wavetec', detail: 'Introduced test automation with a Playwright and JavaScript framework, integrated into GitLab CI/CD, reducing manual regression effort by 70%.' },
  { role: 'Earlier engineering roles', place: 'Xynotech · Aciano Technologies · Indus Valley Labs · CHECK24', detail: 'Worked across front-end, API, mobile, and performance testing in Pakistan and Germany.' },
]

export default function Home() {
  return <>
    <header className="relative z-10 border-b border-border/70">
      <div className="mx-auto flex min-h-[76px] max-w-content items-center justify-between gap-3 px-gutter">
        <Brand />
        <nav aria-label="Main navigation" className="flex shrink-0 items-center gap-2 md:gap-8">
          <div className="hidden items-center gap-7 md:flex"><a href="#experience" className="flex min-h-11 items-center text-sm text-muted-foreground">Experience</a><a href="#teaching" className="flex min-h-11 items-center text-sm text-muted-foreground">Teaching</a><a href="#about" className="flex min-h-11 items-center text-sm text-muted-foreground">About</a></div>
          <MobileMenu />
          <Button asChild className="min-h-11 px-3 md:px-5"><a href="#contact">Contact</a></Button>
        </nav>
      </div>
    </header>
    <main id="top">
      <section className="mx-auto grid max-w-content items-center gap-8 px-gutter pb-16 pt-12 md:grid-cols-[1fr_auto] md:gap-12 md:pb-24 md:pt-16">
        <div className="order-2 md:order-1">
          <p className="mb-5 font-label text-xs font-semibold uppercase tracking-[0.15em] text-primary">Software quality · test automation · AI</p>
          <h1 className="max-w-3xl font-display text-[length:clamp(2.45rem,7vw,5.5rem)] font-medium leading-[0.98] tracking-[-0.045em]">Building quality into software and learning</h1>
          <div className="mt-7 flex flex-wrap gap-3"><Button asChild className="min-h-12 px-6"><a href="#experience">Explore my work</a></Button><a href="mailto:alimuham8@gmail.com?subject=Professional%20enquiry" className="inline-flex min-h-12 items-center px-4 font-medium text-primary underline-offset-4 hover:underline">Get in touch</a></div>
        </div>
        <figure className="relative order-1 justify-self-end md:order-2">
          <div className="absolute -bottom-3 -left-3 h-[40%] w-[40%] rounded-panel bg-secondary max-md:hidden" aria-hidden="true" />
          <img src="/images/muhammad-ali-profile.webp" alt="Muhammad Ali, software automation engineer and university faculty member." width="1404" height="1120" fetchPriority="high" className="relative aspect-[4/3] w-[min(42vw,20rem)] rounded-panel object-cover object-[center_28%] shadow-raised max-md:w-40" />
          <figcaption className="relative mt-3 text-right font-label text-xs tracking-wide text-muted-foreground">Engineer · educator · advisor</figcaption>
        </figure>
      </section>

      <section id="experience" className="scroll-mt-8 bg-card py-section">
        <div className="mx-auto max-w-content px-gutter">
          <div className="mb-10 grid gap-5 md:mb-14 md:grid-cols-[0.8fr_1.2fr] md:items-end"><div><p className="font-label text-xs font-semibold uppercase tracking-[0.15em] text-primary">Industry practice</p><h2 className="mt-3 font-display text-4xl font-medium tracking-[-0.04em] md:text-6xl">Automation with outcomes</h2></div><p className="max-w-xl text-muted-foreground">Across more than eight years in banking, enterprise, e-commerce, and customer-experience products, I’ve helped teams make quality part of delivery.</p></div>
          <div className="grid gap-x-12 md:grid-cols-[1fr_1fr]">
            {roles.map((item) => <article key={item.role} className="grid gap-2 border-t border-border py-6 sm:grid-cols-[0.8fr_1.2fr]"><div><h3 className="font-display text-2xl font-medium">{item.role}</h3><p className="mt-1 text-sm font-medium text-primary">{item.place}</p></div><p className="text-sm leading-relaxed text-muted-foreground">{item.detail}</p></article>)}
            <aside className="border-t border-primary/40 py-6"><p className="font-label text-xs font-semibold uppercase tracking-[0.12em] text-primary">Tools across the practice</p><p className="mt-3 max-w-xl leading-relaxed">Playwright, JavaScript, GitLab CI/CD, Selenium, Cypress, Cucumber, Rest Assured, Postman, JMeter, and mabl.</p></aside>
          </div>
        </div>
      </section>

      <section id="teaching" className="scroll-mt-8 bg-background py-section">
        <div className="mx-auto grid max-w-content gap-10 px-gutter md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <div><p className="font-label text-xs font-semibold uppercase tracking-[0.15em] text-primary">Teaching & advising</p><h2 className="mt-3 max-w-md font-display text-4xl font-medium tracking-[-0.04em] md:text-5xl">Bringing practice into the classroom</h2><p className="mt-5 max-w-md text-muted-foreground">Permanent faculty member at Muhammad Ali Jinnah University, teaching the foundations and applications behind modern software and AI.</p></div>
          <div className="space-y-8">
            <div><h3 className="font-label text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">Current courses</h3><ul className="mt-3 divide-y divide-border border-y border-border">{['Design and Analysis of Algorithms', 'Natural Language Processing', 'Programming for AI'].map(course => <li key={course} className="py-4 font-display text-2xl">{course}</li>)}</ul></div>
            <div className="grid gap-6 sm:grid-cols-2"><div><h3 className="font-label text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">Previous visiting faculty</h3><p className="mt-3 leading-relaxed">Bahria University, Szabist University, Sir Syed University (SSUET), and Indus University.</p></div><div><h3 className="font-label text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">Academic contribution</h3><p className="mt-3 leading-relaxed">Curriculum, final-year project, and graduate-employability advice for DHA Suffa University and Newports Institute; faculty training recognized as Trainer of Teachers at Jinnah University for Women.</p></div></div>
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-8 bg-secondary py-section">
        <div className="mx-auto grid max-w-content gap-10 px-gutter md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <div><p className="font-label text-xs font-semibold uppercase tracking-[0.15em] text-primary">Education</p><h2 className="mt-3 font-display text-4xl font-medium tracking-[-0.04em] md:text-5xl">A foundation in computer science</h2></div>
          <div className="space-y-6"><article><h3 className="font-display text-2xl font-medium">Master’s in Computer Science</h3><p className="mt-1 font-medium">University of Passau, Germany</p><p className="mt-2 text-muted-foreground">Thesis on graph representation learning using ngram2vec, grounding my interests in machine learning and text mining.</p></article><article className="border-t border-foreground/20 pt-6"><h3 className="font-display text-2xl font-medium">Bachelor’s in Computer Science</h3><p className="mt-1 font-medium">FAST-NUCES</p></article><p className="border-l-2 border-primary pl-5 font-display text-xl leading-relaxed">“My goal is to bridge academic learning and industry practice, so people can build the skills real-world software and AI systems demand.”</p></div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-0 bg-foreground text-background">
        <div className="mx-auto grid max-w-content gap-8 px-gutter py-section md:grid-cols-[1fr_auto] md:items-end md:gap-12"><div><h2 className="max-w-3xl font-display text-4xl font-medium tracking-[-0.04em] text-primary-foreground md:text-6xl">Let’s connect engineering and education</h2><p className="mt-5 max-w-xl text-background/75">For opportunities, academic collaboration, or a conversation about automation and AI-driven testing, email me directly.</p></div><Button asChild variant="secondary" className="min-h-12 w-fit px-6 text-base"><a href="mailto:alimuham8@gmail.com?subject=Professional%20enquiry">Email Muhammad</a></Button></div>
      </section>
    </main>
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-content px-gutter py-8 md:py-10"><div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[1fr_auto_auto] md:gap-10"><div><Brand light /><p className="mt-2 max-w-sm text-sm text-background/75">Software quality · teaching · academic advising</p></div><nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-background/80"><a className="inline-flex min-h-11 items-center hover:text-primary-foreground" href="#experience">Experience</a><a className="inline-flex min-h-11 items-center hover:text-primary-foreground" href="#teaching">Teaching</a><a className="inline-flex min-h-11 items-center hover:text-primary-foreground" href="#about">Education</a></nav><a className="inline-flex min-h-11 items-center text-sm underline underline-offset-4 hover:text-primary-foreground" href="mailto:alimuham8@gmail.com">alimuham8@gmail.com</a></div><div className="mt-6 flex flex-col gap-3 border-t border-background/20 pt-5 text-xs text-background/70 sm:flex-row sm:items-center sm:justify-between"><p>© {new Date().getFullYear()} Muhammad Ali</p><PhotoCredits className="text-xs [&_a]:underline [&_a]:underline-offset-4 [&_a]:hover:text-primary-foreground" /><a href="#top" className="inline-flex min-h-11 items-center">Back to top ↑</a></div></div>
    </footer>
  </>
}
