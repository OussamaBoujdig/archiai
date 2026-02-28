import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-background-dark py-16 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-12">
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="text-primary">
                <span className="material-symbols-outlined text-3xl">architecture</span>
              </div>
              <span className="text-xl font-bold text-slate-900 dark:text-white font-display">
                ArchAI
              </span>
            </Link>
            <p className="text-slate-500 dark:text-slate-400 mb-6 max-w-xs">
              The world&apos;s first AI-native platform designed specifically for architectural excellence.
            </p>
            <div className="flex gap-4">
              <a className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary transition-colors" href="#">
                <span className="material-symbols-outlined text-xl">share</span>
              </a>
              <a className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary transition-colors" href="#">
                <span className="material-symbols-outlined text-xl">public</span>
              </a>
            </div>
          </div>
          <div>
            <h5 className="font-bold text-slate-900 dark:text-white mb-6">Product</h5>
            <ul className="space-y-4 text-sm text-slate-500 dark:text-slate-400">
              <li><Link className="hover:text-primary" href="/">Features</Link></li>
              <li><Link className="hover:text-primary" href="/pricing">Pricing</Link></li>
              <li><a className="hover:text-primary" href="#">Integrations</a></li>
              <li><a className="hover:text-primary" href="#">Enterprise</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-slate-900 dark:text-white mb-6">Resources</h5>
            <ul className="space-y-4 text-sm text-slate-500 dark:text-slate-400">
              <li><a className="hover:text-primary" href="#">Documentation</a></li>
              <li><a className="hover:text-primary" href="#">API Reference</a></li>
              <li><a className="hover:text-primary" href="#">Blog</a></li>
              <li><a className="hover:text-primary" href="#">Case Studies</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-slate-900 dark:text-white mb-6">Company</h5>
            <ul className="space-y-4 text-sm text-slate-500 dark:text-slate-400">
              <li><Link className="hover:text-primary" href="/about">About Us</Link></li>
              <li><a className="hover:text-primary" href="#">Careers</a></li>
              <li><a className="hover:text-primary" href="#">Security</a></li>
              <li><a className="hover:text-primary" href="#">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row justify-between gap-4 text-xs text-slate-400 font-medium">
          <p>&copy; 2024 ArchAI Systems Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <a className="hover:text-primary" href="#">Privacy Policy</a>
            <a className="hover:text-primary" href="#">Terms of Service</a>
            <a className="hover:text-primary" href="#">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
