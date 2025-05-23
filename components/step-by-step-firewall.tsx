"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Shield, Play, Pause, RotateCcw, ChevronLeft, ChevronRight, Check, X, AlertTriangle } from "lucide-react"

interface FirewallStep {
  id: number
  title: string
  description: string
  packets: Array<{
    id: string
    type: "good" | "bad" | "suspicious"
    label: string
    source: string
    destination: string
    port: string
    protocol: string
    status: "pending" | "allowed" | "blocked" | "inspecting"
    reason?: string
  }>
}

const firewallSteps: FirewallStep[] = [
  {
    id: 1,
    title: "Initial State",
    description: "Firewall is active and monitoring network traffic. No packets in transit.",
    packets: [],
  },
  {
    id: 2,
    title: "HTTPS Traffic Arrives",
    description: "Legitimate web traffic arrives on port 443 (HTTPS). This is typically allowed.",
    packets: [
      {
        id: "packet1",
        type: "good",
        label: "HTTPS Request",
        source: "192.168.1.100",
        destination: "203.0.113.1",
        port: "443",
        protocol: "TCP",
        status: "pending",
      },
    ],
  },
  {
    id: 3,
    title: "Rule Check: HTTPS",
    description: "Firewall checks rules for port 443. Rule found: ALLOW TCP 443 (HTTPS traffic).",
    packets: [
      {
        id: "packet1",
        type: "good",
        label: "HTTPS Request",
        source: "192.168.1.100",
        destination: "203.0.113.1",
        port: "443",
        protocol: "TCP",
        status: "inspecting",
        reason: "Checking rule: ALLOW TCP 443",
      },
    ],
  },
  {
    id: 4,
    title: "HTTPS Traffic Allowed",
    description: "HTTPS traffic passes through firewall successfully. Connection established.",
    packets: [
      {
        id: "packet1",
        type: "good",
        label: "HTTPS Request",
        source: "192.168.1.100",
        destination: "203.0.113.1",
        port: "443",
        protocol: "TCP",
        status: "allowed",
        reason: "Rule match: ALLOW TCP 443",
      },
    ],
  },
  {
    id: 5,
    title: "Suspicious Traffic Arrives",
    description: "Telnet traffic arrives on port 23. This is typically blocked for security reasons.",
    packets: [
      {
        id: "packet1",
        type: "good",
        label: "HTTPS Request",
        source: "192.168.1.100",
        destination: "203.0.113.1",
        port: "443",
        protocol: "TCP",
        status: "allowed",
        reason: "Rule match: ALLOW TCP 443",
      },
      {
        id: "packet2",
        type: "bad",
        label: "Telnet Connection",
        source: "185.143.223.45",
        destination: "192.168.1.10",
        port: "23",
        protocol: "TCP",
        status: "pending",
      },
    ],
  },
  {
    id: 6,
    title: "Rule Check: Telnet",
    description: "Firewall checks rules for port 23. No explicit allow rule found. Default policy: DENY.",
    packets: [
      {
        id: "packet1",
        type: "good",
        label: "HTTPS Request",
        source: "192.168.1.100",
        destination: "203.0.113.1",
        port: "443",
        protocol: "TCP",
        status: "allowed",
        reason: "Rule match: ALLOW TCP 443",
      },
      {
        id: "packet2",
        type: "bad",
        label: "Telnet Connection",
        source: "185.143.223.45",
        destination: "192.168.1.10",
        port: "23",
        protocol: "TCP",
        status: "inspecting",
        reason: "No allow rule found for TCP 23",
      },
    ],
  },
  {
    id: 7,
    title: "Telnet Traffic Blocked",
    description: "Telnet traffic is blocked and dropped. Security event logged.",
    packets: [
      {
        id: "packet1",
        type: "good",
        label: "HTTPS Request",
        source: "192.168.1.100",
        destination: "203.0.113.1",
        port: "443",
        protocol: "TCP",
        status: "allowed",
        reason: "Rule match: ALLOW TCP 443",
      },
      {
        id: "packet2",
        type: "bad",
        label: "Telnet Connection",
        source: "185.143.223.45",
        destination: "192.168.1.10",
        port: "23",
        protocol: "TCP",
        status: "blocked",
        reason: "BLOCKED: Insecure protocol",
      },
    ],
  },
  {
    id: 8,
    title: "Malware Detected",
    description: "Suspicious traffic with malware signature detected. Advanced threat protection activated.",
    packets: [
      {
        id: "packet1",
        type: "good",
        label: "HTTPS Request",
        source: "192.168.1.100",
        destination: "203.0.113.1",
        port: "443",
        protocol: "TCP",
        status: "allowed",
        reason: "Rule match: ALLOW TCP 443",
      },
      {
        id: "packet2",
        type: "bad",
        label: "Telnet Connection",
        source: "185.143.223.45",
        destination: "192.168.1.10",
        port: "23",
        protocol: "TCP",
        status: "blocked",
        reason: "BLOCKED: Insecure protocol",
      },
      {
        id: "packet3",
        type: "bad",
        label: "Malware Payload",
        source: "198.51.100.42",
        destination: "192.168.1.50",
        port: "80",
        protocol: "HTTP",
        status: "inspecting",
        reason: "THREAT DETECTED: Malware signature match",
      },
    ],
  },
  {
    id: 9,
    title: "Malware Blocked",
    description: "Malware payload blocked by deep packet inspection. Threat neutralized.",
    packets: [
      {
        id: "packet1",
        type: "good",
        label: "HTTPS Request",
        source: "192.168.1.100",
        destination: "203.0.113.1",
        port: "443",
        protocol: "TCP",
        status: "allowed",
        reason: "Rule match: ALLOW TCP 443",
      },
      {
        id: "packet2",
        type: "bad",
        label: "Telnet Connection",
        source: "185.143.223.45",
        destination: "192.168.1.10",
        port: "23",
        protocol: "TCP",
        status: "blocked",
        reason: "BLOCKED: Insecure protocol",
      },
      {
        id: "packet3",
        type: "bad",
        label: "Malware Payload",
        source: "198.51.100.42",
        destination: "192.168.1.50",
        port: "80",
        protocol: "HTTP",
        status: "blocked",
        reason: "BLOCKED: Malware signature detected",
      },
    ],
  },
]

