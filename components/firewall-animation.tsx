"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Shield, X, Check } from "lucide-react"

interface Packet {
  id: number
  x: number
  y: number
  type: "good" | "bad"
  size: number
  speed: number
  rotation: number
  blocked?: boolean
}

export function FirewallAnimation() {
  const [packets, setPackets] = useState<Packet[]>([])
  const [isPlaying, setIsPlaying] = useState(true)
  const [blockedCount, setBlockedCount] = useState(0)
  const [allowedCount, setAllowedCount] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)

  // Generate a new packet
  const generatePacket = () => {
    const id = Date.now()
    const type = Math.random() > 0.6 ? "good" : "bad"
    const size = type === "good" ? 40 : 50
    const speed = type === "good" ? 2 + Math.random() * 1 : 1 + Math.random() * 2

    return {
      id,
      x: Math.random() * 100,
      y: -size,
      type,
      size,
      speed,
      rotation: Math.random() * 360,
    }
  }

  // Animation loop
  useEffect(() => {
    if (!isPlaying) return

    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        setPackets((prev) => [...prev, generatePacket()])
      }
    }, 800)

    const animationFrame = requestAnimationFrame(function animate() {
      setPackets((prev) => {
        const containerHeight = containerRef.current?.clientHeight || 400
        const firewallY = containerHeight * 0.7

        return prev
          .map((packet) => {
            // If packet hasn't reached the firewall yet
            if (packet.y < firewallY && !packet.blocked) {
              return {
                ...packet,
                y: packet.y + packet.speed,
                rotation: packet.rotation + (packet.type === "bad" ? 2 : 0.5),
              }
            }
            // If packet has reached the firewall
            else if (packet.y >= firewallY && !packet.blocked) {
              // Block bad packets, let good packets through
              if (packet.type === "bad") {
                setBlockedCount((prev) => prev + 1)
                return { ...packet, blocked: true }
              } else {
                setAllowedCount((prev) => prev + 1)
                return { ...packet, y: packet.y + packet.speed }
              }
            }
            // Continue moving allowed packets
            else if (packet.type === "good" && !packet.blocked) {
              return { ...packet, y: packet.y + packet.speed }
            }
            // Keep blocked packets in place
            return packet
          })
          .filter((packet) => packet.y < containerHeight + 100 || packet.blocked)
      })

      requestAnimationFrame(animate)
    })

    return () => {
      clearInterval(interval)
      cancelAnimationFrame(animationFrame)
    }
  }, [isPlaying])

  return (
    <div
      className="relative w-full h-[400px] bg-slate-50 rounded-xl overflow-hidden border border-slate-200 shadow-sm"
      ref={containerRef}
    >
      {/* Firewall line */}
      <div className="absolute left-0 right-0 h-6 bg-gradient-to-r from-red-500 to-red-600 top-[70%] z-10 flex items-center justify-center">
        <div className="flex items-center gap-2 text-white font-medium">
          <Shield className="h-4 w-4" />
          <span>FIREWALL PROTECTION</span>
          <Shield className="h-4 w-4" />
        </div>
      </div>

      {/* House/Server */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-32 h-32">
        <div className="w-full h-full bg-white rounded-lg border-2 border-slate-300 flex items-center justify-center shadow-md">
          <div className="text-slate-700 text-center">
            <div className="text-3xl mb-1">🏠</div>
            <div className="text-xs font-medium">PROTECTED</div>
          </div>
        </div>
      </div>

      {/* Packets */}
      <AnimatePresence>
        {packets.map((packet) => (
          <motion.div
            key={packet.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              left: `${packet.x}%`,
              top: packet.y,
              width: packet.size,
              height: packet.size,
            }}
            className={`absolute transform -translate-x-1/2 -translate-y-1/2 rounded-lg flex items-center justify-center ${
              packet.type === "good" ? "bg-green-100 border-2 border-green-400" : "bg-red-100 border-2 border-red-400"
            } ${packet.blocked ? "animate-pulse" : ""}`}
          >
            {packet.type === "good" ? (
              <Check className="text-green-500" size={20} />
            ) : (
              <X className="text-red-500" size={20} />
            )}

            {/* Block effect */}
            {packet.blocked && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1.5, opacity: 0 }}
                transition={{ duration: 0.5, repeat: Number.POSITIVE_INFINITY }}
                className="absolute inset-0 rounded-lg border-2 border-red-500"
              />
            )}
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Controls */}
      <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-sm rounded-lg p-3 shadow-sm">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="text-slate-700 hover:text-red-600 transition-colors"
          >
            {isPlaying ? "Pause" : "Play"}
          </button>
          <div className="text-sm">
            <span className="text-green-600 font-medium">{allowedCount} allowed</span> |
            <span className="text-red-600 font-medium ml-1">{blockedCount} blocked</span>
          </div>
        </div>
      </div>
    </div>
  )
}
