"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Shield, Check, ChevronRight } from "lucide-react"

export function FirewallProcessHierarchy() {
  const [activeStep, setActiveStep] = useState<number | null>(null)

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-slate-200">
      <div className="p-4 border-b border-slate-200">
        <h3 className="text-xl font-semibold text-slate-800">How Firewalls Work: Step-by-Step</h3>
        <p className="text-sm text-slate-600 mt-1">
          Click on each step to see detailed information about the firewall process
        </p>
      </div>

      <div className="p-6">
        {/* Visual Process Flow */}
        <div className="relative mb-8">
          {/* Process Flow Line */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-200 -translate-y-1/2 z-0"></div>

          {/* Step Boxes */}
          <div className="relative z-10 flex justify-between">
            {/* Step 1: Traffic Arrives */}
            <div className="flex flex-col items-center">
              <button
                onClick={() => setActiveStep(activeStep === 1 ? null : 1)}
                className={`w-16 h-16 rounded-full flex items-center justify-center mb-2 transition-all ${
                  activeStep === 1
                    ? "bg-red-600 text-white shadow-lg shadow-red-200"
                    : "bg-white text-slate-700 border-2 border-slate-200 hover:border-red-300"
                }`}
              >
                <div className="text-center">
                  <div className="font-bold text-lg">1</div>
                </div>
              </button>
              <div className="text-center">
                <div className={`font-medium text-sm ${activeStep === 1 ? "text-red-600" : "text-slate-700"}`}>
                  Traffic Arrives
                </div>
                <div className="text-xs text-slate-500 mt-1 max-w-[100px]">Packets reach the firewall</div>
              </div>
            </div>

            {/* Arrow 1 */}
            <div className="flex items-center mt-8">
              <ChevronRight className="h-5 w-5 text-slate-400" />
            </div>

            {/* Step 2: Rule Check */}
            <div className="flex flex-col items-center">
              <button
                onClick={() => setActiveStep(activeStep === 2 ? null : 2)}
                className={`w-16 h-16 rounded-full flex items-center justify-center mb-2 transition-all ${
                  activeStep === 2
                    ? "bg-amber-500 text-white shadow-lg shadow-amber-200"
                    : "bg-white text-slate-700 border-2 border-slate-200 hover:border-amber-300"
                }`}
              >
                <div className="text-center">
                  <div className="font-bold text-lg">2</div>
                </div>
              </button>
              <div className="text-center">
                <div className={`font-medium text-sm ${activeStep === 2 ? "text-amber-600" : "text-slate-700"}`}>
                  Rule Check
                </div>
                <div className="text-xs text-slate-500 mt-1 max-w-[100px]">Firewall checks security rules</div>
              </div>
            </div>

            {/* Arrow 2 */}
            <div className="flex items-center mt-8">
              <ChevronRight className="h-5 w-5 text-slate-400" />
            </div>

            {/* Step 3: Decision */}
            <div className="flex flex-col items-center">
              <button
                onClick={() => setActiveStep(activeStep === 3 ? null : 3)}
                className={`w-16 h-16 rounded-full flex items-center justify-center mb-2 transition-all ${
                  activeStep === 3
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                    : "bg-white text-slate-700 border-2 border-slate-200 hover:border-blue-300"
                }`}
              >
                <div className="text-center">
                  <div className="font-bold text-lg">3</div>
                </div>
              </button>
              <div className="text-center">
                <div className={`font-medium text-sm ${activeStep === 3 ? "text-blue-600" : "text-slate-700"}`}>
                  Decision
                </div>
                <div className="text-xs text-slate-500 mt-1 max-w-[100px]">Allow or block the traffic</div>
              </div>
            </div>

            {/* Arrow 3 */}
            <div className="flex items-center mt-8">
              <ChevronRight className="h-5 w-5 text-slate-400" />
            </div>

            {/* Step 4: Action */}
            <div className="flex flex-col items-center">
              <button
                onClick={() => setActiveStep(activeStep === 4 ? null : 4)}
                className={`w-16 h-16 rounded-full flex items-center justify-center mb-2 transition-all ${
                  activeStep === 4
                    ? "bg-green-600 text-white shadow-lg shadow-green-200"
                    : "bg-white text-slate-700 border-2 border-slate-200 hover:border-green-300"
                }`}
              >
                <div className="text-center">
                  <div className="font-bold text-lg">4</div>
                </div>
              </button>
              <div className="text-center">
                <div className={`font-medium text-sm ${activeStep === 4 ? "text-green-600" : "text-slate-700"}`}>
                  Action
                </div>
                <div className="text-xs text-slate-500 mt-1 max-w-[100px]">Execute decision & log event</div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Step Information */}
        <AnimatePresence mode="wait">
          {activeStep === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-slate-50 rounded-xl p-6 border border-slate-200"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center font-bold text-lg">
                  1
                </div>
                <h3 className="text-xl font-semibold text-slate-800">Traffic Arrives</h3>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-slate-700 mb-2">What Happens:</h4>
                  <ul className="space-y-2 text-sm text-slate-600">
                    <li className="flex items-start gap-2">
                      <div className="mt-1 text-red-600 flex-shrink-0">•</div>
                      <span>
                        Network packets arrive at the firewall from various sources (internet, local network, etc.)
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="mt-1 text-red-600 flex-shrink-0">•</div>
                      <span>
                        Each packet contains header information: source IP, destination IP, port numbers, protocol type
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="mt-1 text-red-600 flex-shrink-0">•</div>
                      <span>
                        The firewall captures these packets before they reach their intended destination for inspection
                      </span>
                    </li>
                  </ul>

                  <h4 className="font-medium text-slate-700 mt-4 mb-2">Technical Details:</h4>
                  <div className="bg-white p-3 rounded-lg border border-slate-200 text-sm">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="text-slate-500">Source IP:</div>
                      <div className="font-mono text-slate-700">203.0.113.42</div>
                      <div className="text-slate-500">Destination IP:</div>
                      <div className="font-mono text-slate-700">192.168.1.10</div>
                      <div className="text-slate-500">Protocol:</div>
                      <div className="font-mono text-slate-700">TCP</div>
                      <div className="text-slate-500">Port:</div>
                      <div className="font-mono text-slate-700">443 (HTTPS)</div>
                    </div>
                  </div>
                </div>

                <div className="relative h-[200px] bg-white rounded-lg border border-slate-200 overflow-hidden">
                  {/* Internet */}
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-blue-100 rounded-lg p-2 w-20 h-20 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-xl mb-1">🌐</div>
                      <div className="text-xs font-medium text-blue-700">INTERNET</div>
                    </div>
                  </div>

                  {/* Firewall */}
                  <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-red-100 rounded-lg border-2 border-red-400 p-2 w-24 h-24 flex items-center justify-center">
                    <div className="text-center">
                      <Shield className="h-6 w-6 text-red-600 mx-auto mb-1" />
                      <div className="text-xs font-medium text-red-700">FIREWALL</div>
                    </div>
                  </div>

                  {/* Network */}
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-green-100 rounded-lg p-2 w-20 h-20 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-xl mb-1">🏠</div>
                      <div className="text-xs font-medium text-green-700">NETWORK</div>
                    </div>
                  </div>

                  {/* Packet Animation */}
                  <motion.div
                    className="absolute left-[60px] top-1/2 transform -translate-y-1/2 bg-blue-200 rounded-md border border-blue-400 px-2 py-1 text-xs"
                    animate={{
                      x: [0, 60, 60],
                      opacity: [0, 1, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Number.POSITIVE_INFINITY,
                      repeatDelay: 1,
                    }}
                  >
                    TCP:443
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}

          {activeStep === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-slate-50 rounded-xl p-6 border border-slate-200"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-amber-500 text-white flex items-center justify-center font-bold text-lg">
                  2
                </div>
                <h3 className="text-xl font-semibold text-slate-800">Rule Check</h3>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-slate-700 mb-2">What Happens:</h4>
                  <ul className="space-y-2 text-sm text-slate-600">
                    <li className="flex items-start gap-2">
                      <div className="mt-1 text-amber-600 flex-shrink-0">•</div>
                      <span>
                        The firewall compares packet information against its ruleset (security policies configured by
                        administrators)
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="mt-1 text-amber-600 flex-shrink-0">•</div>
                      <span>
                        Rules are checked in order of priority until a matching rule is found (first match principle)
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="mt-1 text-amber-600 flex-shrink-0">•</div>
                      <span>
                        Advanced firewalls may also check application layer data, perform deep packet inspection, or
                        consult threat intelligence
                      </span>
                    </li>
                  </ul>

                  <h4 className="font-medium text-slate-700 mt-4 mb-2">Firewall Rules:</h4>
                  <div className="bg-white p-3 rounded-lg border border-slate-200 text-sm">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="border-b border-slate-100">
                          <th className="pb-2 font-medium text-slate-600">Rule</th>
                          <th className="pb-2 font-medium text-slate-600">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-slate-100">
                          <td className="py-2 font-mono text-xs">ALLOW TCP 443 (HTTPS)</td>
                          <td className="py-2">
                            <span className="text-green-600 text-xs font-medium">ALLOW</span>
                          </td>
                        </tr>
                        <tr className="border-b border-slate-100">
                          <td className="py-2 font-mono text-xs">ALLOW TCP 80 (HTTP)</td>
                          <td className="py-2">
                            <span className="text-green-600 text-xs font-medium">ALLOW</span>
                          </td>
                        </tr>
                        <tr>
                          <td className="py-2 font-mono text-xs">DENY ALL OTHER</td>
                          <td className="py-2">
                            <span className="text-red-600 text-xs font-medium">DENY</span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="relative h-[200px] bg-white rounded-lg border border-slate-200 overflow-hidden">
                  {/* Firewall with Rules */}
                  <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-amber-100 rounded-lg border-2 border-amber-400 p-3 w-32 h-32 flex items-center justify-center">
                    <div className="text-center">
                      <Shield className="h-6 w-6 text-amber-600 mx-auto mb-1" />
                      <div className="text-xs font-medium text-amber-700">RULE CHECK</div>
                      <div className="mt-2 text-[10px] bg-white rounded px-1 py-0.5 border border-amber-300">
                        <div className="text-green-600">✓ TCP 443</div>
                        <div className="text-green-600">✓ TCP 80</div>
                        <div className="text-red-600">✗ ALL OTHER</div>
                      </div>
                    </div>
                  </div>

                  {/* Packet being checked */}
                  <motion.div
                    className="absolute left-1/3 top-1/2 transform -translate-y-1/2 bg-blue-200 rounded-md border border-blue-400 px-2 py-1 text-xs"
                    animate={{
                      scale: [1, 1.1, 1],
                      boxShadow: [
                        "0 0 0 0 rgba(245, 158, 11, 0)",
                        "0 0 0 8px rgba(245, 158, 11, 0.2)",
                        "0 0 0 0 rgba(245, 158, 11, 0)",
                      ],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Number.POSITIVE_INFINITY,
                    }}
                  >
                    TCP:443
                  </motion.div>

                  {/* Rule match indicator */}
                  <motion.div
                    className="absolute left-1/2 top-1/4 transform -translate-x-1/2 text-xs font-bold text-amber-600"
                    animate={{
                      opacity: [0, 1, 0],
                      y: [-5, -10, -5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Number.POSITIVE_INFINITY,
                      repeatDelay: 1,
                    }}
                  >
                    CHECKING RULES...
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}

          {activeStep === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-slate-50 rounded-xl p-6 border border-slate-200"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg">
                  3
                </div>
                <h3 className="text-xl font-semibold text-slate-800">Decision</h3>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-slate-700 mb-2">What Happens:</h4>
                  <ul className="space-y-2 text-sm text-slate-600">
                    <li className="flex items-start gap-2">
                      <div className="mt-1 text-blue-600 flex-shrink-0">•</div>
                      <span>
                        Based on the rule check, the firewall makes a decision: ALLOW, DENY, or sometimes DROP
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="mt-1 text-blue-600 flex-shrink-0">•</div>
                      <span>ALLOW: Traffic is permitted to continue to its destination</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="mt-1 text-blue-600 flex-shrink-0">•</div>
                      <span>DENY: Traffic is blocked and a rejection message is sent back to the source</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="mt-1 text-blue-600 flex-shrink-0">•</div>
                      <span>DROP: Traffic is silently discarded with no notification (stealthier)</span>
                    </li>
                  </ul>

                  <h4 className="font-medium text-slate-700 mt-4 mb-2">Decision Factors:</h4>
                  <div className="bg-white p-3 rounded-lg border border-slate-200 text-sm">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-600">Rule Match:</span>
                        <span className="text-green-600 font-medium">ALLOW TCP 443</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-600">Traffic Type:</span>
                        <span className="text-slate-700">HTTPS (Encrypted Web)</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-600">Final Decision:</span>
                        <span className="text-green-600 font-medium">ALLOW</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative h-[200px] bg-white rounded-lg border border-slate-200 overflow-hidden">
                  {/* Firewall with Decision */}
                  <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-blue-100 rounded-lg border-2 border-blue-400 p-3 w-32 h-32 flex items-center justify-center">
                    <div className="text-center">
                      <Shield className="h-6 w-6 text-blue-600 mx-auto mb-1" />
                      <div className="text-xs font-medium text-blue-700">DECISION</div>
                      <div className="mt-2 text-xs bg-white rounded px-2 py-1 border border-blue-300">
                        <div className="text-green-600 font-medium">ALLOW</div>
                        <div className="text-[10px] text-slate-500">TCP 443 (HTTPS)</div>
                      </div>
                    </div>
                  </div>

                  {/* Decision Animation */}
                  <motion.div
                    className="absolute left-1/2 top-1/4 transform -translate-x-1/2 text-sm font-bold text-green-600 bg-white px-3 py-1 rounded-full border border-green-300"
                    animate={{
                      opacity: [0, 1, 1, 0],
                      y: [-5, -15, -15, -25],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Number.POSITIVE_INFINITY,
                      repeatDelay: 1,
                    }}
                  >
                    TRAFFIC ALLOWED
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}

          {activeStep === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-slate-50 rounded-xl p-6 border border-slate-200"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center font-bold text-lg">
                  4
                </div>
                <h3 className="text-xl font-semibold text-slate-800">Action & Logging</h3>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-slate-700 mb-2">What Happens:</h4>
                  <ul className="space-y-2 text-sm text-slate-600">
                    <li className="flex items-start gap-2">
                      <div className="mt-1 text-green-600 flex-shrink-0">•</div>
                      <span>The firewall executes the decision (allow or block) and forwards allowed traffic</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="mt-1 text-green-600 flex-shrink-0">•</div>
                      <span>The event is logged for security auditing, compliance, and troubleshooting purposes</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="mt-1 text-green-600 flex-shrink-0">•</div>
                      <span>
                        For allowed traffic, the packet continues to its destination; for blocked traffic, it's dropped
                        or rejected
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="mt-1 text-green-600 flex-shrink-0">•</div>
                      <span>
                        Some firewalls may trigger alerts for suspicious activity or repeated blocked attempts
                      </span>
                    </li>
                  </ul>

                  <h4 className="font-medium text-slate-700 mt-4 mb-2">Log Entry:</h4>
                  <div className="bg-white p-3 rounded-lg border border-slate-200 text-sm font-mono text-xs overflow-x-auto">
                    <div className="text-green-600">
                      [2025-05-22 23:15:10] ALLOW TCP 203.0.113.42:51234 → 192.168.1.10:443 (HTTPS)
                    </div>
                  </div>
                </div>

                <div className="relative h-[200px] bg-white rounded-lg border border-slate-200 overflow-hidden">
                  {/* Internet */}
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-blue-100 rounded-lg p-2 w-20 h-20 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-xl mb-1">🌐</div>
                      <div className="text-xs font-medium text-blue-700">INTERNET</div>
                    </div>
                  </div>

                  {/* Firewall */}
                  <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-green-100 rounded-lg border-2 border-green-400 p-2 w-24 h-24 flex items-center justify-center">
                    <div className="text-center">
                      <Shield className="h-6 w-6 text-green-600 mx-auto mb-1" />
                      <div className="text-xs font-medium text-green-700">FIREWALL</div>
                    </div>
                  </div>

                  {/* Network */}
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-green-100 rounded-lg p-2 w-20 h-20 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-xl mb-1">🏠</div>
                      <div className="text-xs font-medium text-green-700">NETWORK</div>
                    </div>
                  </div>

                  {/* Packet Animation */}
                  <motion.div
                    className="absolute left-[120px] top-1/2 transform -translate-y-1/2 bg-green-200 rounded-md border border-green-400 px-2 py-1 text-xs"
                    animate={{
                      x: [0, 120, 240],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Number.POSITIVE_INFINITY,
                      repeatDelay: 1,
                    }}
                  >
                    <div className="flex items-center gap-1">
                      <Check className="h-3 w-3 text-green-600" />
                      <span>TCP:443</span>
                    </div>
                  </motion.div>

                  {/* Log Animation */}
                  <motion.div
                    className="absolute left-1/2 bottom-4 transform -translate-x-1/2 bg-white rounded border border-green-300 text-[10px] p-1 w-32"
                    animate={{
                      opacity: [0, 1, 1, 0],
                      y: [10, 0, 0, -10],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Number.POSITIVE_INFINITY,
                      repeatDelay: 1,
                    }}
                  >
                    <div className="font-medium text-green-700 text-center mb-1">Log Entry Created</div>
                    <div className="bg-green-50 p-1 rounded text-green-600 truncate">ALLOW TCP 203.0.113.42:51234</div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}

          {activeStep === null && (
            <motion.div
              key="default"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-slate-50 rounded-xl p-6 border border-slate-200 text-center"
            >
              <div className="flex items-center justify-center mb-4">
                <Shield className="h-12 w-12 text-slate-400" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2">How Firewalls Process Traffic</h3>
              <p className="text-slate-600 mb-4">
                Click on any step above to see detailed information about how firewalls process and filter network
                traffic.
              </p>
              <div className="flex justify-center">
                <button
                  onClick={() => setActiveStep(1)}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  Start from Step 1
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
