"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Shield, ArrowRight, Check, X, AlertTriangle } from "lucide-react"

const steps = [
  {
    id: "arrival",
    title: "1. Traffic Arrives",
    description: "Data packets try to enter or exit your network.",
    icon: <ArrowRight className="h-6 w-6 text-blue-500" />,
  },
  {
    id: "rules",
    title: "2. Rule Check",
    description: "The firewall checks rules (e.g., allow TCP 443, deny port 23).",
    icon: <Shield className="h-6 w-6 text-amber-500" />,
  },
  {
    id: "decision",
    title: "3. Decision",
    description: "If allowed, the packet goes through. If denied, the packet is blocked or dropped.",
    icon: <Check className="h-6 w-6 text-green-500" />,
  },
  {
    id: "logging",
    title: "4. Logging",
    description: "Logs the decision (for audit, alerts, or investigations).",
    icon: <AlertTriangle className="h-6 w-6 text-purple-500" />,
  },
]

export function FirewallProcessAnimation() {
  const [currentStep, setCurrentStep] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % steps.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="p-4 border-b border-slate-100 flex justify-between items-center">
        <h3 className="text-lg font-semibold text-slate-800">How Firewalls Work</h3>
        <button
          onClick={() => setIsAutoPlaying(!isAutoPlaying)}
          className={`text-sm px-3 py-1 rounded-full ${
            isAutoPlaying ? "bg-red-100 text-red-700" : "bg-slate-100 text-slate-700"
          }`}
        >
          {isAutoPlaying ? "Pause" : "Auto Play"}
        </button>
      </div>

      <div className="grid md:grid-cols-5 h-[400px]">
        {/* Steps sidebar */}
        <div className="md:col-span-2 bg-slate-50 p-4 border-r border-slate-100">
          <div className="space-y-4">
            {steps.map((step, index) => (
              <button
                key={step.id}
                onClick={() => {
                  setCurrentStep(index)
                  setIsAutoPlaying(false)
                }}
                className={`w-full text-left p-3 rounded-lg transition-all ${
                  currentStep === index ? "bg-white shadow-sm border border-slate-200" : "hover:bg-slate-100"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`mt-1 ${currentStep === index ? "text-red-600" : "text-slate-400"}`}>{step.icon}</div>
                  <div>
                    <h4 className={`font-medium ${currentStep === index ? "text-red-700" : "text-slate-700"}`}>
                      {step.title}
                    </h4>
                    <p className="text-sm text-slate-500 mt-1">{step.description}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Animation area */}
        <div className="md:col-span-3 p-4 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="h-full flex items-center justify-center"
            >
              {currentStep === 0 && <TrafficArrivesAnimation />}
              {currentStep === 1 && <RuleCheckAnimation />}
              {currentStep === 2 && <DecisionAnimation />}
              {currentStep === 3 && <LoggingAnimation />}
            </motion.div>
          </AnimatePresence>

          {/* Progress indicator */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
            {steps.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentStep(index)
                  setIsAutoPlaying(false)
                }}
                className={`w-3 h-3 rounded-full ${currentStep === index ? "bg-red-500" : "bg-slate-300"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function TrafficArrivesAnimation() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      <div className="relative w-full max-w-xs h-64">
        {/* Internet */}
        <div className="absolute left-0 top-0 bg-slate-100 rounded-lg p-3 w-24 h-24 flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl mb-1">🌐</div>
            <div className="text-xs font-medium text-slate-700">INTERNET</div>
          </div>
        </div>

        {/* Network */}
        <div className="absolute right-0 bottom-0 bg-green-100 rounded-lg p-3 w-24 h-24 flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl mb-1">🏠</div>
            <div className="text-xs font-medium text-green-700">NETWORK</div>
          </div>
        </div>

        {/* Firewall */}
        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-red-100 rounded-lg border-2 border-red-400 p-3 w-32 h-32 flex items-center justify-center">
          <div className="text-center">
            <Shield className="h-8 w-8 text-red-600 mx-auto mb-1" />
            <div className="text-xs font-medium text-red-700">FIREWALL</div>
          </div>
        </div>

        {/* Packets animation */}
        <motion.div
          className="absolute left-[40px] top-[40px] bg-blue-200 rounded-md border border-blue-400 px-2 py-1 text-xs"
          animate={{
            x: [0, 40, 80],
            y: [0, 40, 80],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 0.5,
          }}
        >
          HTTP Request
        </motion.div>

        <motion.div
          className="absolute left-[30px] top-[60px] bg-green-200 rounded-md border border-green-400 px-2 py-1 text-xs"
          animate={{
            x: [0, 50, 100],
            y: [0, 30, 60],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2.5,
            delay: 1,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 0.5,
          }}
        >
          HTTPS Traffic
        </motion.div>

        <motion.div
          className="absolute left-[50px] top-[20px] bg-red-200 rounded-md border border-red-400 px-2 py-1 text-xs"
          animate={{
            x: [0, 30, 60],
            y: [0, 50, 100],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2.2,
            delay: 0.5,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 0.5,
          }}
        >
          Unknown Port
        </motion.div>
      </div>

      <div className="mt-8 text-center max-w-xs">
        <h3 className="text-lg font-semibold text-slate-800 mb-2">Traffic Arrives</h3>
        <p className="text-sm text-slate-600">
          Various types of network traffic (packets) arrive at your firewall from the internet, attempting to reach your
          internal network.
        </p>
      </div>
    </div>
  )
}

function RuleCheckAnimation() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      <div className="relative w-full max-w-xs h-64">
        {/* Firewall */}
        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-amber-100 rounded-lg border-2 border-amber-400 p-3 w-40 h-40 flex items-center justify-center">
          <div className="text-center">
            <Shield className="h-8 w-8 text-amber-600 mx-auto mb-1" />
            <div className="text-xs font-medium text-amber-700 mb-2">FIREWALL RULES</div>

            <motion.div
              className="text-xs bg-white rounded border border-amber-300 p-1 mb-1"
              animate={{
                backgroundColor: ["#fff", "#fef3c7", "#fff"],
              }}
              transition={{
                duration: 1,
                repeat: Number.POSITIVE_INFINITY,
                repeatDelay: 3,
              }}
            >
              Allow TCP 80, 443
            </motion.div>

            <motion.div
              className="text-xs bg-white rounded border border-amber-300 p-1 mb-1"
              animate={{
                backgroundColor: ["#fff", "#fef3c7", "#fff"],
              }}
              transition={{
                duration: 1,
                delay: 1,
                repeat: Number.POSITIVE_INFINITY,
                repeatDelay: 3,
              }}
            >
              Allow UDP 53
            </motion.div>

            <motion.div
              className="text-xs bg-white rounded border border-amber-300 p-1"
              animate={{
                backgroundColor: ["#fff", "#fef3c7", "#fff"],
              }}
              transition={{
                duration: 1,
                delay: 2,
                repeat: Number.POSITIVE_INFINITY,
                repeatDelay: 3,
              }}
            >
              Deny All Other
            </motion.div>
          </div>
        </div>

        {/* Packet being checked */}
        <motion.div
          className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-blue-200 rounded-md border border-blue-400 px-2 py-1 text-xs"
          animate={{
            x: [0, 60, 60, 60, 120],
            opacity: [0, 1, 1, 1, 0],
          }}
          transition={{
            duration: 4,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 1,
          }}
        >
          TCP:443 (HTTPS)
        </motion.div>

        {/* Rule match indicator */}
        <motion.div
          className="absolute left-1/2 top-1/3 transform -translate-x-1/2 -translate-y-1/2 text-xs font-bold text-green-600"
          animate={{
            opacity: [0, 1, 0],
            y: [-10, -15, -10],
          }}
          transition={{
            duration: 2,
            delay: 1.5,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 2.5,
          }}
        >
          RULE MATCH!
        </motion.div>
      </div>

      <div className="mt-8 text-center max-w-xs">
        <h3 className="text-lg font-semibold text-slate-800 mb-2">Rule Check</h3>
        <p className="text-sm text-slate-600">
          The firewall examines each packet against its ruleset. Rules specify what traffic is allowed or denied based
          on criteria like IP addresses, ports, and protocols.
        </p>
      </div>
    </div>
  )
}

function DecisionAnimation() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      <div className="relative w-full max-w-xs h-64">
        {/* Firewall */}
        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-red-100 rounded-lg border-2 border-red-400 p-3 w-32 h-32 flex items-center justify-center">
          <div className="text-center">
            <Shield className="h-8 w-8 text-red-600 mx-auto mb-1" />
            <div className="text-xs font-medium text-red-700">FIREWALL</div>
          </div>
        </div>

        {/* Network */}
        <div className="absolute right-0 bottom-0 bg-green-100 rounded-lg p-3 w-24 h-24 flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl mb-1">🏠</div>
            <div className="text-xs font-medium text-green-700">NETWORK</div>
          </div>
        </div>

        {/* Allowed packet */}
        <motion.div
          className="absolute left-1/3 top-1/3 bg-green-200 rounded-md border border-green-400 px-2 py-1 text-xs"
          animate={{
            x: [0, 80, 160],
            y: [0, 40, 80],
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
            <span>HTTPS Allowed</span>
          </div>
        </motion.div>

        {/* Denied packet */}
        <motion.div
          className="absolute left-1/3 top-2/3 bg-red-200 rounded-md border border-red-400 px-2 py-1 text-xs"
          animate={{
            x: [0, 40, 0],
            y: [0, 0, 0],
            opacity: [0, 1, 0],
            scale: [1, 1, 0.8],
          }}
          transition={{
            duration: 2,
            delay: 1.5,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 1.5,
          }}
        >
          <div className="flex items-center gap-1">
            <X className="h-3 w-3 text-red-600" />
            <span>Telnet Blocked</span>
          </div>
        </motion.div>

        {/* Block indicator */}
        <motion.div
          className="absolute left-1/2 top-2/3 transform -translate-x-1/2 text-xs font-bold text-red-600"
          animate={{
            opacity: [0, 1, 0],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: 1,
            delay: 2,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 3,
          }}
        >
          BLOCKED!
        </motion.div>
      </div>

      <div className="mt-8 text-center max-w-xs">
        <h3 className="text-lg font-semibold text-slate-800 mb-2">Decision</h3>
        <p className="text-sm text-slate-600">
          Based on the rule check, the firewall makes a decision: allow the packet to pass through to its destination,
          or block/drop it to prevent potential threats.
        </p>
      </div>
    </div>
  )
}

function LoggingAnimation() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      <div className="relative w-full max-w-xs h-64">
        {/* Firewall */}
        <div className="absolute left-1/3 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-red-100 rounded-lg border-2 border-red-400 p-3 w-28 h-28 flex items-center justify-center">
          <div className="text-center">
            <Shield className="h-6 w-6 text-red-600 mx-auto mb-1" />
            <div className="text-xs font-medium text-red-700">FIREWALL</div>
          </div>
        </div>

        {/* Log database */}
        <div className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-purple-100 rounded-lg border-2 border-purple-400 p-3 w-32 h-32 flex items-center justify-center">
          <div className="text-center">
            <AlertTriangle className="h-6 w-6 text-purple-600 mx-auto mb-1" />
            <div className="text-xs font-medium text-purple-700">LOG DATABASE</div>
          </div>
        </div>

        {/* Log entries */}
        <div className="absolute right-0 bottom-0 bg-white rounded border border-purple-300 w-32 p-2 text-[10px] leading-tight">
          <div className="font-medium text-purple-700 mb-1">Firewall Logs</div>
          <motion.div className="space-y-1" initial={{ opacity: 1 }}>
            <motion.div
              className="bg-green-50 p-1 rounded"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              transition={{ delay: 0.5 }}
            >
              [ALLOW] TCP:443 192.168.1.5
            </motion.div>
            <motion.div
              className="bg-red-50 p-1 rounded"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              transition={{ delay: 1.5 }}
            >
              [BLOCK] TCP:23 185.143.xx.xx
            </motion.div>
            <motion.div
              className="bg-amber-50 p-1 rounded"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              transition={{ delay: 2.5 }}
            >
              [WARN] Multiple auth attempts
            </motion.div>
          </motion.div>
        </div>

        {/* Log data transfer */}
        <motion.div
          className="absolute left-[100px] top-1/2 transform -translate-y-1/2 bg-purple-200 rounded-md border border-purple-400 px-2 py-1 text-xs"
          animate={{
            x: [0, 40, 80],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 1,
          }}
        >
          Log Data
        </motion.div>
      </div>

      <div className="mt-8 text-center max-w-xs">
        <h3 className="text-lg font-semibold text-slate-800 mb-2">Logging</h3>
        <p className="text-sm text-slate-600">
          The firewall records its decisions in logs, creating an audit trail of allowed and blocked traffic. These logs
          are crucial for security monitoring, troubleshooting, and compliance.
        </p>
      </div>
    </div>
  )
}
