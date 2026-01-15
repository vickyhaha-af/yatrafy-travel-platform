"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import type { TripData } from "./itinerary-builder"
import { Button } from "@/components/ui/button"
import { Send, Sparkles, ChevronDown, ChevronUp, Bot, User } from "lucide-react"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

interface ItineraryChatProps {
  tripData: TripData
  isExpanded: boolean
  onToggle: () => void
}

const initialMessages: Message[] = [
  {
    id: "1",
    role: "assistant",
    content: `Welcome to your Bali adventure! I've created a 7-day itinerary focusing on culture, nature, and relaxation. Click on any activity to edit it with AI assistance, or use the quick action chips above to make bulk changes. What would you like to adjust?`,
    timestamp: new Date(),
  },
]

export function ItineraryChat({ tripData, isExpanded, onToggle }: ItineraryChatProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: getAIResponse(input),
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, aiMessage])
      setIsTyping(false)
    }, 1500)
  }

  const getAIResponse = (userInput: string): string => {
    const lowerInput = userInput.toLowerCase()
    if (lowerInput.includes("beach")) {
      return "Great idea! I can add beach time to your itinerary. I recommend Seminyak Beach on Day 4 for surfing lessons in the morning and a beach club afternoon. Click on any activity to swap it, or I can add this as a new day. What works better for you?"
    }
    if (lowerInput.includes("adventure") || lowerInput.includes("adventurous")) {
      return "Let's amp up the adventure! I can replace some activities with white water rafting on the Ayung River, canyoning at Hidden Canyon, or ATV jungle tours. Click on any activity and use the AI editor to see adventure alternatives, or tell me which day you'd like to make more exciting!"
    }
    if (lowerInput.includes("budget") || lowerInput.includes("cheaper")) {
      return "I can help optimize your budget! For each activity, click the sparkle icon to see more affordable alternatives. Quick wins: swap the fine dining for local warungs (saves ~$120), use group tours instead of private (saves ~$80). Want me to show budget options across the board?"
    }
    if (lowerInput.includes("romantic")) {
      return "Perfect for couples! I can add romantic experiences like: sunset dinner at Jimbaran Bay, couples spa at a luxury resort, private pool villa upgrade, or a sunrise picnic. Click any activity to find romantic alternatives or tell me where to add the special moments!"
    }
    return `I understand you want to ${userInput}. To make changes, you can either:\n\n1. Click on any activity and use the AI editor on the right\n2. Use the quick action chips above\n3. Tell me specifically which day or activity to modify\n\nWhat would you like to adjust?`
  }

  return (
    <div className={`flex flex-col bg-background ${isExpanded ? "h-full" : "h-14"}`}>
      {/* Chat Header */}
      <button
        onClick={onToggle}
        className="flex items-center justify-between px-4 py-3 border-b border-border hover:bg-secondary/30 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-primary" />
          </div>
          <div className="text-left">
            <h3 className="text-sm font-semibold text-foreground">AI Travel Assistant</h3>
            <p className="text-xs text-muted-foreground">Chat to modify your entire itinerary</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {!isExpanded && messages.length > 1 && <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />}
          {isExpanded ? (
            <ChevronDown className="w-5 h-5 text-muted-foreground" />
          ) : (
            <ChevronUp className="w-5 h-5 text-muted-foreground" />
          )}
        </div>
      </button>

      {isExpanded && (
        <>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex gap-3 ${message.role === "user" ? "flex-row-reverse" : ""}`}>
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    message.role === "assistant" ? "bg-gradient-to-br from-primary/20 to-primary/10" : "bg-secondary"
                  }`}
                >
                  {message.role === "assistant" ? (
                    <Bot className="w-4 h-4 text-primary" />
                  ) : (
                    <User className="w-4 h-4 text-muted-foreground" />
                  )}
                </div>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                    message.role === "assistant"
                      ? "bg-secondary text-secondary-foreground"
                      : "bg-primary text-primary-foreground"
                  }`}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-primary" />
                </div>
                <div className="bg-secondary rounded-2xl px-4 py-3">
                  <div className="flex gap-1.5">
                    <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                    <span
                      className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    />
                    <span
                      className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="p-4 border-t border-border">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me to change your itinerary..."
                className="flex-1 px-4 py-3 rounded-xl bg-secondary/50 border border-border text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
              />
              <Button
                type="submit"
                size="icon"
                className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl w-12 h-12 shadow-md"
                disabled={!input.trim()}
              >
                <Send className="w-5 h-5" />
              </Button>
            </div>
          </form>
        </>
      )}
    </div>
  )
}