export function StepByStepFirewall() {
  const [currentStep, setCurrentStep] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(false)

  const nextStep = () => {
    if (currentStep < firewallSteps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const reset = () => {
    setCurrentStep(0)
    setIsAutoPlaying(false)
  }

  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying)
  }

  // Auto-play functionality
  useState(() => {
    if (isAutoPlaying) {
      const interval = setInterval(() => {
        if (currentStep < firewallSteps.length - 1) {
          setCurrentStep((prev) => prev + 1)
        } else {
          setIsAutoPlaying(false)
        }
      }, 3000)

      return () => clearInterval(interval)
    }
  })

  const step = firewallSteps[currentStep]

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-slate-200">
      {/* Header */}
      <div className="bg-slate-50 p-4 border-b border-slate-200">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-semibold text-slate-800">Firewall Traffic Analysis</h3>
            <p className="text-sm text-slate-600">Step-by-step demonstration</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-600">
              Step {currentStep + 1} of {firewallSteps.length}
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* Step Info */}
        <div className="mb-6">
          <h4 className="text-xl font-semibold text-slate-800 mb-2">{step.title}</h4>
          <p className="text-slate-600">{step.description}</p>
        </div>

        {/* Network Diagram */}
        <div className="relative h-[400px] bg-slate-50 rounded-lg border border-slate-200 mb-6 overflow-hidden">
          {/* Internet */}
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-blue-100 rounded-lg border-2 border-blue-300 p-4 w-32 h-32 flex items-center justify-center">
            <div className="text-center">
              <div className="text-3xl mb-2">🌐</div>
              <div className="text-sm font-semibold text-blue-700">INTERNET</div>
              <div className="text-xs text-blue-600 mt-1">External Network</div>
            </div>
          </div>

          {/* Firewall */}
          <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-red-100 rounded-lg border-2 border-red-400 p-4 w-40 h-40 flex items-center justify-center">
            <div className="text-center">
              <Shield className="h-10 w-10 text-red-600 mx-auto mb-2" />
              <div className="text-sm font-semibold text-red-700">FIREWALL</div>
              <div className="text-xs text-red-600 mt-1">Security Gateway</div>
              <div className="mt-2 text-xs bg-white rounded px-2 py-1 border border-red-300">
                <div className="text-red-700 font-medium">Active Rules:</div>
                <div className="text-green-600">✓ ALLOW TCP 443</div>
                <div className="text-green-600">✓ ALLOW TCP 80</div>
                <div className="text-red-600">✗ DENY ALL OTHER</div>
              </div>
            </div>
          </div>

          {/* Internal Network */}
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-green-100 rounded-lg border-2 border-green-300 p-4 w-32 h-32 flex items-center justify-center">
            <div className="text-center">
              <div className="text-3xl mb-2">🏠</div>
              <div className="text-sm font-semibold text-green-700">INTERNAL NETWORK</div>
              <div className="text-xs text-green-600 mt-1">Protected Resources</div>
            </div>
          </div>

          {/* Packets */}
          <AnimatePresence>
            {step.packets.map((packet, index) => (
              <motion.div
                key={packet.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className={`absolute ${getPacketPosition(packet, index)}`}
              >
                <PacketVisualization packet={packet} />
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Traffic Flow Arrows */}
          <div className="absolute left-[140px] top-1/2 transform -translate-y-1/2">
            <div className="flex items-center">
              <div className="w-16 h-0.5 bg-slate-300"></div>
              <div className="w-0 h-0 border-l-4 border-l-slate-300 border-t-2 border-t-transparent border-b-2 border-b-transparent"></div>
            </div>
          </div>

          <div className="absolute right-[140px] top-1/2 transform -translate-y-1/2">
            <div className="flex items-center">
              <div className="w-16 h-0.5 bg-slate-300"></div>
              <div className="w-0 h-0 border-l-4 border-l-slate-300 border-t-2 border-t-transparent border-b-2 border-b-transparent"></div>
            </div>
          </div>
        </div>

        {/* Packet Details Table */}
        {step.packets.length > 0 && (
          <div className="mb-6">
            <h5 className="text-lg font-semibold text-slate-800 mb-3">Traffic Analysis</h5>
            <div className="overflow-x-auto">
              <table className="w-full border border-slate-200 rounded-lg">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700 border-b border-slate-200">
                      Packet
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700 border-b border-slate-200">
                      Source
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700 border-b border-slate-200">
                      Destination
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700 border-b border-slate-200">
                      Port/Protocol
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700 border-b border-slate-200">
                      Status
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700 border-b border-slate-200">
                      Reason
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {step.packets.map((packet, index) => (
                    <tr key={packet.id} className={index % 2 === 0 ? "bg-white" : "bg-slate-25"}>
                      <td className="px-4 py-3 text-sm text-slate-700 border-b border-slate-100">{packet.label}</td>
                      <td className="px-4 py-3 text-sm text-slate-700 border-b border-slate-100 font-mono">
                        {packet.source}
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-700 border-b border-slate-100 font-mono">
                        {packet.destination}
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-700 border-b border-slate-100">
                        {packet.protocol}/{packet.port}
                      </td>
                      <td className="px-4 py-3 text-sm border-b border-slate-100">
                        <StatusBadge status={packet.status} />
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-600 border-b border-slate-100">
                        {packet.reason || "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Controls */}
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <button
              onClick={prevStep}
              disabled={currentStep === 0}
              className="flex items-center gap-1 px-3 py-2 text-sm bg-slate-100 hover:bg-slate-200 disabled:bg-slate-50 disabled:text-slate-400 rounded-lg transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </button>
            <button
              onClick={nextStep}
              disabled={currentStep === firewallSteps.length - 1}
              className="flex items-center gap-1 px-3 py-2 text-sm bg-red-600 hover:bg-red-700 disabled:bg-slate-300 disabled:text-slate-500 text-white rounded-lg transition-colors"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleAutoPlay}
              className="flex items-center gap-1 px-3 py-2 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              {isAutoPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {isAutoPlaying ? "Pause" : "Auto Play"}
            </button>
            <button
              onClick={reset}
              className="flex items-center gap-1 px-3 py-2 text-sm bg-slate-600 hover:bg-slate-700 text-white rounded-lg transition-colors"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function PacketVisualization({ packet }: { packet: any }) {
  const getPacketColor = () => {
    switch (packet.status) {
      case "allowed":
        return "bg-green-100 border-green-400 text-green-700"
      case "blocked":
        return "bg-red-100 border-red-400 text-red-700"
      case "inspecting":
        return "bg-amber-100 border-amber-400 text-amber-700"
      default:
        return "bg-blue-100 border-blue-400 text-blue-700"
    }
  }

  const getStatusIcon = () => {
    switch (packet.status) {
      case "allowed":
        return <Check className="h-4 w-4 text-green-600" />
      case "blocked":
        return <X className="h-4 w-4 text-red-600" />
      case "inspecting":
        return <AlertTriangle className="h-4 w-4 text-amber-600" />
      default:
        return <div className="h-4 w-4 bg-blue-500 rounded-full animate-pulse" />
    }
  }

  return (
    <motion.div
      className={`rounded-lg border-2 p-3 min-w-[120px] ${getPacketColor()}`}
      animate={
        packet.status === "inspecting"
          ? {
              scale: [1, 1.05, 1],
              boxShadow: [
                "0 0 0 0 rgba(245, 158, 11, 0)",
                "0 0 0 8px rgba(245, 158, 11, 0.2)",
                "0 0 0 0 rgba(245, 158, 11, 0)",
              ],
            }
          : {}
      }
      transition={{
        duration: 1.5,
        repeat: packet.status === "inspecting" ? Number.POSITIVE_INFINITY : 0,
      }}
    >
      <div className="flex items-center gap-2 mb-1">
        {getStatusIcon()}
        <span className="text-sm font-semibold">{packet.label}</span>
      </div>
      <div className="text-xs opacity-75">
        <div>
          {packet.protocol}:{packet.port}
        </div>
        <div className="truncate">{packet.source}</div>
      </div>
    </motion.div>
  )
}

function StatusBadge({ status }: { status: string }) {
  const getStatusStyle = () => {
    switch (status) {
      case "allowed":
        return "bg-green-100 text-green-700 border-green-300"
      case "blocked":
        return "bg-red-100 text-red-700 border-red-300"
      case "inspecting":
        return "bg-amber-100 text-amber-700 border-amber-300"
      default:
        return "bg-blue-100 text-blue-700 border-blue-300"
    }
  }

  const getStatusIcon = () => {
    switch (status) {
      case "allowed":
        return <Check className="h-3 w-3" />
      case "blocked":
        return <X className="h-3 w-3" />
      case "inspecting":
        return <AlertTriangle className="h-3 w-3" />
      default:
        return <div className="h-3 w-3 bg-current rounded-full animate-pulse" />
    }
  }

  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full border ${getStatusStyle()}`}
    >
      {getStatusIcon()}
      {status.toUpperCase()}
    </span>
  )
}

function getPacketPosition(packet: any, index: number) {
  const baseTop = 120 + index * 60

  switch (packet.status) {
    case "pending":
      return `left-[180px] top-[${baseTop}px]`
    case "inspecting":
      return `left-1/2 top-[${baseTop}px] transform -translate-x-1/2`
    case "allowed":
      return `right-[180px] top-[${baseTop}px]`
    case "blocked":
      return `left-1/2 top-[${baseTop}px] transform -translate-x-1/2`
    default:
      return `left-[180px] top-[${baseTop}px]`
  }
}
