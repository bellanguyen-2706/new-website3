import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  Building2,
  Globe,
  Heart,
  Lightbulb,
  Linkedin,
  Mail,
  MapPin,
  Shield,
  Target,
  Twitter,
  Users,
  Zap,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"

const values = [
  {
    icon: Target,
    title: "Mission-Driven",
    description: "Every feature we build is designed to help fund managers succeed in their fundraising journey.",
  },
  {
    icon: Shield,
    title: "Trust & Security",
    description: "We handle sensitive financial data with the highest standards of security and compliance.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We leverage cutting-edge AI to solve complex problems in new and better ways.",
  },
  {
    icon: Heart,
    title: "Customer Obsession",
    description: "Our customers' success is our success. We listen, adapt, and deliver value.",
  },
]

const stats = [
  { value: "2021", label: "Founded" },
  { value: "50+", label: "Team members" },
  { value: "500+", label: "Funds supported" },
  { value: "$25B+", label: "Capital raised" },
]

const team = [
  {
    name: "Sarah Chen",
    role: "Co-founder & CEO",
    bio: "Former partner at Sequoia Capital with 15 years in venture capital.",
    image: "/team/sarah.jpg",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Michael Rodriguez",
    role: "Co-founder & CTO",
    bio: "Former engineering lead at Stripe. PhD in Machine Learning from MIT.",
    image: "/team/michael.jpg",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Emily Watson",
    role: "Chief Product Officer",
    bio: "Previously led product at Carta. Expert in fintech user experience.",
    image: "/team/emily.jpg",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "David Park",
    role: "VP of Engineering",
    bio: "Former senior engineer at Google AI. Specialist in NLP systems.",
    image: "/team/david.jpg",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Amanda Foster",
    role: "VP of Sales",
    bio: "10+ years in enterprise SaaS sales. Previously at Salesforce.",
    image: "/team/amanda.jpg",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "James Liu",
    role: "VP of Customer Success",
    bio: "Passionate about helping customers achieve their goals. Ex-McKinsey.",
    image: "/team/james.jpg",
    linkedin: "#",
    twitter: "#",
  },
]

const investors = [
  { name: "Sequoia Capital", logo: "/investors/sequoia.svg" },
  { name: "Andreessen Horowitz", logo: "/investors/a16z.svg" },
  { name: "Benchmark", logo: "/investors/benchmark.svg" },
  { name: "Ribbit Capital", logo: "/investors/ribbit.svg" },
]

const offices = [
  {
    city: "San Francisco",
    address: "100 California Street, Suite 500",
    type: "Headquarters",
  },
  {
    city: "New York",
    address: "One World Trade Center, Floor 85",
    type: "East Coast Office",
  },
  {
    city: "London",
    address: "30 St Mary Axe, Level 28",
    type: "European Office",
  },
]

const openPositions = [
  { title: "Senior Full Stack Engineer", location: "San Francisco", type: "Engineering" },
  { title: "Product Designer", location: "Remote", type: "Design" },
  { title: "Enterprise Account Executive", location: "New York", type: "Sales" },
  { title: "Customer Success Manager", location: "Remote", type: "Customer Success" },
  { title: "ML Engineer", location: "San Francisco", type: "Engineering" },
]

