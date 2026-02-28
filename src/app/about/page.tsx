import Link from "next/link";

export default function AboutPage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-6">
            <span className="inline-block px-3 py-1 text-xs font-bold tracking-widest uppercase bg-primary/10 text-primary rounded-full w-fit">Our Mission</span>
            <h1 className="text-4xl md:text-6xl font-black leading-tight tracking-tight">
              Bridging Human Creativity with <span className="text-primary">Artificial Intelligence</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
              Revolutionizing the built environment through advanced generative design and neural architecture. We empower architects to transcend traditional limitations.
            </p>
            <div className="flex gap-4">
              <Link href="/pricing" className="bg-primary text-white px-8 py-4 rounded-xl font-bold hover:shadow-lg hover:shadow-primary/20 transition-all inline-block text-center">
                View Plans
              </Link>
              <a href="#our-story" className="border border-slate-300 dark:border-slate-700 px-8 py-4 rounded-xl font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors inline-block text-center">
                Our Story
              </a>
            </div>
          </div>
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-orange-600 rounded-xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-2xl">
              <img alt="Futuristic architectural visualization" className="w-full h-full object-cover" src="/rome.png" />
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section id="our-story" className="py-20 bg-slate-100 dark:bg-slate-900/50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-8">The Future of Design</h2>
          <div className="space-y-6 text-lg text-slate-600 dark:text-slate-400 leading-relaxed text-justify md:text-center">
            <p>
              We envision a world where the speed of silicon meets the depth of human intuition. The challenges of the 21st century require a new paradigm of design—one that is faster, smarter, and more responsive to the needs of its inhabitants and the environment.
            </p>
            <p>
              Our platform empowers architects to iterate at lightning speed, reducing months of structural planning into minutes of high-precision AI generation. By leveraging large-scale spatial models, we are not just automating drafting; we are augmenting the very essence of architectural thought.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center mb-16">
          <h2 className="text-3xl font-bold">Our Core Values</h2>
          <div className="h-1 w-20 bg-primary mt-4 rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-primary/50 transition-colors shadow-sm">
            <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-3xl">precision_manufacturing</span>
            </div>
            <h3 className="text-xl font-bold mb-3">Precision</h3>
            <p className="text-slate-600 dark:text-slate-400">Our neural models are trained on rigorous engineering standards, ensuring every AI-generated concept is structurally sound and ready for fabrication.</p>
          </div>
          <div className="p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-primary/50 transition-colors shadow-sm">
            <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-3xl">lightbulb</span>
            </div>
            <h3 className="text-xl font-bold mb-3">Innovation</h3>
            <p className="text-slate-600 dark:text-slate-400">We don&apos;t just use AI; we redefine it. Our proprietary research explores the intersection of generative geometry and urban dynamics.</p>
          </div>
          <div className="p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-primary/50 transition-colors shadow-sm">
            <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-3xl">eco</span>
            </div>
            <h3 className="text-xl font-bold mb-3">Sustainability</h3>
            <p className="text-slate-600 dark:text-slate-400">AI allows us to optimize for carbon footprint and energy efficiency at the earliest stages of design, creating a greener future by default.</p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-2">Founding Team</h2>
            <p className="text-slate-600 dark:text-slate-400">A collective of architects, AI researchers, and engineers from MIT, ETH Zurich, and Silicon Valley.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group">
              <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-slate-200 dark:bg-slate-800 mb-4 border border-slate-200 dark:border-slate-700">
                <img alt="Founder Headshot" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCf4SMF934zi8wpmU0bM5hhxD_Xqe3wS4w-jW8la8qo-4fkf5BdGcm2D-VOC7TVmZI8K73Tiuy9nrDTa9Dpl7azRpEDDGKPYKAqCc4N4vMsknaUJF7gLuCjSW7apVghecZ1wZ8ehHhuMdm0a6tFFtm5LL6TDCvr20LNMjOM8fwJjY9pILabHqO0EvjNOg41KCnCEIfylOCd-ACC6nDojbsiSn-Xhz9QGto36dlcUvyTl_IyGNAWgpuTAkP__q23eNhz0fi5tNZouwVD" />
              </div>
              <h3 className="font-bold text-lg">Dr. Elena Kostic</h3>
              <p className="text-sm text-primary font-semibold mb-2">CEO &amp; Research Lead</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">PhD in Computational Design, MIT Media Lab</p>
            </div>
            <div className="group">
              <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-slate-200 dark:bg-slate-800 mb-4 border border-slate-200 dark:border-slate-700">
                <img alt="Founder Headshot" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLvm2iNmvNex27ABz9wShF4Sn9iSx3iI1Spon44dZZGgi6yG7GpC9idNc5MFhSPvGw2cfQM7hAl1YNCgtYbDvxVdmALRTSOdqCocpsHA_MyGUbXEPv1NwUxX5CqmQVRIEn1qX-8O2XE1egQ8FmKdcdwFBJAADoq21swb6pKZL1kFrfrlS9qAej-zUQyx3oBKpSs-WygDE-dR0KfRROxkNf0Aoxq2sm1SbTDfUfBP-mrlyQf1Q0IIWMjiVfB3b_QDGWW122ll6dDhnm" />
              </div>
              <h3 className="font-bold text-lg">Marcus Chen</h3>
              <p className="text-sm text-primary font-semibold mb-2">CTO</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Former Senior Engineer, DeepMind</p>
            </div>
            <div className="group">
              <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-slate-200 dark:bg-slate-800 mb-4 border border-slate-200 dark:border-slate-700">
                <img alt="Founder Headshot" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOdVOG7iXvYUgmoHt62kqfGVYA6sAW2hyNRVhtmV_MlaL9xRnsPrPb18rXcGWKPn-4-Ru1SFPQDXplztNS4v-DfARV5WPMPH0c_fqK3UfJSxPTTeimzRpfxx8gp_Y2Jm5iuLyIb1IOXaBImMPalFIsbuz5dBjvhRfIQ8EDmaw6Aru2UAT7EWn3-GncHF7rsiz3suwcVSmTuw1wellK7l6TCAxwqujOtD1y1A1gCfuQhAiEYWNNWeyYN1dtVE7sHca_Yi1DMQYYZIc2" />
              </div>
              <h3 className="font-bold text-lg">Sarah Jenkins</h3>
              <p className="text-sm text-primary font-semibold mb-2">Head of Architecture</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">RIBA Gold Medalist, Principal at SJ/A</p>
            </div>
            <div className="group">
              <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-slate-200 dark:bg-slate-800 mb-4 border border-slate-200 dark:border-slate-700">
                <img alt="Founder Headshot" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAz1A7Glq8dL2FYrXClg-BBwfv0D5sj-L9EkO-bR_k_JFWnl4F-XhHhij_vkjXLc_QnvrNmR2Arx1aVwgOS7Vs2vNIhAF5-gvwjGBWeiMYGHCiWgu8M77fSS1TyfaQNi7bnK3uhRTYhXx8Sv9G4_hUQYDtfr3D9B0pcAbRedAlALjZKQ4K1ZGg3kbA4HV5UxbAxZ_C823i7jdqgdYM70KLtJS1Pys2JK0tUyqMmc_5jNgxGtN4M7vVT-Q-WIFJyQIlRZQV0zI8ipd8z" />
              </div>
              <h3 className="font-bold text-lg">Julian Voss</h3>
              <p className="text-sm text-primary font-semibold mb-2">COO</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Strategy Lead, Global Infrastructure Partners</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto rounded-3xl bg-slate-900 dark:bg-slate-800 p-10 md:p-16 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-primary/20 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-black mb-6">Join the Future of Building</h2>
            <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">We&apos;re looking for visionary partners and architects to help us define the next decade of structural design.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/pricing" className="bg-primary text-white px-10 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-transform inline-block text-center">
                View Pricing
              </Link>
              <Link href="/" className="border border-slate-700 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-slate-800 transition-all inline-block text-center">
                Explore Platform
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
