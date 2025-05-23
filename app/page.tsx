import Link from "next/link"
import { ShieldAlert, ShieldCheck, Lock } from "lucide-react"
import { FirewallProcessHierarchy } from "@/components/firewall-process-hierarchy"
import { ThreatScenariosHierarchy } from "@/components/threat-scenarios-hierarchy"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      {/* Header with Logo */}
      <header className="container mx-auto py-6 px-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative h-10 w-10 bg-red-600 rounded-full flex items-center justify-center text-white font-bold text-xl transition-transform group-hover:scale-110">
              SK
            </div>
            <span className="text-xl font-bold text-slate-800 group-hover:text-red-600 transition-colors">
              Satender Kumar
            </span>
          </Link>
          <nav className="hidden md:flex gap-6">
            <Link href="#about" className="text-slate-700 hover:text-red-600 transition-colors">
              About
            </Link>
            <Link href="#firewall" className="text-slate-700 hover:text-red-600 transition-colors">
              Firewall
            </Link>
            <Link href="#contact" className="text-slate-700 hover:text-red-600 transition-colors">
              Contact
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">Firewall Explained Simply</h1>
          <p className="text-xl text-slate-700 mb-8">
            Understanding cybersecurity doesn't have to be complicated. Learn how firewalls protect your digital home
            with interactive, step-by-step demonstrations.
          </p>
          <div className="flex justify-center">
            <Link
              href="#firewall"
              className="bg-red-600 hover:bg-red-700 text-white font-medium px-6 py-3 rounded-full transition-colors"
            >
              Start Learning
            </Link>
          </div>
        </div>
      </section>

      {/* What is a Firewall */}
      <section id="firewall" className="container mx-auto py-16 px-4 bg-white rounded-3xl shadow-sm mb-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-12 text-center">
            <span className="text-red-600">🔥</span> What is a Firewall?
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <p className="text-lg text-slate-700 mb-6">
                A firewall is a security device or software that acts like a gatekeeper between your internal network
                (like your computer or company systems) and the outside world (the internet). It decides what traffic is
                allowed and what is blocked based on security rules.
              </p>
              <div className="flex items-center gap-3 mb-4">
                <ShieldCheck className="text-green-500 h-6 w-6" />
                <span className="text-slate-700">Protects your digital assets</span>
              </div>
              <div className="flex items-center gap-3 mb-4">
                <ShieldAlert className="text-red-500 h-6 w-6" />
                <span className="text-slate-700">Blocks malicious traffic</span>
              </div>
              <div className="flex items-center gap-3">
                <Lock className="text-blue-500 h-6 w-6" />
                <span className="text-slate-700">Enforces security policies</span>
              </div>
            </div>
            <div className="bg-slate-100 p-6 rounded-xl">
              <h3 className="text-xl font-semibold text-slate-800 mb-4">🧱 Visual Metaphor</h3>
              <p className="text-slate-700 mb-4">
                Imagine your computer is a house, and the internet is a wild world full of good visitors (emails,
                websites, messages) and bad ones (hackers, viruses, etc.).
              </p>
              <ul className="space-y-3 text-slate-700">
                <li className="flex items-start gap-2">
                  <div className="mt-1 text-red-600 flex-shrink-0">•</div>
                  <span>The firewall is like a brick wall with security guards at the gates.</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="mt-1 text-red-600 flex-shrink-0">•</div>
                  <span>Good visitors with ID badges (trusted data) are let through.</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="mt-1 text-red-600 flex-shrink-0">•</div>
                  <span>Suspicious or harmful visitors (malware, attackers) are stopped at the wall.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Step-by-Step Firewall */}
      <section className="container mx-auto py-16 px-4 mb-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-12 text-center">
            <span className="text-red-600">⚙️</span> How Firewalls Work: Step-by-Step
          </h2>
          <p className="text-lg text-slate-600 text-center mb-8 max-w-3xl mx-auto">
            Click through each step to see exactly how a firewall processes different types of network traffic. Perfect
            for screenshots and presentations!
          </p>
          <FirewallProcessHierarchy />
        </div>
      </section>

      {/* Threat Scenarios */}
      <section className="container mx-auto py-16 px-4 mb-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-12 text-center">
            <span className="text-red-600">🚨</span> Real-World Threat Scenarios
          </h2>
          <p className="text-lg text-slate-600 text-center mb-8 max-w-3xl mx-auto">
            Explore different cyber attack scenarios and see how firewalls detect and block them. Each scenario shows
            the complete attack lifecycle and firewall response.
          </p>
          <ThreatScenariosHierarchy />
        </div>
      </section>

      {/* Firewall Features Hierarchy */}
      <section className="container mx-auto py-16 px-4 bg-white rounded-3xl shadow-sm mb-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-12 text-center">
            <span className="text-red-600">🧠</span> Firewall Protection Levels
          </h2>

          <div className="space-y-8">
            {/* Level 1: Basic Protection */}
            <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-r-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-3 flex items-center gap-2">
                <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  1
                </div>
                Basic Protection: Packet Filtering
              </h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-lg border border-green-200">
                  <h4 className="font-medium text-green-700 mb-2">✓ IP Address Filtering</h4>
                  <p className="text-sm text-green-600">Blocks traffic from known malicious IP addresses</p>
                </div>
                <div className="bg-white p-4 rounded-lg border border-green-200">
                  <h4 className="font-medium text-green-700 mb-2">✓ Port Control</h4>
                  <p className="text-sm text-green-600">Allows only specific ports (80, 443, etc.)</p>
                </div>
                <div className="bg-white p-4 rounded-lg border border-green-200">
                  <h4 className="font-medium text-green-700 mb-2">✓ Protocol Filtering</h4>
                  <p className="text-sm text-green-600">Controls TCP, UDP, ICMP traffic</p>
                </div>
              </div>
            </div>

            {/* Level 2: Advanced Protection */}
            <div className="bg-blue-50 border-l-4 border-blue-400 p-6 rounded-r-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-3 flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  2
                </div>
                Advanced Protection: Stateful Inspection
              </h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-lg border border-blue-200">
                  <h4 className="font-medium text-blue-700 mb-2">✓ Connection Tracking</h4>
                  <p className="text-sm text-blue-600">Monitors connection states and sessions</p>
                </div>
                <div className="bg-white p-4 rounded-lg border border-blue-200">
                  <h4 className="font-medium text-blue-700 mb-2">✓ Context Awareness</h4>
                  <p className="text-sm text-blue-600">Understands traffic relationships</p>
                </div>
                <div className="bg-white p-4 rounded-lg border border-blue-200">
                  <h4 className="font-medium text-blue-700 mb-2">✓ Return Traffic Validation</h4>
                  <p className="text-sm text-blue-600">Ensures responses match requests</p>
                </div>
              </div>
            </div>

            {/* Level 3: Enterprise Protection */}
            <div className="bg-purple-50 border-l-4 border-purple-400 p-6 rounded-r-lg">
              <h3 className="text-xl font-semibold text-purple-800 mb-3 flex items-center gap-2">
                <div className="w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  3
                </div>
                Enterprise Protection: Application Layer
              </h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-lg border border-purple-200">
                  <h4 className="font-medium text-purple-700 mb-2">✓ Deep Packet Inspection</h4>
                  <p className="text-sm text-purple-600">Analyzes packet contents and payloads</p>
                </div>
                <div className="bg-white p-4 rounded-lg border border-purple-200">
                  <h4 className="font-medium text-purple-700 mb-2">✓ Application Control</h4>
                  <p className="text-sm text-purple-600">Blocks specific applications and protocols</p>
                </div>
                <div className="bg-white p-4 rounded-lg border border-purple-200">
                  <h4 className="font-medium text-purple-700 mb-2">✓ Content Filtering</h4>
                  <p className="text-sm text-purple-600">Blocks malicious content and data patterns</p>
                </div>
              </div>
            </div>

            {/* Level 4: Next-Gen Protection */}
            <div className="bg-red-50 border-l-4 border-red-400 p-6 rounded-r-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-3 flex items-center gap-2">
                <div className="w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  4
                </div>
                Next-Gen Protection: AI-Powered Security
              </h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-lg border border-red-200">
                  <h4 className="font-medium text-red-700 mb-2">✓ Threat Intelligence</h4>
                  <p className="text-sm text-red-600">Real-time threat feeds and reputation data</p>
                </div>
                <div className="bg-white p-4 rounded-lg border border-red-200">
                  <h4 className="font-medium text-red-700 mb-2">✓ Behavioral Analysis</h4>
                  <p className="text-sm text-red-600">Detects anomalies and zero-day attacks</p>
                </div>
                <div className="bg-white p-4 rounded-lg border border-red-200">
                  <h4 className="font-medium text-red-700 mb-2">✓ Machine Learning</h4>
                  <p className="text-sm text-red-600">Adapts to new threats automatically</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Statistics */}
      <section className="container mx-auto py-16 px-4 mb-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-12 text-center">
            <span className="text-red-600">📊</span> Firewall Protection Statistics
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 text-center">
              <div className="text-3xl font-bold text-red-600 mb-2">99.9%</div>
              <div className="text-sm text-slate-600">Malware Blocked</div>
              <div className="text-xs text-slate-500 mt-1">Advanced threat detection</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">50M+</div>
              <div className="text-sm text-slate-600">Attacks Stopped Daily</div>
              <div className="text-xs text-slate-500 mt-1">Global threat landscape</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">24/7</div>
              <div className="text-sm text-slate-600">Continuous Monitoring</div>
              <div className="text-xs text-slate-500 mt-1">Always-on protection</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">&lt;1ms</div>
              <div className="text-sm text-slate-600">Response Time</div>
              <div className="text-xs text-slate-500 mt-1">Real-time threat blocking</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-slate-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <Link href="/" className="flex items-center gap-2">
                <div className="relative h-10 w-10 bg-red-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                  SK
                </div>
                <span className="text-xl font-bold">Satender Kumar</span>
              </Link>
              <p className="mt-2 text-slate-400">Cybersecurity Expert & Educator</p>
              <p className="text-slate-400">Making complex security concepts simple</p>
            </div>
            <div className="text-center md:text-right">
              <p className="text-slate-400">www.satenderkumar.com</p>
              <p className="text-slate-400">contact@satenderkumar.com</p>
              <div className="mt-2 text-sm text-slate-500">
                Interactive demonstrations • Step-by-step learning • Screenshot-friendly
              </div>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-slate-800 text-center text-slate-400">
            <p>© {new Date().getFullYear()} Satender Kumar. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