export default function CompanyPage() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation currentPage="about" />

      {/* Hero */}
      <section className="relative py-24 bg-[var(--cq-surface-secondary)]/30">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-4">
              <Building2 className="w-3 h-3 mr-1.5" />
              About CQ
            </Badge>
            <h1 className="font-serif text-5xl sm:text-6xl tracking-tight mb-6">
              Building the future of fundraising
            </h1>
            <p className="text-xl text-[var(--cq-text-secondary)] mb-8 leading-relaxed">
              We&apos;re on a mission to democratize access to capital markets and help fund managers
              of all sizes raise capital more efficiently.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-b border-[var(--cq-stroke-primary)]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="font-serif text-4xl sm:text-5xl tracking-tight mb-2">{stat.value}</div>
                <div className="text-sm text-[var(--cq-text-territory)] uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge variant="secondary" className="mb-4">
                <Target className="w-3 h-3 mr-1.5" />
                Our Mission
              </Badge>
              <h2 className="font-serif text-4xl tracking-tight mb-6">
                Leveling the playing field
              </h2>
              <div className="space-y-4 text-[var(--cq-text-secondary)] leading-relaxed">
                <p>
                  Fundraising has traditionally been a relationship-driven business. Large, established
                  funds with deep networks had a significant advantage over emerging managers.
                </p>
                <p>
                  We built CQ to change that. By leveraging AI and the most comprehensive investor
                  database in the industry, we give every fund manager the tools they need to find
                  and connect with the right investors.
                </p>
                <p>
                  Our platform has helped hundreds of funds—from first-time managers to established
                  firms—raise over $25 billion in capital. And we&apos;re just getting started.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-[var(--cq-button-primary)]/10 to-[var(--cq-background-brand)]/10 flex items-center justify-center">
                <div className="text-center p-8">
                  <Globe className="w-24 h-24 mx-auto mb-6 text-[var(--cq-button-primary)]" />
                  <p className="font-serif text-2xl text-[var(--cq-text-primary)]">
                    &quot;Every fund deserves a fair shot at raising capital.&quot;
                  </p>
                  <p className="text-sm text-[var(--cq-text-territory)] mt-4">— CQ Founding Principle</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-[var(--cq-surface-secondary)]/30">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              <Heart className="w-3 h-3 mr-1.5" />
              Our Values
            </Badge>
            <h2 className="font-serif text-4xl tracking-tight mb-4">What we stand for</h2>
            <p className="text-[var(--cq-text-secondary)] max-w-2xl mx-auto">
              These principles guide everything we do, from product decisions to how we treat our customers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, i) => (
              <div
                key={i}
                className="p-8 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background"
              >
                <div className="inline-flex p-3 rounded-xl bg-[var(--cq-surface-secondary)] mb-6">
                  <value.icon className="w-6 h-6 text-[var(--cq-button-primary)]" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                <p className="text-sm text-[var(--cq-text-secondary)] leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              <Users className="w-3 h-3 mr-1.5" />
              Leadership
            </Badge>
            <h2 className="font-serif text-4xl tracking-tight mb-4">Meet the team</h2>
            <p className="text-[var(--cq-text-secondary)] max-w-2xl mx-auto">
              Industry veterans from finance and technology working together to transform fundraising.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <div
                key={i}
                className="group p-6 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background hover:border-[var(--cq-button-primary)]/30 hover:shadow-lg transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-full bg-[var(--cq-surface-secondary)] flex items-center justify-center flex-shrink-0">
                    <span className="font-serif text-xl text-[var(--cq-text-territory)]">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">{member.name}</h3>
                    <p className="text-sm text-[var(--cq-button-primary)] mb-2">{member.role}</p>
                    <p className="text-sm text-[var(--cq-text-secondary)] leading-relaxed mb-4">
                      {member.bio}
                    </p>
                    <div className="flex items-center gap-3">
                      <Link
                        href={member.linkedin}
                        className="text-[var(--cq-text-territory)] hover:text-[var(--cq-text-primary)] transition-colors"
                      >
                        <Linkedin className="w-4 h-4" />
                      </Link>
                      <Link
                        href={member.twitter}
                        className="text-[var(--cq-text-territory)] hover:text-[var(--cq-text-primary)] transition-colors"
                      >
                        <Twitter className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investors */}
      <section className="py-24 bg-[var(--cq-surface-secondary)]/30">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">
              <Zap className="w-3 h-3 mr-1.5" />
              Backed by the best
            </Badge>
            <h2 className="font-serif text-4xl tracking-tight mb-4">Our investors</h2>
            <p className="text-[var(--cq-text-secondary)]">
              We&apos;re proud to be backed by world-class investors who believe in our mission.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {investors.map((investor, i) => (
              <div
                key={i}
                className="h-24 rounded-xl border border-[var(--cq-stroke-primary)] bg-background flex items-center justify-center"
              >
                <span className="font-semibold text-[var(--cq-text-territory)]">{investor.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offices */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              <MapPin className="w-3 h-3 mr-1.5" />
              Global Presence
            </Badge>
            <h2 className="font-serif text-4xl tracking-tight mb-4">Our offices</h2>
            <p className="text-[var(--cq-text-secondary)]">
              With teams across three continents, we&apos;re here to support you wherever you are.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {offices.map((office, i) => (
              <div
                key={i}
                className="p-8 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background"
              >
                <div className="inline-flex p-3 rounded-xl bg-[var(--cq-surface-secondary)] mb-6">
                  <MapPin className="w-6 h-6 text-[var(--cq-button-primary)]" />
                </div>
                <h3 className="text-xl font-semibold mb-1">{office.city}</h3>
                <p className="text-sm text-[var(--cq-button-primary)] mb-4">{office.type}</p>
                <p className="text-[var(--cq-text-secondary)]">{office.address}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Careers */}
      <section className="py-24 bg-[var(--cq-surface-secondary)]/30">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <Badge variant="secondary" className="mb-4">
                <Users className="w-3 h-3 mr-1.5" />
                Careers
              </Badge>
              <h2 className="font-serif text-4xl tracking-tight mb-6">Join our team</h2>
              <p className="text-[var(--cq-text-secondary)] mb-8 leading-relaxed">
                We&apos;re always looking for talented people who are passionate about transforming
                the fundraising industry. Join us and help build something meaningful.
              </p>
              <div className="space-y-4 text-[var(--cq-text-secondary)]">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[var(--cq-button-primary)]" />
                  Competitive compensation & equity
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[var(--cq-button-primary)]" />
                  Flexible remote work options
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[var(--cq-button-primary)]" />
                  Comprehensive health benefits
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[var(--cq-button-primary)]" />
                  Unlimited PTO
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold mb-4">Open positions</h3>
              {openPositions.map((position, i) => (
                <Link
                  key={i}
                  href="#"
                  className="group flex items-center justify-between p-4 rounded-xl border border-[var(--cq-stroke-primary)] bg-background hover:border-[var(--cq-button-primary)]/30 hover:shadow-lg transition-all"
                >
                  <div>
                    <h4 className="font-medium group-hover:text-[var(--cq-button-primary)] transition-colors">
                      {position.title}
                    </h4>
                    <div className="flex items-center gap-2 text-sm text-[var(--cq-text-territory)] mt-1">
                      <span>{position.location}</span>
                      <span>•</span>
                      <span>{position.type}</span>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-[var(--cq-text-territory)] group-hover:text-[var(--cq-button-primary)] group-hover:translate-x-1 transition-all" />
                </Link>
              ))}
              <Link
                href="#"
                className="inline-flex items-center gap-2 text-[var(--cq-button-primary)] hover:underline mt-4"
              >
                View all open positions
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-24 bg-[var(--cq-background-brand)] text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Badge className="mb-4 bg-white/10 text-white border-0">
            <Mail className="w-3 h-3 mr-1.5" />
            Get in touch
          </Badge>
          <h2 className="font-serif text-4xl sm:text-5xl tracking-tight mb-6">
            Let&apos;s talk
          </h2>
          <p className="text-xl text-white/70 mb-10">
            Have questions about CQ? Want to learn more about how we can help your fund? We&apos;d love to hear from you.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="h-14 px-10 text-lg bg-white text-[var(--cq-background-brand)] hover:bg-white/90">
              Contact sales
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="outline" size="lg" className="h-14 px-10 text-lg border-white/20 text-white hover:bg-white/10">
              Schedule a demo
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--cq-stroke-primary)] py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-2 md:col-span-1">
              <Image src="/cq-logo.svg" alt="CQ" width={56} height={56} className="mb-4" />
              <p className="text-sm text-[var(--cq-text-territory)] max-w-xs">
                AI-powered fundraising platform for alternative investments.
              </p>
            </div>
            {[
              { title: "Product", links: ["Investor Database", "Memo Generator", "Data Rooms", "Pricing"] },
              { title: "Company", links: ["About", "Blog", "Careers", "Contact"] },
              { title: "Resources", links: ["Documentation", "Security", "Privacy", "Terms"] },
            ].map((col, i) => (
              <div key={i}>
                <div className="font-semibold mb-4 text-sm uppercase tracking-wider text-[var(--cq-text-territory)]">
                  {col.title}
                </div>
                <ul className="space-y-3">
                  {col.links.map((link, j) => (
                    <li key={j}>
                      <Link href="#" className="text-sm text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)] transition-colors">
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-[var(--cq-stroke-secondary)]">
            <p className="text-sm text-[var(--cq-text-territory)]">
              © {new Date().getFullYear()} CQ. All rights reserved.
            </p>
            <div className="flex items-center gap-6 mt-4 md:mt-0">
              <Link href="#" className="text-sm text-[var(--cq-text-territory)] hover:text-[var(--cq-text-primary)] transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-sm text-[var(--cq-text-territory)] hover:text-[var(--cq-text-primary)] transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
