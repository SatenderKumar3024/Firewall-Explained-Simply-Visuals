"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Shield, ShieldCheck, Lock, Zap, ShieldAlert } from "lucide-react"

const firewallTypes = [
  {
    id: "packet",
    name: "Packet Filtering Firewall",
    icon: <Shield className="h-8 w-8 text-red-600" />,
    description: "Checks each packet's source, destination, port & protocol. Basic, fast, but limited.",
    animation: "simple",
  },
  {
    id: "stateful",
    name: "Stateful Inspection",
    icon: <ShieldCheck className="h-8 w-8 text-red-600" />,
    description: "Tracks the state of a connection — more secure, checks traffic contextually.",
    animation: "connection",
  },
  {
    id: "application",
    name: "Application Layer Firewall",
    icon: <Lock className="h-8 w-8 text-red-600" />,
    description: "Understands specific apps (like HTTP, DNS). Can block risky app-level traffic.",
    animation: "deep",
  },
  {
    id: "nextgen",
    name: "Next-Gen Firewall (NGFW)",
    icon: <Zap className="h-8 w-8 text-red-600" />,
    description: "Combines stateful inspection + deep packet inspection + threat intelligence.",
    animation: "advanced",
  },
  {
    id: "cloud",
    name: "Cloud Firewalls (FWaaS)",
    icon: <ShieldAlert className="h-8 w-8 text-red-600" />,
    description: "Firewall as a service — hosted in the cloud to protect cloud-native apps.",
    animation: "cloud",
  },
]

