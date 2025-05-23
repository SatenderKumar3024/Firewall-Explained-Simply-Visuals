"use client"

import type React from "react"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Shield, RotateCcw, ChevronLeft, ChevronRight, AlertTriangle, Zap, Scan, Database } from "lucide-react"

interface ThreatScenario {
  id: string
  name: string
  icon: React.ReactNode
  description: string
  steps: Array<{
    id: number
    title: string
    description: string
    threats: Array<{
      id: string
      type: "attack" | "scan" | "malware" | "exfiltration"
      source: string
      target: string
      method: string
      status: "incoming" | "detected" | "blocked" | "analyzing"
      severity: "low" | "medium" | "high" | "critical"
      details: string
    }>
  }>
}

const threatScenarios: ThreatScenario[] = [
  {
    id: "ddos",
    name: "DDoS Attack",
    icon: <Zap className="h-6 w-6" />,
    description: "Distributed Denial of Service attack attempting to overwhelm the server",
    steps: [
      {
        id: 1,
        title: "Normal Traffic",
        description: "Server operating normally with regular user traffic",
        threats: [
          {
            id: "normal1",
            type: "attack",
            source: "192.168.1.100",
            target: "Web Server",
            method: "HTTPS Request",
            status: "incoming",
            severity: "low",
            details: "Legitimate user browsing website",
          },
        ],
      },
      {
        id: 2,
        title: "Attack Begins",
        description: "Botnet starts sending massive amounts of traffic",
        threats: [
          {
            id: "normal1",
            type: "attack",
            source: "192.168.1.100",
            target: "Web Server",
            method: "HTTPS Request",
            status: "incoming",
            severity: "low",
            details: "Legitimate user browsing website",
          },
          {
            id: "ddos1",
            type: "attack",
            source: "185.143.223.45",
            target: "Web Server",
            method: "HTTP Flood",
            status: "incoming",
            severity: "high",
            details: "Suspicious high-volume traffic from botnet",
          },
          {
            id: "ddos2",
            type: "attack",
            source: "198.51.100.42",
            target: "Web Server",
            method: "SYN Flood",
            status: "incoming",
            severity: "high",
            details: "TCP SYN flood attack detected",
          },
        ],
      },
      {
        id: 3,
        title: "Firewall Detection",
        description: "Firewall detects abnormal traffic patterns and rate limiting kicks in",
        threats: [
          {
            id: "normal1",
            type: "attack",
            source: "192.168.1.100",
            target: "Web Server",
            method: "HTTPS Request",
            status: "incoming",
            severity: "low",
            details: "Legitimate user browsing website",
          },
          {
            id: "ddos1",
            type: "attack",
            source: "185.143.223.45",
            target: "Web Server",
            method: "HTTP Flood",
            status: "detected",
            severity: "high",
            details: "Rate limit exceeded: 1000+ requests/second",
          },
          {
            id: "ddos2",
            type: "attack",
            source: "198.51.100.42",
            target: "Web Server",
            method: "SYN Flood",
            status: "detected",
            severity: "high",
            details: "Incomplete TCP connections detected",
          },
        ],
      },
      {
        id: 4,
        title: "Attack Mitigated",
        description: "Malicious traffic blocked, legitimate traffic continues",
        threats: [
          {
            id: "normal1",
            type: "attack",
            source: "192.168.1.100",
            target: "Web Server",
            method: "HTTPS Request",
            status: "incoming",
            severity: "low",
            details: "Legitimate user browsing website",
          },
          {
            id: "ddos1",
            type: "attack",
            source: "185.143.223.45",
            target: "Web Server",
            method: "HTTP Flood",
            status: "blocked",
            severity: "high",
            details: "IP blocked for 24 hours",
          },
          {
            id: "ddos2",
            type: "attack",
            source: "198.51.100.42",
            target: "Web Server",
            method: "SYN Flood",
            status: "blocked",
            severity: "high",
            details: "Connection attempts dropped",
          },
        ],
      },
    ],
  },
  {
    id: "malware",
    name: "Malware Infiltration",
    icon: <AlertTriangle className="h-6 w-6" />,
    description: "Malicious software attempting to infect the network",
    steps: [
      {
        id: 1,
        title: "Email Attachment",
        description: "User receives email with malicious attachment",
        threats: [
          {
            id: "email1",
            type: "malware",
            source: "mail.suspicious-domain.com",
            target: "User Workstation",
            method: "Email Attachment",
            status: "incoming",
            severity: "medium",
            details: "PDF attachment with embedded JavaScript",
          },
        ],
      },
      {
        id: 2,
        title: "Deep Inspection",
        description: "Firewall performs deep packet inspection on the attachment",
        threats: [
          {
            id: "email1",
            type: "malware",
            source: "mail.suspicious-domain.com",
            target: "User Workstation",
            method: "Email Attachment",
            status: "analyzing",
            severity: "medium",
            details: "Scanning for malware signatures...",
          },
        ],
      },
      {
        id: 3,
        title: "Malware Detected",
        description: "Malware signature found in attachment",
        threats: [
          {
            id: "email1",
            type: "malware",
            source: "mail.suspicious-domain.com",
            target: "User Workstation",
            method: "Email Attachment",
            status: "detected",
            severity: "critical",
            details: "Trojan.Win32.Agent detected in PDF",
          },
        ],
      },
      {
        id: 4,
        title: "Threat Neutralized",
        description: "Malicious attachment quarantined and blocked",
        threats: [
          {
            id: "email1",
            type: "malware",
            source: "mail.suspicious-domain.com",
            target: "User Workstation",
            method: "Email Attachment",
            status: "blocked",
            severity: "critical",
            details: "File quarantined, user notified",
          },
        ],
      },
    ],
  },
  {
    id: "portscan",
    name: "Port Scanning",
    icon: <Scan className="h-6 w-6" />,
    description: "Attacker scanning for open ports and vulnerabilities",
    steps: [
      {
        id: 1,
        title: "Reconnaissance Begins",
        description: "Attacker starts scanning for open ports",
        threats: [
          {
            id: "scan1",
            type: "scan",
            source: "203.0.113.50",
            target: "Network Infrastructure",
            method: "TCP Port Scan",
            status: "incoming",
            severity: "medium",
            details: "Scanning ports 1-1000",
          },
        ],
      },
      {
        id: 2,
        title: "Pattern Recognition",
        description: "Firewall detects systematic port scanning pattern",
        threats: [
          {
            id: "scan1",
            type: "scan",
            source: "203.0.113.50",
            target: "Network Infrastructure",
            method: "TCP Port Scan",
            status: "detected",
            severity: "high",
            details: "Sequential port scan detected: 50+ ports in 10 seconds",
          },
        ],
      },
      {
        id: 3,
        title: "Scan Blocked",
        description: "Source IP blocked to prevent further reconnaissance",
        threats: [
          {
            id: "scan1",
            type: "scan",
            source: "203.0.113.50",
            target: "Network Infrastructure",
            method: "TCP Port Scan",
            status: "blocked",
            severity: "high",
            details: "IP blacklisted, scan attempts dropped",
          },
        ],
      },
    ],
  },
  {
    id: "exfiltration",
    name: "Data Exfiltration",
    icon: <Database className="h-6 w-6" />,
    description: "Unauthorized attempt to steal sensitive data",
    steps: [
      {
        id: 1,
        title: "Suspicious Upload",
        description: "Large data transfer to external server detected",
        threats: [
          {
            id: "exfil1",
            type: "exfiltration",
            source: "Internal Database",
            target: "external-server.suspicious.com",
            method: "HTTPS Upload",
            status: "incoming",
            severity: "high",
            details: "50GB data transfer to unknown destination",
          },
        ],
      },
      {
        id: 2,
        title: "Anomaly Detection",
        description: "Firewall detects unusual outbound traffic pattern",
        threats: [
          {
            id: "exfil1",
            type: "exfiltration",
            source: "Internal Database",
            target: "external-server.suspicious.com",
            method: "HTTPS Upload",
            status: "detected",
            severity: "critical",
            details: "Data pattern matches customer database schema",
          },
        ],
      },
      {
        id: 3,
        title: "Transfer Blocked",
        description: "Data exfiltration attempt blocked and logged",
        threats: [
          {
            id: "exfil1",
            type: "exfiltration",
            source: "Internal Database",
            target: "external-server.suspicious.com",
            method: "HTTPS Upload",
            status: "blocked",
            severity: "critical",
            details: "Connection terminated, security team alerted",
          },
        ],
      },
    ],
  },
]

