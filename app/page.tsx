export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-sm font-medium px-3 py-1 rounded-full mb-6 border border-[#58a6ff]/20">
          For Discord Community Managers
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Stop Permission Creep<br />Before It Becomes a Crisis
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Discord Role Audit scans your servers to surface unused roles, dangerous permission overlaps, and security risks hiding in your role hierarchy.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Auditing — $15/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">Connect your Discord server in seconds. Cancel anytime.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-1 gap-4 mb-20 sm:grid-cols-3">
        {[
          { title: 'Unused Role Detection', desc: 'Find roles with zero members or no meaningful permissions wasting your hierarchy.' },
          { title: 'Permission Overlap Map', desc: 'See which roles grant duplicate permissions and consolidate safely.' },
          { title: 'Security Risk Score', desc: 'Get a risk score for dangerous permission combos like Admin + Manage Server.' },
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <h3 className="text-white font-semibold mb-2 text-sm">{f.title}</h3>
            <p className="text-[#8b949e] text-sm">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold text-sm mb-2 uppercase tracking-wide">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$15</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited server scans',
              'Role usage analytics dashboard',
              'Permission overlap reports',
              'Security risk scoring',
              'Scan history & trend tracking',
              'Email alerts for new risks',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-sm"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'How does Discord Role Audit connect to my server?',
              a: 'You authorize via Discord OAuth. We request read-only access to your server roles and member data — we never post messages or modify your server.',
            },
            {
              q: 'Is my server data stored permanently?',
              a: 'Scan results are stored so you can track changes over time. You can delete your data at any time from your dashboard.',
            },
            {
              q: 'Can I audit multiple servers?',
              a: 'Yes. Your $15/mo subscription covers unlimited servers. Add as many as you manage.',
            },
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <h3 className="text-white font-semibold mb-2 text-sm">{item.q}</h3>
              <p className="text-[#8b949e] text-sm">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs">
        &copy; {new Date().getFullYear()} Discord Role Audit. Not affiliated with Discord Inc.
      </footer>
    </main>
  )
}
