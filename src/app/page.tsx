import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative pt-20 pb-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <h1 className="text-5xl md:text-7xl font-black tracking-tight text-slate-900 dark:text-white mb-6 leading-[1.1]">
              The Future of Architecture is <span className="text-primary">AI-Native</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 leading-relaxed px-4">
              Generate complex floor plans and high-fidelity 3D models from simple natural language descriptions. Built for the modern architect who demands speed without sacrificing structural integrity.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto px-8 py-4 bg-primary text-white rounded-xl font-bold text-lg hover:bg-primary/90 transition-all shadow-xl shadow-primary/20">
                Get Started for Free
              </button>
              <button className="w-full sm:w-auto px-8 py-4 bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl font-bold text-lg hover:bg-slate-300 dark:hover:bg-slate-700 transition-all flex items-center justify-center gap-2">
                <span className="material-symbols-outlined">play_circle</span>
                Watch Demo
              </button>
            </div>
          </div>

          {/* Product Mockup */}
          <div className="relative mx-auto max-w-6xl">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden">
              <div className="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-4 py-3 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="mx-auto bg-slate-200 dark:bg-slate-700 rounded-md px-3 py-1 text-[10px] text-slate-500 font-mono">arch-project-v2.ai</div>
              </div>
              <img
                alt="Software Interface"
                className="w-full h-auto object-cover aspect-[16/9]"
                src="/plan.jpg"
              />
            </div>
            <div className="absolute -top-10 -z-10 left-1/2 -translate-x-1/2 w-3/4 h-3/4 bg-primary/10 blur-[120px] rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-12 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-8">Trusted by Global Design Leaders</p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            <span className="text-2xl font-bold text-slate-800 dark:text-slate-200">GENSLER</span>
            <span className="text-2xl font-bold text-slate-800 dark:text-slate-200">HOK</span>
            <span className="text-2xl font-bold text-slate-800 dark:text-slate-200">PERKINS&amp;WILL</span>
            <span className="text-2xl font-bold text-slate-800 dark:text-slate-200">SOM</span>
            <span className="text-2xl font-bold text-slate-800 dark:text-slate-200">AECOM</span>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-primary font-bold text-sm tracking-widest uppercase mb-4">Core Capabilities</h2>
              <h3 className="text-4xl font-bold text-slate-900 dark:text-white leading-tight">Architectural Intelligence at Scale</h3>
            </div>
            <p className="max-w-sm text-slate-600 dark:text-slate-400">Our platform integrates directly into your workflow to accelerate design cycles and ensure structural integrity.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="group bg-white dark:bg-slate-800 p-8 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-primary transition-all duration-300 shadow-sm hover:shadow-xl">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                <span className="material-symbols-outlined text-3xl">space_dashboard</span>
              </div>
              <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-3">AI Floor Plan Generation</h4>
              <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                Instant 2D layouts optimized for space and flow based on your specific constraints and client needs.
              </p>
              <div className="aspect-video rounded-lg bg-slate-100 dark:bg-slate-700 overflow-hidden">
                <img alt="Floor Plan" className="w-full h-full object-cover opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0a39-YWl92kmZlFMCWzpQcn9XYTh6yXITZajli6ev44YmDyyyjdWhVIqZYLzROJqG1FlrvtJlZr9bGk1exnAQsqnHFt-RqSfhvLK_bcbcgapiVgVo5F5dNqsoaeHE9ElxrnueZGPsK2izqo6wKrlggmojWnpvW-z2DX9FoRrmuw3Mx3Nm74K2lQzsax5XUerrrOuLNsQc_0zC3UGBFUofAqDOItXJ9vypnmmeSD-FV8Y_LANcgPUzLmfvehFD2g8t8Fp6Lqo0IKYy" />
              </div>
            </div>
            {/* Feature 2 */}
            <div className="group bg-white dark:bg-slate-800 p-8 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-primary transition-all duration-300 shadow-sm hover:shadow-xl">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                <span className="material-symbols-outlined text-3xl">deployed_code</span>
              </div>
              <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-3">3D Visualization &amp; Analysis</h4>
              <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                High-fidelity rendering with live structural stress tests and real-time sunlight path analysis.
              </p>
              <div className="aspect-video rounded-lg bg-slate-100 dark:bg-slate-700 overflow-hidden">
                <img alt="3D Analysis" className="w-full h-full object-cover opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPi2n9hOAWKSf0IKVP8VleAsMOFnVDGS829sZp8OmFgTk78VnkBTBXDv7V3UJGx3GRcxqCFSL-xnySTpqCtCQ4OXnl6FdRQ7LiPQo_tMTCyOUOAiMs-sDk3QQr9y7BFY3xF4e-IcjBmg7otRpX85lMJCq0bhb8XYnf_28Ay__MXR3tChzOOXHa0sBHJ9kJt9q68OH5JqEq_YbZKb0LBQhgFBbI621LRWInxu0g4zHMj3p1gubDiABkljTpuBxIj3RGc1cha0Tpxt4k" />
              </div>
            </div>
            {/* Feature 3 */}
            <div className="group bg-white dark:bg-slate-800 p-8 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-primary transition-all duration-300 shadow-sm hover:shadow-xl">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                <span className="material-symbols-outlined text-3xl">verified</span>
              </div>
              <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Enterprise Compliance</h4>
              <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                Automated documentation that meets global building codes and rigorous enterprise standards.
              </p>
              <div className="aspect-video rounded-lg bg-slate-100 dark:bg-slate-700 overflow-hidden">
                <img alt="Compliance" className="w-full h-full object-cover opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKm4CYRGvGxjuwsQByb3HYH1b02vKamGokQ8LCtRrmz2BcOdxiO0-DR_q_3IW27g8DqwpeatGswmoyo-vms6ISDyKu4mbR135PZ0F52DkPUcAiQTUfXprG6UQPcL__PkY7vyhVE8pWgAGWGxEu-P9ELL9vG7D08FsAEZ0TGReqn3ECLpdCYV3GLEHmThAzQtt2L1jqAnBx7VJlpI2xNYx01Ahq8BR6Cd7zdfDDfO2j2xlU0PB1v9OuhNAjlkadSSngxeYgPzolW7SF" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-16 mb-24">
            <div>
              <h3 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">Seamless Workflow Integration</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-8 text-lg">
                ArchAI doesn&apos;t just generate images; it creates usable, editable BIM models that plug directly into Revit, Rhino, and AutoCAD.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                  <span className="font-medium">Direct export to industry standard CAD software</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                  <span className="font-medium">AI-assisted structural optimization for sustainability</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                  <span className="font-medium">Collaborative real-time editing for design teams</span>
                </li>
              </ul>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800">
                <img alt="High-fidelity 3D architectural render of a modern luxury villa" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC60_sYPFJoxTS7bd7YWxOfOXROG6b5hVKW5iLWIgN4bZQ8sgMrkgcBqQuL9DEhUhwBc4EH3LWys1VtrjxNm87ZvXG6_MUC41OiDbB9cKIAgWoMMBGcbYvJPTJPKosd6O7ERckDod4hU9vw-_X7xcAusW7p__vXkjwWD5pf5LCUrtvrCtjmzdsNWGXd1m8r3RdrCBtce0dGHEWd5Dx6qLGr8B4vxphiZ2rTwJAHD26ogQIZKUjLWPkr154M3HtXJM9bc1euDRjMywuQ" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 hidden sm:block">
                <div className="text-primary text-3xl font-bold mb-1">4.8x</div>
                <div className="text-xs text-slate-500 uppercase font-bold tracking-wider">Design Speedup</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto rounded-[2rem] bg-slate-900 dark:bg-primary/5 p-8 md:p-20 text-center relative overflow-hidden border border-slate-800 dark:border-primary/20">
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-primary/20 blur-[100px] rounded-full"></div>
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-primary/10 blur-[100px] rounded-full"></div>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">Ready to build the future?</h2>
            <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">
              Join 500+ leading architecture firms already using ArchAI to deliver projects faster, smarter, and with unmatched precision.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto px-10 py-4 bg-primary text-white rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-primary/40 transition-all">
                Request Enterprise Demo
              </button>
              <Link href="/pricing" className="w-full sm:w-auto px-10 py-4 border border-slate-700 text-white rounded-xl font-bold text-lg hover:bg-slate-800 transition-all text-center">
                View Pricing
              </Link>
            </div>
            <p className="mt-8 text-sm text-slate-500">No credit card required for 14-day trial.</p>
          </div>
        </div>
      </section>

      {/* CEO Message Section */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/3 flex justify-center">
              <div className="relative">
                <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-8 border-white dark:border-slate-800 shadow-2xl">
                  <img alt="Oussama, CEO of ArchAI" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHGDXtL4In8CXk2XjE2YPhOvDFcN2-xKKZ7xE7sgys14GwA83Bfa6QpRinifvsaNz7nJHj3jdlO1RApdfWX7bhOJ3IhlrN4Lh_krtAN-AmnuYDjmIxX7VaNvS8nOZ5mEwUsSEc01orb6WvPTRXk9AAlStdPoVP7K2knXjATO9R877fU2n4x6nts6d2TRADOTcJY1PPI7P-_HN-RZLPiK4X17rzW1xVK2MH9IY8Sy2rkmZkw1GEPSad9lwzeV7LrsUYCFD-KUhz9Mvv" />
                </div>
                <div className="absolute -bottom-4 -right-4 bg-primary text-white p-4 rounded-xl shadow-lg">
                  <span className="material-symbols-outlined text-3xl">format_quote</span>
                </div>
              </div>
            </div>
            <div className="w-full lg:w-2/3">
              <h2 className="text-primary font-bold text-sm tracking-widest uppercase mb-6">A Message from Leadership</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-8 leading-tight italic font-serif">
                &ldquo;Architecture is more than just buildings; it&apos;s about the environments that shape our lives. At ArchAI, we&apos;re giving architects the power of AI to dream bigger, build safer, and design the future of human habitation.&rdquo;
              </h3>
              <div className="flex flex-col gap-1">
                <span className="text-xl font-bold text-slate-900 dark:text-white">Oussama</span>
                <span className="text-slate-500 dark:text-slate-400 font-medium">CEO &amp; Founder, ArchAI</span>
              </div>
              <div className="mt-10 flex items-center gap-4">
                <div className="h-px w-12 bg-primary"></div>
                <Link href="/about" className="text-sm font-semibold text-primary uppercase tracking-widest hover:underline">
                  Learn About Our Vision &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
