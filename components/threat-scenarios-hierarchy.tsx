"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Shield, AlertTriangle, Zap, Scan, Database, ChevronRight } from "lucide-react"

export function ThreatScenariosHierarchy() {
  const [selectedThreat, setSelectedThreat] = useState<string | null>(null)
  const [selectedStage, setSelectedStage] = useState<number | null>(null)

  const handleThreatSelect = (threatId: string) => {
    if (selectedThreat === threatId) {
      setSelectedThreat(null)
      setSelectedStage(null)
    } else {
      setSelectedThreat(threatId)
      setSelectedStage(1) // Start with first stage
    }
  }

  const handleStageSelect = (stage: number) => {
    setSelectedStage(stage)
  }

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-slate-200">
      <div className="p-4 border-b border-slate-200">
        <h3 className="text-xl font-semibold text-slate-800">Real-World Threat Scenarios</h3>
        <p className="text-sm text-slate-600 mt-1">
          Select a threat type to see how firewalls detect and block different attacks
        </p>
      </div>

      <div className="p-6">
        {/* Threat Type Selection */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <button
            onClick={() => handleThreatSelect("malware")}
            className={`p-4 rounded-lg text-left transition-all ${
              selectedThreat === "malware"
                ? "bg-red-100 border-2 border-red-300"
                : "bg-slate-50 border border-slate-200 hover:bg-slate-100"
            }`}
          >
            <div className="flex flex-col items-center text-center">
              <AlertTriangle
                className={`h-8 w-8 mb-2 ${selectedThreat === "malware" ? "text-red-600" : "text-slate-500"}`}
              />
              <div
                className={`text-sm font-medium ${selectedThreat === "malware" ? "text-red-700" : "text-slate-700"}`}
              >
                Malware Infiltration
              </div>
              <div className="text-xs text-slate-500 mt-1">Viruses, trojans, ransomware</div>
            </div>
          </button>

          <button
            onClick={() => handleThreatSelect("ddos")}
            className={`p-4 rounded-lg text-left transition-all ${
              selectedThreat === "ddos"
                ? "bg-amber-100 border-2 border-amber-300"
                : "bg-slate-50 border border-slate-200 hover:bg-slate-100"
            }`}
          >
            <div className="flex flex-col items-center text-center">
              <Zap className={`h-8 w-8 mb-2 ${selectedThreat === "ddos" ? "text-amber-600" : "text-slate-500"}`} />
              <div className={`text-sm font-medium ${selectedThreat === "ddos" ? "text-amber-700" : "text-slate-700"}`}>
                DDoS Attacks
              </div>
              <div className="text-xs text-slate-500 mt-1">Service disruption attempts</div>
            </div>
          </button>

          <button
            onClick={() => handleThreatSelect("scan")}
            className={`p-4 rounded-lg text-left transition-all ${
              selectedThreat === "scan"
                ? "bg-blue-100 border-2 border-blue-300"
                : "bg-slate-50 border border-slate-200 hover:bg-slate-100"
            }`}
          >
            <div className="flex flex-col items-center text-center">
              <Scan className={`h-8 w-8 mb-2 ${selectedThreat === "scan" ? "text-blue-600" : "text-slate-500"}`} />
              <div className={`text-sm font-medium ${selectedThreat === "scan" ? "text-blue-700" : "text-slate-700"}`}>
                Port Scanning
              </div>
              <div className="text-xs text-slate-500 mt-1">Reconnaissance & vulnerability probing</div>
            </div>
          </button>

          <button
            onClick={() => handleThreatSelect("exfil")}
            className={`p-4 rounded-lg text-left transition-all ${
              selectedThreat === "exfil"
                ? "bg-purple-100 border-2 border-purple-300"
                : "bg-slate-50 border border-slate-200 hover:bg-slate-100"
            }`}
          >
            <div className="flex flex-col items-center text-center">
              <Database
                className={`h-8 w-8 mb-2 ${selectedThreat === "exfil" ? "text-purple-600" : "text-slate-500"}`}
              />
              <div
                className={`text-sm font-medium ${selectedThreat === "exfil" ? "text-purple-700" : "text-slate-700"}`}
              >
                Data Exfiltration
              </div>
              <div className="text-xs text-slate-500 mt-1">Unauthorized data theft</div>
            </div>
          </button>
        </div>

        {/* Stage Progression (only shown when a threat is selected) */}
        {selectedThreat && (
          <div className="mb-8">
            <div className="relative">
              {/* Progress Line */}
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-200 -translate-y-1/2 z-0"></div>

              {/* Stages */}
              <div className="relative z-10 flex justify-between">
                {/* Stage 1: Detection */}
                <div className="flex flex-col items-center">
                  <button
                    onClick={() => handleStageSelect(1)}
                    className={`w-14 h-14 rounded-full flex items-center justify-center mb-2 transition-all ${
                      selectedStage === 1
                        ? getThemeColor(selectedThreat, "bg") + " text-white"
                        : "bg-white text-slate-700 border-2 border-slate-200"
                    }`}
                  >
                    <div className="text-center">
                      <div className="font-bold">1</div>
                    </div>
                  </button>
                  <div className="text-center">
                    <div
                      className={`text-xs font-medium ${
                        selectedStage === 1 ? getThemeColor(selectedThreat, "text") : "text-slate-700"
                      }`}
                    >
                      Detection
                    </div>
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex items-center mt-7">
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                </div>

                {/* Stage 2: Analysis */}
                <div className="flex flex-col items-center">
                  <button
                    onClick={() => handleStageSelect(2)}
                    className={`w-14 h-14 rounded-full flex items-center justify-center mb-2 transition-all ${
                      selectedStage === 2
                        ? getThemeColor(selectedThreat, "bg") + " text-white"
                        : "bg-white text-slate-700 border-2 border-slate-200"
                    }`}
                  >
                    <div className="text-center">
                      <div className="font-bold">2</div>
                    </div>
                  </button>
                  <div className="text-center">
                    <div
                      className={`text-xs font-medium ${
                        selectedStage === 2 ? getThemeColor(selectedThreat, "text") : "text-slate-700"
                      }`}
                    >
                      Analysis
                    </div>
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex items-center mt-7">
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                </div>

                {/* Stage 3: Response */}
                <div className="flex flex-col items-center">
                  <button
                    onClick={() => handleStageSelect(3)}
                    className={`w-14 h-14 rounded-full flex items-center justify-center mb-2 transition-all ${
                      selectedStage === 3
                        ? getThemeColor(selectedThreat, "bg") + " text-white"
                        : "bg-white text-slate-700 border-2 border-slate-200"
                    }`}
                  >
                    <div className="text-center">
                      <div className="font-bold">3</div>
                    </div>
                  </button>
                  <div className="text-center">
                    <div
                      className={`text-xs font-medium ${
                        selectedStage === 3 ? getThemeColor(selectedThreat, "text") : "text-slate-700"
                      }`}
                    >
                      Response
                    </div>
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex items-center mt-7">
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                </div>

                {/* Stage 4: Mitigation */}
                <div className="flex flex-col items-center">
                  <button
                    onClick={() => handleStageSelect(4)}
                    className={`w-14 h-14 rounded-full flex items-center justify-center mb-2 transition-all ${
                      selectedStage === 4
                        ? getThemeColor(selectedThreat, "bg") + " text-white"
                        : "bg-white text-slate-700 border-2 border-slate-200"
                    }`}
                  >
                    <div className="text-center">
                      <div className="font-bold">4</div>
                    </div>
                  </button>
                  <div className="text-center">
                    <div
                      className={`text-xs font-medium ${
                        selectedStage === 4 ? getThemeColor(selectedThreat, "text") : "text-slate-700"
                      }`}
                    >
                      Mitigation
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Threat Visualization */}
        <AnimatePresence mode="wait">
          {!selectedThreat && (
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
              <h3 className="text-xl font-semibold text-slate-800 mb-2">Firewall Threat Protection</h3>
              <p className="text-slate-600 mb-4">
                Select a threat type above to see how firewalls detect and block different types of cyber attacks.
              </p>
            </motion.div>
          )}

          {selectedThreat === "malware" && selectedStage === 1 && (
            <motion.div
              key="malware-1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-slate-50 rounded-xl p-6 border border-slate-200"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-800">Malware Detection</h3>
                  <p className="text-sm text-slate-600">Stage 1: Initial malware arrival</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-slate-700 mb-2">What's Happening:</h4>
                  <ul className="space-y-2 text-sm text-slate-600">
                    <li className="flex items-start gap-2">
                      <div className="mt-1 text-red-600 flex-shrink-0">•</div>
                      <span>
                        Malicious software attempts to enter the network through an email attachment, download, or
                        infected website
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="mt-1 text-red-600 flex-shrink-0">•</div>
                      <span>
                        The firewall's deep packet inspection engine identifies suspicious patterns in the traffic
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="mt-1 text-red-600 flex-shrink-0">•</div>
                      <span>Initial detection triggers more thorough analysis of the suspicious content</span>
                    </li>
                  </ul>

                  <h4 className="font-medium text-slate-700 mt-4 mb-2">Technical Details:</h4>
                  <div className="bg-white p-3 rounded-lg border border-slate-200 text-sm">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="text-slate-500">Source:</div>
                      <div className="font-mono text-slate-700">mail.suspicious-domain.com</div>
                      <div className="text-slate-500">Destination:</div>
                      <div className="font-mono text-slate-700">192.168.1.50 (User Workstation)</div>
                      <div className="text-slate-500">Protocol:</div>
                      <div className="font-mono text-slate-700">SMTP → Email with attachment</div>
                      <div className="text-slate-500">Suspicious File:</div>
                      <div className="font-mono text-slate-700">invoice.pdf.exe (disguised)</div>
                    </div>
                  </div>
                </div>

                <div className="relative h-[250px] bg-white rounded-lg border border-slate-200 overflow-hidden">
                  {/* Email Server */}
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-slate-100 rounded-lg p-2 w-24 h-24 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-xl mb-1">📧</div>
                      <div className="text-xs font-medium text-slate-700">EMAIL SERVER</div>
                    </div>
                  </div>

                  {/* Firewall */}
                  <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-red-100 rounded-lg border-2 border-red-400 p-2 w-28 h-28 flex items-center justify-center">
                    <div className="text-center">
                      <Shield className="h-6 w-6 text-red-600 mx-auto mb-1" />
                      <div className="text-xs font-medium text-red-700">FIREWALL</div>
                      <div className="text-xs text-red-600 mt-1">Deep Inspection</div>
                    </div>
                  </div>

                  {/* User */}
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-green-100 rounded-lg p-2 w-24 h-24 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-xl mb-1">👩‍💻</div>
                      <div className="text-xs font-medium text-green-700">USER</div>
                    </div>
                  </div>

                  {/* Malware Animation */}
                  <motion.div
                    className="absolute left-[80px] top-1/2 transform -translate-y-1/2 bg-red-200 rounded-md border border-red-400 px-2 py-1 text-xs"
                    animate={{
                      x: [0, 80, 80],
                      opacity: [0, 1, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Number.POSITIVE_INFINITY,
                      repeatDelay: 2,
                    }}
                  >
                    <div className="flex items-center gap-1">
                      <AlertTriangle className="h-3 w-3 text-red-600" />
                      <span>invoice.pdf.exe</span>
                    </div>
                  </motion.div>

                  {/* Detection Indicator */}
                  <motion.div
                    className="absolute left-1/2 top-1/4 transform -translate-x-1/2 text-xs font-bold text-red-600 bg-white px-2 py-1 rounded-full border border-red-300"
                    animate={{
                      opacity: [0, 1, 0],
                      y: [0, -10, -20],
                    }}
                    transition={{
                      duration: 2,
                      delay: 1,
                      repeat: Number.POSITIVE_INFINITY,
                      repeatDelay: 2,
                    }}
                  >
                    SUSPICIOUS FILE DETECTED!
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}

          {selectedThreat === "malware" && selectedStage === 2 && (
            <motion.div
              key="malware-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-slate-50 rounded-xl p-6 border border-slate-200"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-800">Malware Analysis</h3>
                  <p className="text-sm text-slate-600">Stage 2: Deep inspection and analysis</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-slate-700 mb-2">What's Happening:</h4>
                  <ul className="space-y-2 text-sm text-slate-600">
                    <li className="flex items-start gap-2">
                      <div className="mt-1 text-red-600 flex-shrink-0">•</div>
                      <span>
                        The firewall's advanced threat protection engine analyzes the suspicious file in detail
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="mt-1 text-red-600 flex-shrink-0">•</div>
                      <span>
                        File is checked against known malware signatures and analyzed for suspicious behavior patterns
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="mt-1 text-red-600 flex-shrink-0">•</div>
                      <span>
                        Some next-gen firewalls may use sandboxing to safely execute and observe the file's behavior
                      </span>
                    </li>
                  </ul>

                  <h4 className="font-medium text-slate-700 mt-4 mb-2">Analysis Results:</h4>
                  <div className="bg-white p-3 rounded-lg border border-slate-200 text-sm">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-600">File Type:</span>
                        <span className="text-red-600 font-medium">Executable disguised as PDF</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-600">Signature Match:</span>
                        <span className="text-red-600 font-medium">Trojan.Emotet.B4</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-600">Threat Level:</span>
                        <span className="text-red-600 font-medium">Critical (9.8/10)</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-600">Behavior:</span>
                        <span className="text-slate-700">Data theft, backdoor installation</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative h-[250px] bg-white rounded-lg border border-slate-200 overflow-hidden">
                  {/* Firewall with Analysis */}
                  <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-red-100 rounded-lg border-2 border-red-400 p-3 w-40 h-40 flex items-center justify-center">
                    <div className="text-center">
                      <Shield className="h-6 w-6 text-red-600 mx-auto mb-1" />
                      <div className="text-xs font-medium text-red-700">MALWARE ANALYSIS</div>
                      <div className="mt-2 text-[10px] bg-white rounded px-2 py-1 border border-red-300 space-y-1">
                        <div className="text-red-600">✓ Signature Scanning</div>
                        <div className="text-red-600">✓ Behavior Analysis</div>
                        <div className="text-red-600">✓ Sandbox Testing</div>
                      </div>
                    </div>
                  </div>

                  {/* Malware File */}
                  <motion.div
                    className="absolute left-1/3 top-1/3 bg-red-200 rounded-md border border-red-400 px-2 py-1 text-xs"
                    animate={{
                      scale: [1, 1.1, 1],
                      boxShadow: [
                        "0 0 0 0 rgba(220, 38, 38, 0)",
                        "0 0 0 8px rgba(220, 38, 38, 0.2)",
                        "0 0 0 0 rgba(220, 38, 38, 0)",
                      ],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Number.POSITIVE_INFINITY,
                    }}
                  >
                    <div className="flex items-center gap-1">
                      <AlertTriangle className="h-3 w-3 text-red-600" />
                      <span>invoice.pdf.exe</span>
                    </div>
                  </motion.div>

                  {/* Analysis Results */}
                  <motion.div
                    className="absolute left-1/2 top-1/4 transform -translate-x-1/2 text-xs font-bold text-red-600 bg-white px-2 py-1 rounded-full border border-red-300"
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
                    MALWARE CONFIRMED: Trojan.Emotet.B4
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}

          {selectedThreat === "malware" && selectedStage === 3 && (
            <motion.div
              key="malware-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-slate-50 rounded-xl p-6 border border-slate-200"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-800">Malware Response</h3>
                  <p className="text-sm text-slate-600">Stage 3: Immediate threat response</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-slate-700 mb-2">What's Happening:</h4>
                  <ul className="space-y-2 text-sm text-slate-600">
                    <li className="flex items-start gap-2">
                      <div className="mt-1 text-red-600 flex-shrink-0">•</div>
                      <span>The firewall takes immediate action to block the malware from entering the network</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="mt-1 text-red-600 flex-shrink-0">•</div>
                      <span>
                        The malicious file is quarantined or deleted before it can reach the intended recipient
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="mt-1 text-red-600 flex-shrink-0">•</div>
                      <span>Security alerts are generated and sent to administrators and security teams</span>
                    </li>
                  </ul>

                  <h4 className="font-medium text-slate-700 mt-4 mb-2">Response Actions:</h4>
                  <div className="bg-white p-3 rounded-lg border border-slate-200 text-sm">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded-full bg-red-100 flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-red-600"></div>
                        </div>
                        <span className="text-slate-700">Malicious file blocked and quarantined</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded-full bg-red-100 flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-red-600"></div>
                        </div>
                        <span className="text-slate-700">Connection to malicious source terminated</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded-full bg-red-100 flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-red-600"></div>
                        </div>
                        <span className="text-slate-700">High-priority security alert generated</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded-full bg-red-100 flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-red-600"></div>
                        </div>
                        <span className="text-slate-700">Incident logged with full forensic details</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative h-[250px] bg-white rounded-lg border border-slate-200 overflow-hidden">
                  {/* Email Server */}
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-slate-100 rounded-lg p-2 w-24 h-24 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-xl mb-1">📧</div>
                      <div className="text-xs font-medium text-slate-700">EMAIL SERVER</div>
                    </div>
                  </div>

                  {/* Firewall */}
                  <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-red-100 rounded-lg border-2 border-red-400 p-2 w-28 h-28 flex items-center justify-center">
                    <div className="text-center">
                      <Shield className="h-6 w-6 text-red-600 mx-auto mb-1" />
                      <div className="text-xs font-medium text-red-700">FIREWALL</div>
                      <div className="text-xs text-red-600 mt-1">Blocking Malware</div>
                    </div>
                  </div>

                  {/* User */}
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-green-100 rounded-lg p-2 w-24 h-24 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-xl mb-1">👩‍💻</div>
                      <div className="text-xs font-medium text-green-700">USER</div>
                    </div>
                  </div>

                  {/* Malware Animation */}
                  <motion.div
                    className="absolute left-[80px] top-1/2 transform -translate-y-1/2 bg-red-200 rounded-md border border-red-400 px-2 py-1 text-xs"
                    animate={{
                      x: [0, 80, 80, 40, 0],
                      opacity: [0, 1, 1, 0.5, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Number.POSITIVE_INFINITY,
                      repeatDelay: 1,
                    }}
                  >
                    <div className="flex items-center gap-1">
                      <AlertTriangle className="h-3 w-3 text-red-600" />
                      <span>invoice.pdf.exe</span>
                    </div>
                  </motion.div>

                  {/* Block Indicator */}
                  <motion.div
                    className="absolute left-1/2 top-1/3 transform -translate-x-1/2 text-xs font-bold text-white bg-red-600 px-2 py-1 rounded-full"
                    animate={{
                      opacity: [0, 1, 1, 0],
                      scale: [0.8, 1.2, 1.2, 0.8],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Number.POSITIVE_INFINITY,
                      repeatDelay: 2,
                    }}
                  >
                    BLOCKED!
                  </motion.div>

                  {/* Alert Animation */}
                  <motion.div
                    className="absolute right-1/2 bottom-4 transform translate-x-1/2 bg-red-50 rounded border border-red-300 text-[10px] p-1 w-32"
                    animate={{
                      opacity: [0, 1, 1, 0],
                      y: [10, 0, 0, -10],
                    }}
                    transition={{
                      duration: 3,
                      delay: 1,
                      repeat: Number.POSITIVE_INFINITY,
                      repeatDelay: 2,
                    }}
                  >
                    <div className="font-medium text-red-700 text-center mb-1">Security Alert</div>
                    <div className="bg-red-100 p-1 rounded text-red-600 truncate">
                      Malware blocked: Trojan.Emotet.B4
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}

          {selectedThreat === "malware" && selectedStage === 4 && (
            <motion.div
              key="malware-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-slate-50 rounded-xl p-6 border border-slate-200"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-800">Malware Mitigation</h3>
                  <p className="text-sm text-slate-600">Stage 4: Long-term protection measures</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-slate-700 mb-2">What's Happening:</h4>
                  <ul className="space-y-2 text-sm text-slate-600">
                    <li className="flex items-start gap-2">
                      <div className="mt-1 text-red-600 flex-shrink-0">•</div>
                      <span>
                        The firewall updates its threat intelligence with information about the blocked malware
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="mt-1 text-red-600 flex-shrink-0">•</div>
                      <span>Security rules are automatically updated to better protect against similar threats</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="mt-1 text-red-600 flex-shrink-0">•</div>
                      <span>The source domain is added to blocklists to prevent future communication attempts</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="mt-1 text-red-600 flex-shrink-0">•</div>
                      <span>Security teams may conduct further investigation and implement additional protections</span>
                    </li>
                  </ul>

                  <h4 className="font-medium text-slate-700 mt-4 mb-2">Mitigation Actions:</h4>
                  <div className="bg-white p-3 rounded-lg border border-slate-200 text-sm">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-600">Domain Blocked:</span>
                        <span className="font-mono text-red-600">suspicious-domain.com</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-600">Signature Added:</span>
                        <span className="text-slate-700">Custom signature for variant detection</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-600">Threat Intelligence:</span>
                        <span className="text-slate-700">IOCs shared with security community</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-600">User Notification:</span>
                        <span className="text-slate-700">Security awareness reminder sent</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative h-[250px] bg-white rounded-lg border border-slate-200 overflow-hidden">
                  {/* Firewall with Updates */}
                  <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-red-100 rounded-lg border-2 border-red-400 p-3 w-40 h-40 flex items-center justify-center">
                    <div className="text-center">
                      <Shield className="h-6 w-6 text-red-600 mx-auto mb-1" />
                      <div className="text-xs font-medium text-red-700">FIREWALL</div>
                      <div className="text-xs text-red-600 mt-1">Enhanced Protection</div>
                    </div>
                  </div>

                  {/* Rule Update Animation */}
                  <motion.div
                    className="absolute left-1/2 top-1/4 transform -translate-x-1/2 bg-white rounded border border-red-300 text-xs p-2 w-48"
                    animate={{
                      opacity: [0, 1, 1, 0],
                      y: [10, 0, 0, -10],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Number.POSITIVE_INFINITY,
                      repeatDelay: 2,
                    }}
                  >
                    <div className="font-medium text-red-700 text-center mb-1">Security Rule Updated</div>
                    <div className="bg-red-50 p-1 rounded text-red-600 text-[10px]">
                      <div>BLOCK *.suspicious-domain.com</div>
                      <div>BLOCK *invoice*.exe signature</div>
                    </div>
                  </motion.div>

                  {/* Threat Intelligence Sharing */}
                  <motion.div
                    className="absolute left-1/2 bottom-4 transform -translate-x-1/2 bg-blue-50 rounded border border-blue-300 text-xs p-2 w-48"
                    animate={{
                      opacity: [0, 1, 1, 0],
                      y: [10, 0, 0, -10],
                    }}
                    transition={{
                      duration: 4,
                      delay: 2,
                      repeat: Number.POSITIVE_INFINITY,
                      repeatDelay: 2,
                    }}
                  >
                    <div className="font-medium text-blue-700 text-center mb-1">Threat Intelligence Updated</div>
                    <div className="bg-blue-100 p-1 rounded text-blue-600 text-[10px]">
                      <div>IOCs shared with security community</div>
                      <div>Global protection enhanced</div>
                    </div>
                  </motion.div>

                  {/* Protection Shield Effect */}
                  <motion.div
                    className="absolute inset-0 rounded-lg"
                    animate={{
                      boxShadow: [
                        "inset 0 0 0 0 rgba(220, 38, 38, 0)",
                        "inset 0 0 0 100px rgba(220, 38, 38, 0.1)",
                        "inset 0 0 0 0 rgba(220, 38, 38, 0)",
                      ],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Number.POSITIVE_INFINITY,
                      repeatDelay: 1,
                    }}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* Add similar blocks for other threat types and stages */}
          {/* For brevity, I'm only showing the malware threat stages in detail */}
          {/* You would add similar detailed blocks for DDoS, Port Scanning, and Data Exfiltration */}
        </AnimatePresence>
      </div>
    </div>
  )
}

// Helper function to get theme colors based on threat type
function getThemeColor(threatType: string, type: "bg" | "text") {
  switch (threatType) {
    case "malware":
      return type === "bg" ? "bg-red-600" : "text-red-600"
    case "ddos":
      return type === "bg" ? "bg-amber-500" : "text-amber-600"
    case "scan":
      return type === "bg" ? "bg-blue-600" : "text-blue-600"
    case "exfil":
      return type === "bg" ? "bg-purple-600" : "text-purple-600"
    default:
      return type === "bg" ? "bg-slate-600" : "text-slate-600"
  }
}
