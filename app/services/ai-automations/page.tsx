'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  Sparkles, 
  ArrowRight, 
  Calendar, 
  Bell, 
  ClipboardCheck, 
  HeartPulse,
  Star,
  Check,
  ChevronDown,
  Zap,
  TrendingUp,
  Clock,
  Users
} from 'lucide-react'
import { useState } from 'react'

const systemSteps = [
  {
    number: '1',
    title: 'Automated Booking & Qualification',
    trigger: 'The moment a patient books on your website:',
    features: [
      'Instant SMS + email confirmation',
      'Smart health history + smile goals intake',
      'Patient data automatically sent to your PMS',
      'New contact created with zero manual work',
    ],
    result: 'Better-prepared consults and higher case acceptance.',
    icon: Calendar,
    color: 'blue',
  },
  {
    number: '2',
    title: 'Pre-Visit Intelligence & Reminders',
    trigger: '24 hours before the appointment:',
    features: [
      'Dentist receives patient prep brief (health history, smile goals, treatment interest)',
      'Patient receives reminder SMS',
      'Pre-visit instructions delivered',
      'Expectation-setting content sent',
    ],
    result: 'No wasted chair time. Every consult feels intentional and high-end.',
    icon: Bell,
    color: 'purple',
  },
  {
    number: '3',
    title: 'Seamless In-Office Check-In',
    trigger: 'When the patient arrives:',
    features: [
      'Tablet-based check-in',
      'Health history confirmation or updates',
      'All data syncs back to PMS automatically',
    ],
    result: 'Faster check-ins, fewer front-desk interruptions, cleaner records.',
    icon: ClipboardCheck,
    color: 'green',
  },
  {
    number: '4',
    title: 'Post-Visit AI Care & Retention Engine',
    trigger: 'After the appointment:',
    features: [
      'Dentist updates visit outcome in PMS',
      'AI analyzes health history, procedure details, risk factors',
      'Patient receives personalized care guide via email',
      'Patient enrolled into custom follow-up & maintenance schedule',
    ],
    result: 'Higher patient trust, fewer complications, increased lifetime value.',
    icon: HeartPulse,
    color: 'pink',
  },
  {
    number: '5',
    title: 'Smart Feedback & Review Automation',
    trigger: 'Every patient receives a feedback request:',
    features: [
      'Negative feedback → Auto-creates task for staff intervention',
      'Positive feedback → Thank-you message + future discount',
      'Direct Google review link for happy patients',
    ],
    result: 'More 5-star reviews without reputation risk.',
    icon: Star,
    color: 'yellow',
  },
]

const outcomes = [
  'Higher consult close rates',
  'Fewer no-shows',
  'Better patient experience',
  'More 5-star reviews',
  'Increased revenue per patient',
]

const whyCosmetic = [
  'High-margin procedures justify premium systems',
  'Patient experience directly impacts conversion and referrals',
  'One additional veneer or smile makeover pays for months of automation',
  'Clinics already invest in technology—this improves ROI on everything else',
]

const whatYouGet = [
  'End-to-end patient journey automation',
  'PMS-integrated workflows (no double entry)',
  'AI-generated personalization at scale',
  'Review growth without manual follow-up',
  'Fully customized to your clinic\'s brand and procedures',
]

const faqs = [
  {
    question: 'What patient management systems do you integrate with?',
    answer: 'We integrate with most major dental PMS systems including Dentrix, Eaglesoft, Open Dental, Curve Dental, and others. If it has an API, we can connect it.',
  },
  {
    question: 'How long does it take to set up?',
    answer: 'Most dental automation systems are live within 2-3 weeks. Complex integrations with multiple locations may take 4-6 weeks.',
  },
  {
    question: 'Will this replace my front desk staff?',
    answer: 'No. This system doesn\'t replace staff—it multiplies their impact. Your team can focus on high-value patient interactions while automation handles the repetitive tasks.',
  },
  {
    question: 'What if a patient has a negative experience?',
    answer: 'The system intelligently routes negative feedback to your team for personal intervention before it becomes a public review. This protects your reputation while giving you a chance to make things right.',
  },
]