export function FirewallTypesAnimation() {
  const [selectedType, setSelectedType] = useState(firewallTypes[0])

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <div className="grid md:grid-cols-5 gap-2 mb-8">
        {firewallTypes.map((type) => (
          <button
            key={type.id}
            onClick={() => setSelectedType(type)}
            className={`p-3 rounded-lg transition-all ${
              selectedType.id === type.id
                ? "bg-red-50 border-2 border-red-200 shadow-sm"
                : "bg-slate-50 border-2 border-slate-100 hover:bg-slate-100"
            }`}
          >
            <div className="flex flex-col items-center text-center">
              <div className={`mb-2 ${selectedType.id === type.id ? "text-red-600" : "text-slate-500"}`}>
                {type.icon}
              </div>
              <div className={`text-sm font-medium ${selectedType.id === type.id ? "text-red-700" : "text-slate-700"}`}>
                {type.name.split(" ")[0]}
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="mb-6">
        <h3 className="text-xl font-semibold text-slate-800 mb-2 flex items-center gap-2">
          {selectedType.icon}
          <span>{selectedType.name}</span>
        </h3>
        <p className="text-slate-700">{selectedType.description}</p>
      </div>

      <div className="h-[300px] bg-slate-50 rounded-xl overflow-hidden relative border border-slate-200">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedType.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0"
          >
            {selectedType.id === "packet" && <PacketFilteringAnimation />}
            {selectedType.id === "stateful" && <StatefulInspectionAnimation />}
            {selectedType.id === "application" && <ApplicationLayerAnimation />}
            {selectedType.id === "nextgen" && <NextGenAnimation />}
            {selectedType.id === "cloud" && <CloudFirewallAnimation />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

function PacketFilteringAnimation() {
  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="relative w-full max-w-md">
          {/* Internet */}
          <div className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-slate-200 rounded-lg p-3 w-24 h-24 flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl mb-1">🌐</div>
              <div className="text-xs font-medium text-slate-700">INTERNET</div>
            </div>
          </div>

          {/* Firewall */}
          <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-red-100 rounded-lg border-2 border-red-400 p-3 w-32 h-32 flex items-center justify-center">
            <div className="text-center">
              <Shield className="h-8 w-8 text-red-600 mx-auto mb-1" />
              <div className="text-xs font-medium text-red-700">PACKET FILTER</div>
              <div className="mt-2 text-xs text-red-600">
                <div>✓ IP Check</div>
                <div>✓ Port Check</div>
              </div>
            </div>
          </div>

          {/* Network */}
          <div className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-green-100 rounded-lg p-3 w-24 h-24 flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl mb-1">🏠</div>
              <div className="text-xs font-medium text-green-700">NETWORK</div>
            </div>
          </div>

          {/* Arrows */}
          <PacketAnimation />
        </div>
      </div>

      <div className="bg-slate-100 p-3 text-sm text-slate-700">
        <p>
          <strong>How it works:</strong> Packet filtering examines each packet's header (source/destination IP, port,
          protocol) and makes allow/deny decisions based on simple rules.
        </p>
      </div>
    </div>
  )
}

function StatefulInspectionAnimation() {
  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="relative w-full max-w-md">
          {/* Internet */}
          <div className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-slate-200 rounded-lg p-3 w-24 h-24 flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl mb-1">🌐</div>
              <div className="text-xs font-medium text-slate-700">INTERNET</div>
            </div>
          </div>

          {/* Firewall */}
          <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-blue-100 rounded-lg border-2 border-blue-400 p-3 w-32 h-32 flex items-center justify-center">
            <div className="text-center">
              <ShieldCheck className="h-8 w-8 text-blue-600 mx-auto mb-1" />
              <div className="text-xs font-medium text-blue-700">STATEFUL FIREWALL</div>
              <div className="mt-2 text-xs text-blue-600">
                <div>✓ Connection State</div>
                <div>✓ Traffic Context</div>
              </div>
            </div>
          </div>

          {/* Network */}
          <div className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-green-100 rounded-lg p-3 w-24 h-24 flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl mb-1">🏠</div>
              <div className="text-xs font-medium text-green-700">NETWORK</div>
            </div>
          </div>

          {/* Connection state table */}
          <div className="absolute left-1/2 bottom-0 transform -translate-x-1/2 bg-white rounded border border-blue-300 text-xs p-1 w-32">
            <div className="font-medium text-blue-700 text-center mb-1">Connection State Table</div>
            <div className="animate-pulse bg-blue-50 p-1 rounded">TCP 192.168.1.5:443 ESTABLISHED</div>
          </div>

          {/* Arrows with state */}
          <StatefulPacketAnimation />
        </div>
      </div>

      <div className="bg-slate-100 p-3 text-sm text-slate-700">
        <p>
          <strong>How it works:</strong> Stateful inspection maintains a connection state table to track active
          connections, allowing return traffic from established connections while blocking unsolicited traffic.
        </p>
      </div>
    </div>
  )
}

function ApplicationLayerAnimation() {
  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="relative w-full max-w-md">
          {/* Internet */}
          <div className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-slate-200 rounded-lg p-3 w-24 h-24 flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl mb-1">🌐</div>
              <div className="text-xs font-medium text-slate-700">INTERNET</div>
            </div>
          </div>

          {/* Firewall */}
          <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-purple-100 rounded-lg border-2 border-purple-400 p-3 w-32 h-32 flex items-center justify-center">
            <div className="text-center">
              <Lock className="h-8 w-8 text-purple-600 mx-auto mb-1" />
              <div className="text-xs font-medium text-purple-700">APPLICATION FIREWALL</div>
              <div className="mt-2 text-xs text-purple-600">
                <div>✓ HTTP Inspection</div>
                <div>✓ Content Analysis</div>
              </div>
            </div>
          </div>

          {/* Network */}
          <div className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-green-100 rounded-lg p-3 w-24 h-24 flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl mb-1">🏠</div>
              <div className="text-xs font-medium text-green-700">NETWORK</div>
            </div>
          </div>

          {/* Deep packet inspection */}
          <div className="absolute left-1/2 bottom-0 transform -translate-x-1/2 bg-white rounded border border-purple-300 text-xs p-1 w-40">
            <div className="font-medium text-purple-700 text-center mb-1">Content Analysis</div>
            <div className="animate-pulse bg-purple-50 p-1 rounded">
              GET /login.php?admin=1&apos;OR 1=1--
              <div className="text-red-500 font-bold">SQL INJECTION BLOCKED!</div>
            </div>
          </div>

          {/* Arrows with deep inspection */}
          <DeepPacketAnimation />
        </div>
      </div>

      <div className="bg-slate-100 p-3 text-sm text-slate-700">
        <p>
          <strong>How it works:</strong> Application layer firewalls understand specific protocols and can inspect the
          actual content of the traffic, blocking malicious payloads like SQL injections or XSS attacks.
        </p>
      </div>
    </div>
  )
}

function NextGenAnimation() {
  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="relative w-full max-w-md">
          {/* Internet */}
          <div className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-slate-200 rounded-lg p-3 w-24 h-24 flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl mb-1">🌐</div>
              <div className="text-xs font-medium text-slate-700">INTERNET</div>
            </div>
          </div>

          {/* Firewall */}
          <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-amber-100 rounded-lg border-2 border-amber-400 p-3 w-32 h-32 flex items-center justify-center">
            <div className="text-center">
              <Zap className="h-8 w-8 text-amber-600 mx-auto mb-1" />
              <div className="text-xs font-medium text-amber-700">NEXT-GEN FIREWALL</div>
              <div className="mt-2 text-xs text-amber-600">
                <div>✓ Deep Inspection</div>
                <div>✓ Threat Intelligence</div>
              </div>
            </div>
          </div>

          {/* Network */}
          <div className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-green-100 rounded-lg p-3 w-24 h-24 flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl mb-1">🏠</div>
              <div className="text-xs font-medium text-green-700">NETWORK</div>
            </div>
          </div>

          {/* Threat intelligence */}
          <div className="absolute left-1/2 top-0 transform -translate-x-1/2 bg-white rounded border border-amber-300 text-xs p-1 w-40">
            <div className="font-medium text-amber-700 text-center mb-1">Threat Intelligence</div>
            <div className="animate-pulse bg-amber-50 p-1 rounded">
              <div>IP: 185.143.xx.xx</div>
              <div className="text-red-500 font-bold">KNOWN BOTNET C2!</div>
            </div>
          </div>

          {/* Advanced features */}
          <div className="absolute left-1/2 bottom-0 transform -translate-x-1/2 bg-white rounded border border-amber-300 text-xs p-1 w-40">
            <div className="font-medium text-amber-700 text-center mb-1">Advanced Features</div>
            <div className="grid grid-cols-2 gap-1 text-center">
              <div className="bg-amber-50 p-1 rounded">IPS</div>
              <div className="bg-amber-50 p-1 rounded">Anti-Malware</div>
              <div className="bg-amber-50 p-1 rounded">URL Filtering</div>
              <div className="bg-amber-50 p-1 rounded">SSL Decrypt</div>
            </div>
          </div>

          {/* Advanced animation */}
          <AdvancedPacketAnimation />
        </div>
      </div>

      <div className="bg-slate-100 p-3 text-sm text-slate-700">
        <p>
          <strong>How it works:</strong> Next-Gen Firewalls combine traditional firewall capabilities with advanced
          features like intrusion prevention, application awareness, and threat intelligence integration.
        </p>
      </div>
    </div>
  )
}

