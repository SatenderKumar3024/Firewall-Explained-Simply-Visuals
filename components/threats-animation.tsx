"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Shield, AlertTriangle, Zap, Scan, Database } from "lucide-react"

const threats = [
  {
    id: "unauthorized",
    name: "Unauthorized Access",
    icon: <AlertTriangle className="h-6 w-6 text-red-600" />,
    description: "Attempts to gain access to systems or networks without permission.",
    emoji: "🔥",
  },
  {
    id: "malware",
    name: "Malware Infiltration",
    icon: <Zap className="h-6 w-6 text-red-600" />,
    description: "Viruses, trojans, and other malicious software trying to infect your network.",
    emoji: "🐛",
  },
  {
    id: "ddos",
    name: "Botnets and DDoS Attacks",
    icon: <Shield className="h-6 w-6 text-red-600" />,
    description: "Distributed denial-of-service attacks that aim to overwhelm and crash your systems.",
    emoji: "🧟",
  },
  {
    id: "portscan",
    name: "Port Scans",
    icon: <Scan className="h-6 w-6 text-red-600" />,
    description: "Reconnaissance attempts to find vulnerabilities by probing network ports.",
    emoji: "🐍",
  },
  {
    id: "exfiltration",
    name: "Data Exfiltration",
    icon: <Database className="h-6 w-6 text-red-600" />,
    description: "Unauthorized transfer of data from a device or network to an external location.",
    emoji: "🕵️",
  },
]

