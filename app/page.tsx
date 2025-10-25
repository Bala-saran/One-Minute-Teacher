"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Search, Shuffle, BookOpen, Lightbulb, X } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"

const randomTopics = [
  "Photosynthesis",
  "Black Holes",
  "Quantum Physics",
  "DNA Structure",
  "Climate Change",
  "Machine Learning",
  "Ancient Rome",
  "Ocean Currents",
  "Solar System",
  "Cryptocurrency",
]

export default function HomePage() {
  const [searchTopic, setSearchTopic] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [currentTopic, setCurrentTopic] = useState<{
    title: string
    summary: string
    expanded?: string
    visualDescription?: string
    imageUrl?: string
  } | null>(null)
  const [fullscreenImage, setFullscreenImage] = useState<string | null>(null)

  const handleSearch = async (topic: string) => {
    if (!topic.trim()) return

    setIsLoading(true)
    setCurrentTopic({
      title: topic,
      summary: "Loading explanation...",
    })

    try {
      // Get basic explanation
      const response = await fetch("/api/explain", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ topic, expanded: false }),
      })

      if (!response.ok) {
        throw new Error("Failed to get explanation")
      }

      const data = await response.json()

      let imageUrl = `/placeholder.svg?height=400&width=600&query=${encodeURIComponent(topic + " educational diagram")}`

      try {
        const imageResponse = await fetch("/api/generate-image", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            topic: data.topic,
            visualDescription: data.visualDescription,
          }),
        })

        if (imageResponse.ok) {
          const imageData = await imageResponse.json()
          imageUrl = imageData.imageUrl
        }
      } catch (imageError) {
        console.log("[v0] Using fallback image due to error:", imageError)
      }

      setCurrentTopic({
        title: data.topic,
        summary: data.explanation,
        visualDescription: data.visualDescription,
        imageUrl,
      })
    } catch (error) {
      console.error("Error fetching explanation:", error)
      setCurrentTopic({
        title: topic,
        summary: "Sorry, I couldn't generate an explanation right now. Please try again.",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleRandomTopic = () => {
    const randomTopic = randomTopics[Math.floor(Math.random() * randomTopics.length)]
    setSearchTopic(randomTopic)
    handleSearch(randomTopic)
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating circles */}
        <div
          className="absolute top-20 left-10 w-32 h-32 bg-primary/5 rounded-full animate-pulse"
          style={{ animationDelay: "0s", animationDuration: "4s" }}
        />
        <div
          className="absolute top-40 right-20 w-24 h-24 bg-secondary/10 rounded-full animate-bounce"
          style={{ animationDelay: "1s", animationDuration: "6s" }}
        />
        <div
          className="absolute bottom-32 left-1/4 w-20 h-20 bg-accent/8 rounded-full animate-pulse"
          style={{ animationDelay: "2s", animationDuration: "5s" }}
        />
        <div
          className="absolute bottom-20 right-1/3 w-28 h-28 bg-primary/3 rounded-full animate-bounce"
          style={{ animationDelay: "3s", animationDuration: "7s" }}
        />

        {/* Floating squares */}
        <div
          className="absolute top-1/3 left-1/2 w-16 h-16 bg-secondary/5 rotate-45 animate-spin"
          style={{ animationDelay: "1.5s", animationDuration: "20s" }}
        />
        <div
          className="absolute top-1/4 right-1/4 w-12 h-12 bg-accent/10 rotate-12 animate-pulse"
          style={{ animationDelay: "2.5s", animationDuration: "8s" }}
        />

        {/* Gradient orbs */}
        <div
          className="absolute top-1/2 left-20 w-40 h-40 bg-gradient-to-br from-primary/10 to-secondary/5 rounded-full blur-xl animate-pulse"
          style={{ animationDelay: "0.5s", animationDuration: "10s" }}
        />
        <div
          className="absolute bottom-1/3 right-10 w-36 h-36 bg-gradient-to-tl from-accent/8 to-primary/5 rounded-full blur-xl animate-bounce"
          style={{ animationDelay: "4s", animationDuration: "12s" }}
        />
      </div>

      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm relative z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src="/images/teacher-logo.png"
                alt="One-Minute Teacher Logo"
                className="h-16 w-16 object-cover rounded-full border-2 border-primary/20"
              />
              <h1 className="text-2xl font-bold text-foreground">One-Minute Teacher</h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <BookOpen className="h-4 w-4" />
                <span>Learn anything instantly</span>
              </div>
              {/* Theme Toggle Button */}
              <ThemeToggle />
            </div>
          </div>
          <div className="text-center mt-2">
            <p className="text-xs font-medium text-muted-foreground tracking-wider">POWERED BY BS UNIVERSE</p>
          </div>
        </div>
      </header>

      {/* Fullscreen Image Modal */}
      {fullscreenImage && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setFullscreenImage(null)}
        >
          <div className="relative max-w-full max-h-full">
            <Button
              variant="ghost"
              size="icon"
              className="absolute -top-12 right-0 text-white hover:bg-white/20"
              onClick={() => setFullscreenImage(null)}
            >
              <X className="h-6 w-6" />
            </Button>
            <img
              src={fullscreenImage || "/placeholder.svg"}
              alt="Fullscreen view"
              className="max-w-full max-h-full object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12 relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-6xl font-bold text-balance mb-6">
            Learn Any Topic in <span className="text-primary">One Minute</span>
          </h2>
          <p className="text-xl text-muted-foreground text-balance mb-8 max-w-2xl mx-auto">
            Get instant AI-powered explanations with visuals for any concept, from quantum physics to ancient history.
          </p>

          {/* Search Section */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="flex gap-3 mb-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Type your topic here... (e.g., Photosynthesis, Black Holes)"
                  value={searchTopic}
                  onChange={(e) => setSearchTopic(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch(searchTopic)}
                  className="pl-10 h-12 text-lg"
                />
              </div>
              <Button
                onClick={() => handleSearch(searchTopic)}
                disabled={isLoading || !searchTopic.trim()}
                size="lg"
                className="h-12 px-6"
              >
                {isLoading ? "Learning..." : "Learn"}
              </Button>
            </div>

            <Button variant="outline" onClick={handleRandomTopic} disabled={isLoading} className="gap-2 bg-transparent">
              <Shuffle className="h-4 w-4" />
              Random Topic
            </Button>
          </div>
        </div>

        {/* Results Section */}
        {currentTopic && (
          <div className="max-w-4xl mx-auto">
            <TopicCard topic={currentTopic} isLoading={isLoading} onImageClick={setFullscreenImage} />
          </div>
        )}

        {/* Features Section */}
        {!currentTopic && (
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-16">
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto mb-2 p-3 bg-primary/10 rounded-full w-fit">
                  <img
                    src="/images/teacher-logo.png"
                    alt="One-Minute Teacher Logo"
                    className="h-10 w-10 object-cover rounded-full"
                  />
                </div>
                <CardTitle>AI-Powered</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Advanced AI generates clear, accurate explanations tailored to your learning level.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto mb-2 p-3 bg-secondary/10 rounded-full w-fit">
                  <Lightbulb className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle>Visual Learning</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Every explanation comes with relevant visuals and diagrams to enhance understanding.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto mb-2 p-3 bg-accent/10 rounded-full w-fit">
                  <BookOpen className="h-6 w-6 text-accent" />
                </div>
                <CardTitle>Instant Knowledge</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Get comprehensive explanations in under a minute, perfect for quick learning.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  )
}

// Topic Card Component
function TopicCard({
  topic,
  isLoading,
  onImageClick,
}: {
  topic: {
    title: string
    summary: string
    expanded?: string
    visualDescription?: string
    imageUrl?: string
  }
  isLoading: boolean
  onImageClick: (imageUrl: string) => void
}) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [expandedContent, setExpandedContent] = useState<string | null>(null)
  const [isLoadingExpanded, setIsLoadingExpanded] = useState(false)

  const handleExpand = async () => {
    if (isExpanded) {
      setIsExpanded(false)
      return
    }

    if (expandedContent) {
      setIsExpanded(true)
      return
    }

    setIsLoadingExpanded(true)
    try {
      const response = await fetch("/api/explain", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ topic: topic.title, expanded: true }),
      })

      if (!response.ok) {
        throw new Error("Failed to get expanded explanation")
      }

      const data = await response.json()
      setExpandedContent(data.explanation)
      setIsExpanded(true)
    } catch (error) {
      console.error("Error fetching expanded explanation:", error)
      setExpandedContent("Sorry, I couldn't load the expanded explanation. Please try again.")
      setIsExpanded(true)
    } finally {
      setIsLoadingExpanded(false)
    }
  }

  return (
    <Card className="overflow-hidden animate-in fade-in-50 duration-500">
      <CardHeader>
        <CardTitle className="text-2xl text-balance">{topic.title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Summary */}
        <div className="space-y-4">
          {isLoading ? (
            <div className="space-y-2">
              <div className="h-4 bg-muted animate-pulse rounded" />
              <div className="h-4 bg-muted animate-pulse rounded w-4/5" />
              <div className="h-4 bg-muted animate-pulse rounded w-3/5" />
            </div>
          ) : (
            <p className="text-lg leading-relaxed text-pretty">{topic.summary}</p>
          )}
        </div>

        {/* Image */}
        <div className="flex justify-center">
          {isLoading ? (
            <div className="w-full max-w-md h-48 bg-muted animate-pulse rounded-lg" />
          ) : (
            <img
              src={topic.imageUrl || `/placeholder.svg?height=400&width=600&query=${encodeURIComponent(topic.title)}`}
              alt={`Visual representation of ${topic.title}`}
              className="rounded-lg border border-border max-w-full h-auto max-h-64 object-cover cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() =>
                onImageClick(
                  topic.imageUrl || `/placeholder.svg?height=400&width=600&query=${encodeURIComponent(topic.title)}`,
                )
              }
              onError={(e) => {
                const fallbackUrl = `/placeholder.svg?height=400&width=600&query=${encodeURIComponent(topic.title + " educational diagram")}`
                if (e.currentTarget.src !== fallbackUrl) {
                  e.currentTarget.src = fallbackUrl
                }
              }}
            />
          )}
        </div>

        {/* Expanded Content */}
        {isExpanded && expandedContent && (
          <div className="pt-4 border-t border-border animate-in slide-in-from-top-2 duration-300">
            <h4 className="font-semibold mb-3 text-lg">Detailed Explanation:</h4>
            <p className="text-base leading-relaxed text-pretty text-muted-foreground">{expandedContent}</p>
          </div>
        )}

        {/* Expand Button */}
        {!isLoading && (
          <div className="flex justify-center pt-4">
            <Button
              variant="outline"
              onClick={handleExpand}
              disabled={isLoadingExpanded}
              className="gap-2 bg-transparent"
            >
              {isLoadingExpanded ? "Loading..." : isExpanded ? "Show Less" : "Expand Explanation"}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