function CloudFirewallAnimation() {
  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="relative w-full max-w-md">
          {/* Internet */}
          <div className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-slate-200 rounded-lg p-3 w-24 h-24 flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl mb-1">🌐</div>
              <div className="text-xs font-medium text-slate-700">INTERNET</div>
            </div>
          </div>

          {/* Cloud */}
          <div className="absolute left-1/3 top-1/3 transform -translate-x-1/2 -translate-y-1/2 bg-sky-100 rounded-lg border-2 border-sky-300 p-3 w-28 h-28 flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl mb-1">☁️</div>
              <div className="text-xs font-medium text-sky-700">CLOUD</div>
            </div>
          </div>

          {/* Firewall */}
          <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-teal-100 rounded-lg border-2 border-teal-400 p-3 w-32 h-32 flex items-center justify-center">
            <div className="text-center">
              <ShieldAlert className="h-8 w-8 text-teal-600 mx-auto mb-1" />
              <div className="text-xs font-medium text-teal-700">CLOUD FIREWALL</div>
              <div className="mt-2 text-xs text-teal-600">
                <div>✓ Distributed</div>
                <div>✓ Scalable</div>
              </div>
            </div>
          </div>

          {/* Multiple endpoints */}
          <div className="absolute right-0 top-1/4 transform -translate-y-1/2 bg-green-100 rounded-lg p-2 w-20 h-20 flex items-center justify-center">
            <div className="text-center">
              <div className="text-xl mb-1">💻</div>
              <div className="text-[10px] font-medium text-green-700">APP 1</div>
            </div>
          </div>

          <div className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-green-100 rounded-lg p-2 w-20 h-20 flex items-center justify-center">
            <div className="text-center">
              <div className="text-xl mb-1">📱</div>
              <div className="text-[10px] font-medium text-green-700">APP 2</div>
            </div>
          </div>

          <div className="absolute right-0 top-3/4 transform -translate-y-1/2 bg-green-100 rounded-lg p-2 w-20 h-20 flex items-center justify-center">
            <div className="text-center">
              <div className="text-xl mb-1">🖥️</div>
              <div className="text-[10px] font-medium text-green-700">APP 3</div>
            </div>
          </div>

          {/* Cloud animation */}
          <CloudPacketAnimation />
        </div>
      </div>

      <div className="bg-slate-100 p-3 text-sm text-slate-700">
        <p>
          <strong>How it works:</strong> Cloud firewalls provide security as a service, protecting cloud-based
          applications and infrastructure with distributed, scalable protection that follows your resources.
        </p>
      </div>
    </div>
  )
}