export function ThreatsAnimation() {
  const [selectedThreat, setSelectedThreat] = useState(threats[0])

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="p-4 border-b border-slate-100">
        <h3 className="text-lg font-semibold text-slate-800">Common Threats Firewalls Block</h3>
      </div>

      <div className="grid md:grid-cols-2 h-[400px]">
        {/* Threats list */}
        <div className="p-4 border-r border-slate-100">
          <div className="space-y-3">
            {threats.map((threat) => (
              <button
                key={threat.id}
                onClick={() => setSelectedThreat(threat)}
                className={`w-full text-left p-3 rounded-lg transition-all ${
                  selectedThreat.id === threat.id ? "bg-red-50 border border-red-200" : "hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{threat.emoji}</div>
                  <div>
                    <h4
                      className={`font-medium ${selectedThreat.id === threat.id ? "text-red-700" : "text-slate-700"}`}
                    >
                      {threat.name}
                    </h4>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Animation area */}
        <div className="p-4 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedThreat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              {selectedThreat.id === "unauthorized" && <UnauthorizedAccessAnimation />}
              {selectedThreat.id === "malware" && <MalwareAnimation />}
              {selectedThreat.id === "ddos" && <DDoSAnimation />}
              {selectedThreat.id === "portscan" && <PortScanAnimation />}
              {selectedThreat.id === "exfiltration" && <DataExfiltrationAnimation />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

function UnauthorizedAccessAnimation() {
  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 relative">
        {/* Protected network */}
        <div className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-green-100 rounded-lg p-3 w-32 h-32 flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl mb-1">🔒</div>
            <div className="text-xs font-medium text-green-700">PROTECTED NETWORK</div>
            <div className="mt-2 text-xs text-green-600">
              <div>Admin Panel</div>
              <div>User Data</div>
              <div>Financial Records</div>
            </div>
          </div>
        </div>

        {/* Firewall */}
        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-red-100 rounded-lg border-2 border-red-400 p-3 w-24 h-full flex items-center justify-center">
          <div className="text-center">
            <Shield className="h-6 w-6 text-red-600 mx-auto mb-1" />
            <div className="text-xs font-medium text-red-700">FIREWALL</div>
          </div>
        </div>

        {/* Hacker */}
        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-slate-100 rounded-lg p-3 w-24 h-24 flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl mb-1">👨‍💻</div>
            <div className="text-xs font-medium text-slate-700">ATTACKER</div>
          </div>
        </div>

        {/* Attack attempts */}
        <motion.div
          className="absolute left-[60px] top-[80px] bg-red-200 rounded-md border border-red-400 px-2 py-1 text-xs"
          animate={{
            x: [0, 60, 60],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 1,
          }}
        >
          Brute Force
        </motion.div>

        <motion.div
          className="absolute left-[60px] top-[120px] bg-red-200 rounded-md border border-red-400 px-2 py-1 text-xs"
          animate={{
            x: [0, 60, 60],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2,
            delay: 1,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 1,
          }}
        >
          Stolen Credentials
        </motion.div>

        <motion.div
          className="absolute left-[60px] top-[160px] bg-red-200 rounded-md border border-red-400 px-2 py-1 text-xs"
          animate={{
            x: [0, 60, 60],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2,
            delay: 2,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 1,
          }}
        >
          Exploit Attempt
        </motion.div>

        {/* Block indicators */}
        <motion.div
          className="absolute left-1/2 top-[80px] transform -translate-x-1/2 text-xs font-bold text-red-600"
          animate={{
            opacity: [0, 1, 0],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: 1,
            delay: 0.5,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 2,
          }}
        >
          BLOCKED!
        </motion.div>

        <motion.div
          className="absolute left-1/2 top-[120px] transform -translate-x-1/2 text-xs font-bold text-red-600"
          animate={{
            opacity: [0, 1, 0],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: 1,
            delay: 1.5,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 2,
          }}
        >
          BLOCKED!
        </motion.div>

        <motion.div
          className="absolute left-1/2 top-[160px] transform -translate-x-1/2 text-xs font-bold text-red-600"
          animate={{
            opacity: [0, 1, 0],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: 1,
            delay: 2.5,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 2,
          }}
        >
          BLOCKED!
        </motion.div>
      </div>

      <div className="mt-4">
        <h3 className="text-lg font-semibold text-slate-800 mb-2">Unauthorized Access</h3>
        <p className="text-sm text-slate-600">
          Firewalls block unauthorized access attempts by filtering traffic based on IP addresses, ports, and
          authentication rules, preventing attackers from reaching sensitive systems.
        </p>
      </div>
    </div>
  )
}

function MalwareAnimation() {
  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 relative">
        {/* Protected network */}
        <div className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-green-100 rounded-lg p-3 w-32 h-32 flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl mb-1">💻</div>
            <div className="text-xs font-medium text-green-700">CLEAN NETWORK</div>
          </div>
        </div>

        {/* Firewall */}
        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-red-100 rounded-lg border-2 border-red-400 p-3 w-24 h-full flex items-center justify-center">
          <div className="text-center">
            <Shield className="h-6 w-6 text-red-600 mx-auto mb-1" />
            <div className="text-xs font-medium text-red-700">FIREWALL</div>
            <div className="mt-2 text-xs text-red-600">
              <div>Anti-Malware</div>
              <div>Deep Inspection</div>
            </div>
          </div>
        </div>

        {/* Malware source */}
        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-slate-100 rounded-lg p-3 w-24 h-24 flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl mb-1">🦠</div>
            <div className="text-xs font-medium text-slate-700">MALWARE SOURCE</div>
          </div>
        </div>

        {/* Malware attempts */}
        <motion.div
          className="absolute left-[60px] top-[60px] bg-red-200 rounded-md border border-red-400 px-2 py-1 text-xs"
          animate={{
            x: [0, 60, 60],
            opacity: [0, 1, 0],
            rotate: [0, 10, 0, -10, 0],
          }}
          transition={{
            duration: 3,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 0.5,
          }}
        >
          Virus
        </motion.div>

        <motion.div
          className="absolute left-[60px] top-[100px] bg-red-200 rounded-md border border-red-400 px-2 py-1 text-xs"
          animate={{
            x: [0, 60, 60],
            opacity: [0, 1, 0],
            rotate: [0, -5, 0, 5, 0],
          }}
          transition={{
            duration: 3,
            delay: 1,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 0.5,
          }}
        >
          Trojan
        </motion.div>

        <motion.div
          className="absolute left-[60px] top-[140px] bg-red-200 rounded-md border border-red-400 px-2 py-1 text-xs"
          animate={{
            x: [0, 60, 60],
            opacity: [0, 1, 0],
            rotate: [0, 8, 0, -8, 0],
          }}
          transition={{
            duration: 3,
            delay: 2,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 0.5,
          }}
        >
          Ransomware
        </motion.div>

        <motion.div
          className="absolute left-[60px] top-[180px] bg-red-200 rounded-md border border-red-400 px-2 py-1 text-xs"
          animate={{
            x: [0, 60, 60],
            opacity: [0, 1, 0],
            rotate: [0, -7, 0, 7, 0],
          }}
          transition={{
            duration: 3,
            delay: 3,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 0.5,
          }}
        >
          Spyware
        </motion.div>

        {/* Detection indicators */}
        <motion.div
          className="absolute left-1/2 top-[60px] transform -translate-x-1/2 text-xs font-bold text-red-600"
          animate={{
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 1,
            delay: 1,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 3,
          }}
        >
          DETECTED!
        </motion.div>

        <motion.div
          className="absolute left-1/2 top-[100px] transform -translate-x-1/2 text-xs font-bold text-red-600"
          animate={{
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 1,
            delay: 2,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 3,
          }}
        >
          QUARANTINED!
        </motion.div>

        <motion.div
          className="absolute left-1/2 top-[140px] transform -translate-x-1/2 text-xs font-bold text-red-600"
          animate={{
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 1,
            delay: 3,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 3,
          }}
        >
          REMOVED!
        </motion.div>

        <motion.div
          className="absolute left-1/2 top-[180px] transform -translate-x-1/2 text-xs font-bold text-red-600"
          animate={{
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 1,
            delay: 4,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 3,
          }}
        >
          BLOCKED!
        </motion.div>
      </div>

      <div className="mt-4">
        <h3 className="text-lg font-semibold text-slate-800 mb-2">Malware Infiltration</h3>
        <p className="text-sm text-slate-600">
          Next-gen firewalls use deep packet inspection and signature-based detection to identify and block malware
          before it can enter your network and infect your systems.
        </p>
      </div>
    </div>
  )
}

function DDoSAnimation() {
  const [dots, setDots] = useState<Array<{ id: number; x: number; y: number }>>([])

  // Generate dots for the DDoS animation
  useState(() => {
    const newDots = []
    for (let i = 0; i < 50; i++) {
      newDots.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
      })
    }
    setDots(newDots)
  })

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 relative overflow-hidden">
        {/* Protected server */}
        <div className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-green-100 rounded-lg p-3 w-32 h-32 flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl mb-1">🖥️</div>
            <div className="text-xs font-medium text-green-700">WEB SERVER</div>
            <motion.div
              className="mt-2 text-xs text-green-600"
              animate={{
                opacity: [1, 0.5, 1],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
              }}
            >
              <div>Status: Online</div>
              <div>Load: Normal</div>
            </motion.div>
          </div>
        </div>

        {/* Firewall */}
        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-red-100 rounded-lg border-2 border-red-400 p-3 w-24 h-full flex items-center justify-center">
          <div className="text-center">
            <Shield className="h-6 w-6 text-red-600 mx-auto mb-1" />
            <div className="text-xs font-medium text-red-700">FIREWALL</div>
            <div className="mt-2 text-xs text-red-600">
              <div>DDoS Protection</div>
              <div>Rate Limiting</div>
            </div>
          </div>
        </div>

        {/* Botnet */}
        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-slate-100 rounded-lg p-3 w-24 h-24 flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl mb-1">🤖</div>
            <div className="text-xs font-medium text-slate-700">BOTNET</div>
            <div className="text-[10px] text-slate-500">Thousands of infected devices</div>
          </div>
        </div>

        {/* DDoS packets */}
        {dots.map((dot) => (
          <motion.div
            key={dot.id}
            className="absolute w-2 h-2 bg-red-400 rounded-full"
            style={{
              left: `${dot.x}%`,
              top: `${dot.y}%`,
            }}
            animate={{
              x: ["0%", "50%", "50%"],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Number.POSITIVE_INFINITY,
              repeatDelay: Math.random() * 2,
            }}
          />
        ))}

        {/* Firewall shield effect */}
        <motion.div
          className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-full"
          animate={{
            boxShadow: [
              "0 0 0 0 rgba(239, 68, 68, 0)",
              "0 0 0 10px rgba(239, 68, 68, 0.2)",
              "0 0 0 0 rgba(239, 68, 68, 0)",
            ],
          }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
          }}
        />
      </div>

      <div className="mt-4">
        <h3 className="text-lg font-semibold text-slate-800 mb-2">DDoS Attacks</h3>
        <p className="text-sm text-slate-600">
          Firewalls protect against Distributed Denial of Service attacks by identifying abnormal traffic patterns, rate
          limiting connections, and filtering out malicious traffic from botnets.
        </p>
      </div>
    </div>
  )
}

function PortScanAnimation() {
  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 relative">
        {/* Protected network */}
        <div className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-green-100 rounded-lg p-3 w-32 h-32 flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl mb-1">🖧</div>
            <div className="text-xs font-medium text-green-700">NETWORK</div>
            <div className="mt-2 text-[10px] text-green-600">
              <div>Port 80: Web Server</div>
              <div>Port 443: HTTPS</div>
              <div>Port 22: SSH (Internal)</div>
              <div>Port 3306: MySQL (Internal)</div>
            </div>
          </div>
        </div>

        {/* Firewall */}
        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-red-100 rounded-lg border-2 border-red-400 p-3 w-24 h-full flex items-center justify-center">
          <div className="text-center">
            <Shield className="h-6 w-6 text-red-600 mx-auto mb-1" />
            <div className="text-xs font-medium text-red-700">FIREWALL</div>
          </div>
        </div>

        {/* Scanner */}
        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-slate-100 rounded-lg p-3 w-24 h-24 flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl mb-1">🔍</div>
            <div className="text-xs font-medium text-slate-700">PORT SCANNER</div>
          </div>
        </div>

        {/* Port scan attempts */}
        <motion.div
          className="absolute left-[60px] top-[40px] bg-amber-200 rounded-md border border-amber-400 px-2 py-1 text-xs"
          animate={{
            x: [0, 60, 120],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 0.5,
          }}
        >
          Port 80 ✓
        </motion.div>

        <motion.div
          className="absolute left-[60px] top-[80px] bg-amber-200 rounded-md border border-amber-400 px-2 py-1 text-xs"
          animate={{
            x: [0, 60, 120],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2,
            delay: 0.5,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 0.5,
          }}
        >
          Port 443 ✓
        </motion.div>

        <motion.div
          className="absolute left-[60px] top-[120px] bg-red-200 rounded-md border border-red-400 px-2 py-1 text-xs"
          animate={{
            x: [0, 60, 60],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2,
            delay: 1,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 0.5,
          }}
        >
          Port 22 ✗
        </motion.div>

        <motion.div
          className="absolute left-[60px] top-[160px] bg-red-200 rounded-md border border-red-400 px-2 py-1 text-xs"
          animate={{
            x: [0, 60, 60],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2,
            delay: 1.5,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 0.5,
          }}
        >
          Port 3306 ✗
        </motion.div>

        <motion.div
          className="absolute left-[60px] top-[200px] bg-red-200 rounded-md border border-red-400 px-2 py-1 text-xs"
          animate={{
            x: [0, 60, 60],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2,
            delay: 2,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 0.5,
          }}
        >
          Port 21 ✗
        </motion.div>

        {/* Alert */}
        <motion.div
          className="absolute left-1/2 top-[20px] transform -translate-x-1/2 text-xs font-bold text-red-600 bg-white px-2 py-1 rounded-md border border-red-300"
          animate={{
            opacity: [0, 1, 1, 0],
            y: [0, -10, -10, -20],
          }}
          transition={{
            duration: 3,
            delay: 3,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 3,
          }}
        >
          PORT SCAN DETECTED! IP BLOCKED
        </motion.div>
      </div>

      <div className="mt-4">
        <h3 className="text-lg font-semibold text-slate-800 mb-2">Port Scans</h3>
        <p className="text-sm text-slate-600">
          Firewalls detect and block port scanning attempts, which attackers use to discover open ports and potential
          vulnerabilities in your network infrastructure.
        </p>
      </div>
    </div>
  )
}

function DataExfiltrationAnimation() {
  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 relative">
        {/* Protected network */}
        <div className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-green-100 rounded-lg p-3 w-32 h-32 flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl mb-1">🗄️</div>
            <div className="text-xs font-medium text-green-700">SENSITIVE DATA</div>
            <div className="mt-2 text-[10px] text-green-600">
              <div>Customer Records</div>
              <div>Financial Data</div>
              <div>Intellectual Property</div>
            </div>
          </div>
        </div>

        {/* Firewall */}
        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-red-100 rounded-lg border-2 border-red-400 p-3 w-24 h-full flex items-center justify-center">
          <div className="text-center">
            <Shield className="h-6 w-6 text-red-600 mx-auto mb-1" />
            <div className="text-xs font-medium text-red-700">FIREWALL</div>
            <div className="mt-2 text-xs text-red-600">
              <div>Data Loss Prevention</div>
              <div>Outbound Filtering</div>
            </div>
          </div>
        </div>

        {/* Attacker */}
        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-slate-100 rounded-lg p-3 w-24 h-24 flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl mb-1">🕵️</div>
            <div className="text-xs font-medium text-slate-700">DATA THIEF</div>
          </div>
        </div>

        {/* Compromised system */}
        <div className="absolute right-[120px] top-[80px] bg-amber-100 rounded-lg p-2 w-20 h-20 flex items-center justify-center border border-amber-300">
          <div className="text-center">
            <div className="text-xl mb-1">💻</div>
            <div className="text-[10px] font-medium text-amber-700">COMPROMISED</div>
          </div>
        </div>

        {/* Data exfiltration attempts */}
        <motion.div
          className="absolute right-[150px] top-[60px] bg-red-200 rounded-md border border-red-400 px-2 py-1 text-xs"
          animate={{
            x: [0, -60, -60],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 1,
          }}
        >
          Customer DB
        </motion.div>

        <motion.div
          className="absolute right-[150px] top-[100px] bg-red-200 rounded-md border border-red-400 px-2 py-1 text-xs"
          animate={{
            x: [0, -60, -60],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2,
            delay: 1,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 1,
          }}
        >
          Financial Records
        </motion.div>

        <motion.div
          className="absolute right-[150px] top-[140px] bg-red-200 rounded-md border border-red-400 px-2 py-1 text-xs"
          animate={{
            x: [0, -60, -60],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2,
            delay: 2,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 1,
          }}
        >
          Source Code
        </motion.div>

        {/* Block indicators */}
        <motion.div
          className="absolute left-1/2 top-[60px] transform -translate-x-1/2 text-xs font-bold text-red-600"
          animate={{
            opacity: [0, 1, 0],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: 1,
            delay: 0.5,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 2,
          }}
        >
          SUSPICIOUS TRAFFIC!
        </motion.div>

        <motion.div
          className="absolute left-1/2 top-[100px] transform -translate-x-1/2 text-xs font-bold text-red-600"
          animate={{
            opacity: [0, 1, 0],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: 1,
            delay: 1.5,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 2,
          }}
        >
          UNUSUAL DESTINATION!
        </motion.div>

        <motion.div
          className="absolute left-1/2 top-[140px] transform -translate-x-1/2 text-xs font-bold text-red-600"
          animate={{
            opacity: [0, 1, 0],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: 1,
            delay: 2.5,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 2,
          }}
        >
          DATA PATTERN MATCH!
        </motion.div>
      </div>

      <div className="mt-4">
        <h3 className="text-lg font-semibold text-slate-800 mb-2">Data Exfiltration</h3>
        <p className="text-sm text-slate-600">
          Advanced firewalls prevent data theft by monitoring outbound traffic for suspicious patterns, blocking
          connections to known malicious destinations, and enforcing data loss prevention policies.
        </p>
      </div>
    </div>
  )
}
