const entries = [
  ["December 2026", "OCI AI Foundations Associate", "Oracle"],
  ["January 2026", "Full-Stack Web Development (MERN) Training", "Brototype, Cochin"],
  ["November 2025", "Next.js App Router Fundamentals", "Vercel"],
  ["2018–2021", "B.Com in Computer Applications", "MES College Kunnukara, Mahatma Gandhi University"],
]

export default function Education() {
  return (
    <section id="education" className="container mx-auto max-w-4xl px-4 py-20">
      <h2 className="mb-8 text-3xl font-bold tracking-tight sm:text-5xl">Education and credentials</h2>
      <ul className="divide-y border-y">
        {entries.map(([date, title, provider]) => (
          <li key={title} className="grid gap-1 py-5 sm:grid-cols-[10rem_1fr]">
            <span className="text-sm text-muted-foreground">{date}</span>
            <div><h3 className="font-semibold">{title}</h3><p className="text-muted-foreground">{provider}</p></div>
          </li>
        ))}
      </ul>
      <p className="mt-6">I’ve also solved over 200 data structures and algorithms problems on LeetCode.</p>
    </section>
  )
}