// Animation components
function PacketAnimation() {
  return (
    <>
      {/* Good packet */}
      <motion.div
        className="absolute top-1/3 left-[80px] bg-green-200 rounded-md border border-green-400 px-2 py-1 text-xs"
        animate={{
          x: [0, 120, 240],
          opacity: [0, 1, 1, 0],
        }}
        transition={{
          duration: 4,
          repeat: Number.POSITIVE_INFINITY,
          repeatDelay: 1,
        }}
      >
        TCP:443 ✓
      </motion.div>

      {/* Bad packet */}
      <motion.div
        className="absolute top-2/3 left-[80px] bg-red-200 rounded-md border border-red-400 px-2 py-1 text-xs"
        animate={{
          x: [0, 120, 120],
          opacity: [0, 1, 0],
        }}
        transition={{
          duration: 3,
          repeat: Number.POSITIVE_INFINITY,
          repeatDelay: 2,
        }}
      >
        Port:31337 ✗
      </motion.div>

      {/* Block indicator */}
      <motion.div
        className="absolute top-2/3 left-1/2 transform -translate-x-1/2 text-xs font-bold text-red-600"
        animate={{
          opacity: [0, 1, 0],
          y: [0, -10, 0],
        }}
        transition={{
          duration: 1.5,
          repeat: Number.POSITIVE_INFINITY,
          repeatDelay: 3.5,
        }}
      >
        BLOCKED!
      </motion.div>
    </>
  )
}

