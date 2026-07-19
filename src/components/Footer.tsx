"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();

  const getLinkHref = (href: string) => {
    if (pathname === "/") {
      return href;
    }
    return `/${href}`;
  };

  return (
    <footer className="bg-brand-bg-dark text-brand-bg-light border-t border-brand-bg-light/10 relative overflow-hidden">
      {/* Background ambient technical grid line */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-brand-bg-light/10 to-transparent" />
      
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 pt-20 pb-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-start mb-20">
          
          {/* Brand & Studio Statement (Spans 5 columns) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-3">
              <svg
                width="150"
                height="75"
                viewBox="0 0 180 80"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="copperGradFooter" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#8C6239" />
                    <stop offset="30%" stopColor="#C89D7C" />
                    <stop offset="70%" stopColor="#EAD2AC" />
                    <stop offset="100%" stopColor="#C88E52" />
                  </linearGradient>
                </defs>
                <path
                  d="M 50,55 A 15,15 0 1,1 35,40 L 50,10 L 65,10"
                  stroke="url(#copperGradFooter)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M 54,55 A 19,19 0 1,1 35,36 L 50,6 L 61,6"
                  stroke="url(#copperGradFooter)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="72" cy="8" r="3" stroke="url(#copperGradFooter)" strokeWidth="2.2" fill="none" />
                <text
                  x="80"
                  y="58"
                  fill="currentColor"
                  fontFamily="var(--font-sans), system-ui, sans-serif"
                  fontSize="28"
                  fontWeight="300"
                  letterSpacing="0.05em"
                >
                  space
                </text>
                <text
                  x="20"
                  y="76"
                  fill="currentColor"
                  opacity="0.8"
                  fontFamily="var(--font-sans), system-ui, sans-serif"
                  fontSize="8"
                  fontWeight="400"
                  letterSpacing="0.25em"
                >
                  PRECISION IN EVERY DEGREE
                </text>
              </svg>
            </Link>
            <p className="text-brand-grey text-sm max-w-sm leading-relaxed font-light">
              Crafting premium spaces with absolute alignment. We specialize in luxury residential interiors, custom modular kitchens, bespoke woodworking, corporate workspaces, and turnkey execution with precision in every degree.
            </p>
            
            {/* Monospace coordinates metadata */}
            <div className="font-mono text-[10px] text-brand-accent tracking-widest mt-4 uppercase">
              CHANDKHEDA STUDIO // 23.1186° N, 72.5843° E
            </div>
          </div>
          
          {/* Quick Links Column (Spans 3 columns) */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <h3 className="text-[10px] uppercase tracking-[0.2em] font-semibold text-brand-accent">Studio</h3>
            <ul className="flex flex-col gap-3">
              {[
                { name: "Home", href: "#home" },
                { name: "About Studio", href: "#about" },
                { name: "Our Services", href: "#services" },
                { name: "Selected Portfolio", href: "#portfolio" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={getLinkHref(link.href)}
                    className="text-brand-grey hover:text-brand-bg-light text-sm transition-colors duration-300 font-light flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-brand-accent scale-0 group-hover:scale-100 transition-transform duration-300 rounded-full" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact Details Column (Spans 4 columns) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <h3 className="text-[10px] uppercase tracking-[0.2em] font-semibold text-brand-accent">Inquiries</h3>
            <div className="flex flex-col gap-4">
              <div>
                <span className="text-[9px] uppercase tracking-wider text-brand-grey block mb-1">Studio Location</span>
                <span className="text-sm text-brand-bg-light/90 leading-relaxed font-light block">
                  O-402, Devanandan Parishar-2, Near Adalaj Circle,<br />Zundal Adalaj Highway, Chandkheda, Ahmedabad - 382424
                </span>
              </div>
              <div className="flex flex-col sm:flex-row gap-6 mt-2">
                <div>
                  <span className="text-[9px] uppercase tracking-wider text-brand-grey block mb-1">Email Inquiries</span>
                  <a href="mailto:inquiry@63degreespace.com" className="text-sm text-brand-bg-light hover:text-brand-accent transition-colors font-light">
                    inquiry@63degreespace.com
                  </a>
                </div>
                <div>
                  <span className="text-[9px] uppercase tracking-wider text-brand-grey block mb-1">Call Us Direct</span>
                  <div className="flex flex-col gap-1">
                    <a href="tel:+919845254610" className="text-sm text-brand-bg-light hover:text-brand-accent transition-colors font-light block">
                      +91 98452 54610
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
        </div>
        
        {/* Large Aesthetic outline logo text in background */}
        <div className="border-t border-brand-bg-light/10 pt-12 mt-8 flex flex-col items-center select-none pointer-events-none">
          <div className="text-serif text-[8.5vw] font-light leading-none tracking-[0.3em] text-brand-bg-light/[0.03] uppercase">
            63° SPACE
          </div>
        </div>
        
        {/* Divider & Copyright */}
        <div className="border-t border-brand-bg-light/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-brand-grey tracking-wider uppercase font-mono">
          <p>© {new Date().getFullYear()} 63degree The Space. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-brand-bg-light transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-brand-bg-light transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
