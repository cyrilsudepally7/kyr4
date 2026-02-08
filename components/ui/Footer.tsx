'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, Instagram, Linkedin } from 'lucide-react'

const footerLinks = {
  services: [
    { name: 'AI Automations', href: '/services/ai-automations' },
    { name: 'Website Development', href: '/services/website-development' },
    { name: 'Email Campaigns', href: '/services/email-campaigns' },
  ],
  company: [
    { name: 'About', href: '/about' },
    { name: 'Work', href: '/portfolio' },
    { name: 'Contact', href: '/contact' },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Image
                src="/logo.png"
                alt="KYR"
                width={32}
                height={32}
                className="w-8 h-8"
              />
              <span className="font-bold text-white">KYR Scaling</span>
            </Link>
            <p className="text-white/40 text-sm max-w-xs mb-6">
              Building AI-powered growth systems that automate, convert, and scale your business.
            </p>
            <a
              href="mailto:contact@kyrscaling.com"
              className="text-sm text-white/60 hover:text-white transition-colors block mb-4"
            >
              contact@kyrscaling.com
            </a>
            {/* Social Links */}
            <div className="flex flex-col gap-3">
              <a
                href="https://www.instagram.com/kyrscaling/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4 text-white/60" />
              </a>
              <a
                href="https://www.linkedin.com/company/kyrscaling/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4 text-white/60" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/40 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/40 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/30">
            © {new Date().getFullYear()} KYR Scaling. AI Growth for modern businesses.
          </p>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-1 text-sm text-white/40 hover:text-white transition-colors"
          >
            Start building AI Growth
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </footer>
  )
}