function StatefulPacketAnimation() {
  return (
    <>
      {/* Initial request */}
      <motion.div
        className="absolute top-1/3 left-[80px] bg-blue-200 rounded-md border border-blue-400 px-2 py-1 text-xs"
        animate={{
          x: [0, 120, 240],
          opacity: [0, 1, 1, 0],
        }}
        transition={{
          duration: 4,
          repeat: Number.POSITIVE_INFINITY,
          repeatDelay: 2,
        }}
      >
        SYN ➡️
      </motion.div>

      {/* Response */}
      <motion.div
        className="absolute top-1/3 right-[80px] bg-green-200 rounded-md border border-green-400 px-2 py-1 text-xs"
        animate={{
          x: [0, -120, -240],
          opacity: [0, 1, 1, 0],
        }}
        transition={{
          duration: 4,
          delay: 2,
          repeat: Number.POSITIVE_INFINITY,
          repeatDelay: 4,
        }}
      >
        SYN-ACK ⬅️
      </motion.div>

      {/* State update */}
      <motion.div
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 text-xs font-bold text-blue-600"
        animate={{
          opacity: [0, 1, 0],
        }}
        transition={{
          duration: 1.5,
          delay: 1,
          repeat: Number.POSITIVE_INFINITY,
          repeatDelay: 4.5,
        }}
      >
        STATE: ESTABLISHED
      </motion.div>

      {/* Unsolicited packet */}
      <motion.div
        className="absolute top-2/3 left-[80px] bg-red-200 rounded-md border border-red-400 px-2 py-1 text-xs"
        animate={{
          x: [0, 120, 120],
          opacity: [0, 1, 0],
        }}
        transition={{
          duration: 3,
          delay: 4,
          repeat: Number.POSITIVE_INFINITY,
          repeatDelay: 3,
        }}
      >
        UNSOLICITED ✗
      </motion.div>

      {/* Block indicator */}
      <motion.div
        className="absolute top-2/3 left-1/2 transform -translate-x-1/2 text-xs font-bold text-red-600"
        animate={{
          opacity: [0, 1, 0],
          y: [0, -10, 0],
        }}
        transition={{
          duration: 1.5,
          delay: 5,
          repeat: Number.POSITIVE_INFINITY,
          repeatDelay: 4.5,
        }}
      >
        NO STATE MATCH!
      </motion.div>
    </>
  )
}

function DeepPacketAnimation() {
  return (
    <>
      {/* Normal HTTP request */}
      <motion.div
        className="absolute top-1/4 left-[80px] bg-green-200 rounded-md border border-green-400 px-2 py-1 text-xs"
        animate={{
          x: [0, 120, 240],
          opacity: [0, 1, 1, 0],
        }}
        transition={{
          duration: 4,
          repeat: Number.POSITIVE_INFINITY,
          repeatDelay: 2,
        }}
      >
        GET /login.php ✓
      </motion.div>

      {/* SQL Injection attempt */}
      <motion.div
        className="absolute top-2/3 left-[80px] bg-red-200 rounded-md border border-red-400 px-2 py-1 text-xs max-w-[120px]"
        animate={{
          x: [0, 120, 120],
          opacity: [0, 1, 0],
        }}
        transition={{
          duration: 3,
          delay: 3,
          repeat: Number.POSITIVE_INFINITY,
          repeatDelay: 3,
        }}
      >
        <div className="truncate">GET /login.php?admin=1&apos;OR 1=1--</div>
      </motion.div>

      {/* Deep inspection */}
      <motion.div
        className="absolute top-2/3 left-1/2 transform -translate-x-1/2 text-xs font-bold text-purple-600"
        animate={{
          opacity: [0, 1, 0],
          y: [0, -10, 0],
        }}
        transition={{
          duration: 1.5,
          delay: 4,
          repeat: Number.POSITIVE_INFINITY,
          repeatDelay: 4.5,
        }}
      >
        SQL INJECTION DETECTED!
      </motion.div>
    </>
  )
}