export default function AIAutomationsPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[800px] bg-gradient-radial from-blue-500/10 via-purple-500/5 to-transparent blur-[120px]" />
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-blue-500/10 border border-blue-500/20 mb-8"
          >
            <Sparkles className="w-10 h-10 text-blue-400" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            AI Automations
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-xl text-white/50 max-w-2xl mx-auto mb-10"
          >
            Intelligent workflows that handle booking, patient prep, follow-ups, and reviews—so your team can focus on delivering exceptional care.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <a
              href="https://calendly.com/cyrilsudepally7/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-medium rounded-full hover:bg-white/90 transition-all duration-300"
            >
              Book a Demo
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* What the AI Growth System Does */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              AI Growth For Cosmetic Dental Clinics
            </h2>
            <p className="text-white/50 max-w-2xl mx-auto">
              A complete patient journey automation built specifically for cosmetic dental clinics.
            </p>
          </motion.div>

          <div className="space-y-8">
            {systemSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative rounded-2xl p-8 bg-gradient-to-br 
                  ${step.color === 'blue' ? 'from-blue-500/10 to-transparent border-blue-500/20' : ''}
                  ${step.color === 'purple' ? 'from-purple-500/10 to-transparent border-purple-500/20' : ''}
                  ${step.color === 'green' ? 'from-green-500/10 to-transparent border-green-500/20' : ''}
                  ${step.color === 'pink' ? 'from-pink-500/10 to-transparent border-pink-500/20' : ''}
                  ${step.color === 'yellow' ? 'from-yellow-500/10 to-transparent border-yellow-500/20' : ''}
                  border`}
              >
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Number & Icon */}
                  <div className="flex-shrink-0">
                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center
                      ${step.color === 'blue' ? 'bg-blue-500/20' : ''}
                      ${step.color === 'purple' ? 'bg-purple-500/20' : ''}
                      ${step.color === 'green' ? 'bg-green-500/20' : ''}
                      ${step.color === 'pink' ? 'bg-pink-500/20' : ''}
                      ${step.color === 'yellow' ? 'bg-yellow-500/20' : ''}
                    `}>
                      <step.icon className={`w-7 h-7
                        ${step.color === 'blue' ? 'text-blue-400' : ''}
                        ${step.color === 'purple' ? 'text-purple-400' : ''}
                        ${step.color === 'green' ? 'text-green-400' : ''}
                        ${step.color === 'pink' ? 'text-pink-400' : ''}
                        ${step.color === 'yellow' ? 'text-yellow-400' : ''}
                      `} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-sm text-white/40 font-mono">Step {step.number}</span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
                      {step.title}
                    </h3>
                    <p className="text-white/50 mb-4 text-sm">{step.trigger}</p>
                    
                    <ul className="space-y-2 mb-4">
                      {step.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                          <span className="text-white/70 text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                      <Zap className="w-3 h-3 text-yellow-400" />
                      <span className="text-sm text-white/60">Result: {step.result}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Cosmetic Dentistry */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Why This Works Especially Well for Cosmetic Dentistry
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {whyCosmetic.map((reason, index) => (
              <motion.div
                key={reason}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="flex items-start gap-4 p-5 rounded-xl bg-white/[0.02] border border-white/5"
              >
                <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-4 h-4 text-blue-400" />
                </div>
                <span className="text-white/70">{reason}</span>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-center text-white/50 mt-8 italic"
          >
            This system doesn&apos;t replace staff. It multiplies their impact.
          </motion.p>
        </div>
      </section>

      {/* What You Get */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">What You Get</h2>
          </motion.div>

          <div className="space-y-4">
            {whatYouGet.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/5"
              >
                <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-green-400" />
                </div>
                <span className="text-white/70">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Outcome */}
      <section className="py-20 border-t border-white/5 bg-gradient-to-b from-transparent via-green-500/5 to-transparent">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">The Outcome</h2>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4">
            {outcomes.map((outcome, index) => (
              <motion.div
                key={outcome}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20"
              >
                <Check className="w-4 h-4 text-green-400" />
                <span className="text-white/80 text-sm font-medium">{outcome}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Common Questions</h2>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="border border-white/5 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full p-5 flex items-center justify-between text-left hover:bg-white/[0.02] transition-colors"
                >
                  <span className="font-medium text-white">{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-white/50 transition-transform ${openFaq === index ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === index && (
                  <div className="px-5 pb-5">
                    <p className="text-white/50">{faq.answer}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Built for Clinics That Want to Scale Without Chaos
            </h2>
            <p className="text-white/50 mb-8">
              If you&apos;re a cosmetic dental clinic looking to grow without hiring more staff or adding operational complexity, this system was built for you.
            </p>
            <a
              href="https://calendly.com/cyrilsudepally7/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-medium rounded-full hover:bg-white/90 transition-all duration-300"
            >
              Book a Demo
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