export function ThreatScenarios() {
  const [selectedScenario, setSelectedScenario] = useState(threatScenarios[0])
  const [currentStep, setCurrentStep] = useState(0)

  const nextStep = () => {
    if (currentStep < selectedScenario.steps.length - 1) {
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
  }

  const selectScenario = (scenario: ThreatScenario) => {
    setSelectedScenario(scenario)
    setCurrentStep(0)
  }

  const step = selectedScenario.steps[currentStep]

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-slate-200">
      {/* Scenario Selector */}
      <div className="bg-slate-50 p-4 border-b border-slate-200">
        <h3 className="text-lg font-semibold text-slate-800 mb-3">Threat Scenarios</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {threatScenarios.map((scenario) => (
            <button
              key={scenario.id}
              onClick={() => selectScenario(scenario)}
              className={`p-3 rounded-lg text-left transition-all ${
                selectedScenario.id === scenario.id
                  ? "bg-red-100 border-2 border-red-300 text-red-700"
                  : "bg-white border border-slate-200 hover:bg-slate-50 text-slate-700"
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <div className={selectedScenario.id === scenario.id ? "text-red-600" : "text-slate-500"}>
                  {scenario.icon}
                </div>
                <span className="font-medium text-sm">{scenario.name}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="p-6">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-xl font-semibold text-slate-800">{step.title}</h4>
            <span className="text-sm text-slate-600">
              Step {currentStep + 1} of {selectedScenario.steps.length}
            </span>
          </div>
          <p className="text-slate-600">{step.description}</p>
        </div>

        {/* Threat Visualization */}
        <div className="relative h-[300px] bg-slate-50 rounded-lg border border-slate-200 mb-6 overflow-hidden">
          {/* Network Components */}
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-blue-100 rounded-lg border-2 border-blue-300 p-3 w-28 h-28 flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl mb-1">🌐</div>
              <div className="text-xs font-semibold text-blue-700">INTERNET</div>
            </div>
          </div>

          <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-red-100 rounded-lg border-2 border-red-400 p-3 w-32 h-32 flex items-center justify-center">
            <div className="text-center">
              <Shield className="h-8 w-8 text-red-600 mx-auto mb-1" />
              <div className="text-xs font-semibold text-red-700">FIREWALL</div>
              <div className="text-xs text-red-600 mt-1">
                {step.threats.filter((t) => t.status === "blocked").length} Blocked
              </div>
            </div>
          </div>

          <div className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-green-100 rounded-lg border-2 border-green-300 p-3 w-28 h-28 flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl mb-1">🏢</div>
              <div className="text-xs font-semibold text-green-700">NETWORK</div>
            </div>
          </div>

          {/* Threat Indicators */}
          <AnimatePresence>
            {step.threats.map((threat, index) => (
              <motion.div
                key={threat.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className={`absolute ${getThreatPosition(threat, index)}`}
              >
                <ThreatIndicator threat={threat} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Threat Details Table */}
        <div className="mb-6">
          <h5 className="text-lg font-semibold text-slate-800 mb-3">Threat Analysis</h5>
          <div className="overflow-x-auto">
            <table className="w-full border border-slate-200 rounded-lg">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700 border-b border-slate-200">
                    Threat Type
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700 border-b border-slate-200">
                    Source
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700 border-b border-slate-200">
                    Target
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700 border-b border-slate-200">
                    Method
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700 border-b border-slate-200">
                    Severity
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700 border-b border-slate-200">
                    Status
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700 border-b border-slate-200">
                    Details
                  </th>
                </tr>
              </thead>
              <tbody>
                {step.threats.map((threat, index) => (
                  <tr key={threat.id} className={index % 2 === 0 ? "bg-white" : "bg-slate-25"}>
                    <td className="px-4 py-3 text-sm text-slate-700 border-b border-slate-100 capitalize">
                      {threat.type}
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-700 border-b border-slate-100 font-mono">
                      {threat.source}
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-700 border-b border-slate-100">{threat.target}</td>
                    <td className="px-4 py-3 text-sm text-slate-700 border-b border-slate-100">{threat.method}</td>
                    <td className="px-4 py-3 text-sm border-b border-slate-100">
                      <SeverityBadge severity={threat.severity} />
                    </td>
                    <td className="px-4 py-3 text-sm border-b border-slate-100">
                      <ThreatStatusBadge status={threat.status} />
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-600 border-b border-slate-100">{threat.details}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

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
              disabled={currentStep === selectedScenario.steps.length - 1}
              className="flex items-center gap-1 px-3 py-2 text-sm bg-red-600 hover:bg-red-700 disabled:bg-slate-300 disabled:text-slate-500 text-white rounded-lg transition-colors"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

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
  )
}

function ThreatIndicator({ threat }: { threat: any }) {
  const getThreatColor = () => {
    switch (threat.status) {
      case "blocked":
        return "bg-red-100 border-red-400 text-red-700"
      case "detected":
        return "bg-amber-100 border-amber-400 text-amber-700"
      case "analyzing":
        return "bg-blue-100 border-blue-400 text-blue-700"
      default:
        return "bg-slate-100 border-slate-400 text-slate-700"
    }
  }

  return (
    <motion.div
      className={`rounded-lg border-2 p-2 min-w-[100px] ${getThreatColor()}`}
      animate={
        threat.status === "analyzing"
          ? {
              scale: [1, 1.05, 1],
              boxShadow: [
                "0 0 0 0 rgba(59, 130, 246, 0)",
                "0 0 0 8px rgba(59, 130, 246, 0.2)",
                "0 0 0 0 rgba(59, 130, 246, 0)",
              ],
            }
          : threat.status === "detected"
            ? {
                scale: [1, 1.1, 1],
                boxShadow: [
                  "0 0 0 0 rgba(245, 158, 11, 0)",
                  "0 0 0 10px rgba(245, 158, 11, 0.3)",
                  "0 0 0 0 rgba(245, 158, 11, 0)",
                ],
              }
            : {}
      }
      transition={{
        duration: 1.5,
        repeat: threat.status === "analyzing" || threat.status === "detected" ? Number.POSITIVE_INFINITY : 0,
      }}
    >
      <div className="text-xs font-semibold mb-1">{threat.method}</div>
      <div className="text-xs opacity-75">{threat.type.toUpperCase()}</div>
    </motion.div>
  )
}

function SeverityBadge({ severity }: { severity: string }) {
  const getSeverityStyle = () => {
    switch (severity) {
      case "critical":
        return "bg-red-100 text-red-700 border-red-300"
      case "high":
        return "bg-orange-100 text-orange-700 border-orange-300"
      case "medium":
        return "bg-amber-100 text-amber-700 border-amber-300"
      case "low":
        return "bg-green-100 text-green-700 border-green-300"
      default:
        return "bg-slate-100 text-slate-700 border-slate-300"
    }
  }

  return (
    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${getSeverityStyle()}`}>
      {severity.toUpperCase()}
    </span>
  )
}

function ThreatStatusBadge({ status }: { status: string }) {
  const getStatusStyle = () => {
    switch (status) {
      case "blocked":
        return "bg-red-100 text-red-700 border-red-300"
      case "detected":
        return "bg-amber-100 text-amber-700 border-amber-300"
      case "analyzing":
        return "bg-blue-100 text-blue-700 border-blue-300"
      default:
        return "bg-slate-100 text-slate-700 border-slate-300"
    }
  }

  return (
    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${getStatusStyle()}`}>
      {status.toUpperCase()}
    </span>
  )
}

function getThreatPosition(threat: any, index: number) {
  const baseTop = 80 + index * 40

  switch (threat.status) {
    case "incoming":
      return `left-[120px] top-[${baseTop}px]`
    case "analyzing":
    case "detected":
      return `left-1/2 top-[${baseTop}px] transform -translate-x-1/2`
    case "blocked":
      return `left-1/2 top-[${baseTop}px] transform -translate-x-1/2`
    default:
      return `left-[120px] top-[${baseTop}px]`
  }
}