function AdvancedPacketAnimation() {
  return (
    <>
      {/* Normal traffic */}
      <motion.div
        className="absolute top-1/4 left-[80px] bg-green-200 rounded-md border border-green-400 px-2 py-1 text-xs"
        animate={{
          x: [0, 120, 240],
          opacity: [0, 1, 1, 0],
        }}
        transition={{
          duration: 4,
          repeat: Number.POSITIVE_INFINITY,
          repeatDelay: 3,
        }}
      >
        HTTPS Traffic ✓
      </motion.div>

      {/* Malware detection */}
      <motion.div
        className="absolute top-1/2 left-[80px] bg-red-200 rounded-md border border-red-400 px-2 py-1 text-xs"
        animate={{
          x: [0, 120, 120],
          opacity: [0, 1, 0],
        }}
        transition={{
          duration: 3,
          delay: 2,
          repeat: Number.POSITIVE_INFINITY,
          repeatDelay: 4,
        }}
      >
        Malware Signature ✗
      </motion.div>

      {/* Botnet traffic */}
      <motion.div
        className="absolute top-3/4 left-[80px] bg-red-200 rounded-md border border-red-400 px-2 py-1 text-xs"
        animate={{
          x: [0, 120, 120],
          opacity: [0, 1, 0],
        }}
        transition={{
          duration: 3,
          delay: 5,
          repeat: Number.POSITIVE_INFINITY,
          repeatDelay: 4,
        }}
      >
        Botnet C2 Traffic ✗
      </motion.div>

      {/* Advanced detection */}
      <motion.div
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 text-xs font-bold text-amber-600"
        animate={{
          opacity: [0, 1, 0],
          y: [0, -10, 0],
        }}
        transition={{
          duration: 1.5,
          delay: 3,
          repeat: Number.POSITIVE_INFINITY,
          repeatDelay: 5.5,
        }}
      >
        THREAT INTELLIGENCE MATCH!
      </motion.div>
    </>
  )
}

function CloudPacketAnimation() {
  return (
    <>
      {/* Traffic to App 1 */}
      <motion.div
        className="absolute top-1/4 left-[80px] bg-teal-200 rounded-md border border-teal-400 px-2 py-1 text-xs"
        animate={{
          x: [0, 80, 160, 240],
          y: [0, -20, -40, -60],
          opacity: [0, 1, 1, 0],
        }}
        transition={{
          duration: 4,
          repeat: Number.POSITIVE_INFINITY,
          repeatDelay: 2,
        }}
      >
        App 1 Traffic ✓
      </motion.div>

      {/* Traffic to App 2 */}
      <motion.div
        className="absolute top-1/2 left-[80px] bg-teal-200 rounded-md border border-teal-400 px-2 py-1 text-xs"
        animate={{
          x: [0, 80, 160, 240],
          opacity: [0, 1, 1, 0],
        }}
        transition={{
          duration: 4,
          delay: 1,
          repeat: Number.POSITIVE_INFINITY,
          repeatDelay: 3,
        }}
      >
        App 2 Traffic ✓
      </motion.div>

      {/* Traffic to App 3 */}
      <motion.div
        className="absolute top-3/4 left-[80px] bg-teal-200 rounded-md border border-teal-400 px-2 py-1 text-xs"
        animate={{
          x: [0, 80, 160, 240],
          y: [0, 20, 40, 60],
          opacity: [0, 1, 1, 0],
        }}
        transition={{
          duration: 4,
          delay: 2,
          repeat: Number.POSITIVE_INFINITY,
          repeatDelay: 2,
        }}
      >
        App 3 Traffic ✓
      </motion.div>

      {/* Malicious traffic */}
      <motion.div
        className="absolute top-1/2 left-[80px] bg-red-200 rounded-md border border-red-400 px-2 py-1 text-xs"
        animate={{
          x: [0, 120, 120],
          opacity: [0, 1, 0],
        }}
        transition={{
          duration: 3,
          delay: 4,
          repeat: Number.POSITIVE_INFINITY,
          repeatDelay: 3,
        }}
      >
        DDoS Attack ✗
      </motion.div>

      {/* Cloud protection */}
      <motion.div
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 text-xs font-bold text-teal-600"
        animate={{
          opacity: [0, 1, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 2,
          delay: 5,
          repeat: Number.POSITIVE_INFINITY,
          repeatDelay: 4,
        }}
      >
        DISTRIBUTED PROTECTION!
      </motion.div>
    </>
  )
}
