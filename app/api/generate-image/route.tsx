import { type NextRequest, NextResponse } from "next/server"

async function searchWikimediaImages(topic: string): Promise<string | null> {
  try {
    console.log("[v0] Searching Wikimedia for topic:", topic)

    // Clean and prepare search term
    const searchTerm = topic
      .trim()
      .replace(/[^\w\s]/g, "")
      .replace(/\s+/g, " ")

    // Search Wikimedia Commons API
    const searchUrl = `https://commons.wikimedia.org/w/api.php?action=query&format=json&list=search&srsearch=${encodeURIComponent(searchTerm)}&srnamespace=6&srlimit=10&origin=*`

    console.log("[v0] Wikimedia search URL:", searchUrl)

    const searchResponse = await fetch(searchUrl)
    const searchData = await searchResponse.json()

    if (!searchData.query?.search?.length) {
      console.log("[v0] No Wikimedia search results found")
      return null
    }

    // Get the first few results and try to get their image URLs
    for (const result of searchData.query.search.slice(0, 3)) {
      try {
        const filename = result.title.replace("File:", "")
        console.log("[v0] Trying filename:", filename)

        // Get image info
        const imageInfoUrl = `https://commons.wikimedia.org/w/api.php?action=query&format=json&titles=File:${encodeURIComponent(filename)}&prop=imageinfo&iiprop=url&iiurlwidth=400&origin=*`

        const imageResponse = await fetch(imageInfoUrl)
        const imageData = await imageResponse.json()

        const pages = imageData.query?.pages
        if (pages) {
          const pageId = Object.keys(pages)[0]
          const imageInfo = pages[pageId]?.imageinfo?.[0]

          if (imageInfo?.thumburl || imageInfo?.url) {
            const imageUrl = imageInfo.thumburl || imageInfo.url
            console.log("[v0] Found Wikimedia image:", imageUrl)
            return imageUrl
          }
        }
      } catch (error) {
        console.log("[v0] Error processing Wikimedia result:", error)
        continue
      }
    }

    return null
  } catch (error) {
    console.error("[v0] Wikimedia search error:", error)
    return null
  }
}

async function getTopicRelevantImage(topic: string): Promise<string> {
  console.log("[v0] Getting topic-relevant image for:", topic)

  // Try Wikimedia first
  const wikimediaImage = await searchWikimediaImages(topic)
  if (wikimediaImage) {
    return wikimediaImage
  }

  // Fallback to topic-specific placeholder with better styling
  const topicLower = topic.toLowerCase()
  let category = "education"
  let bgColor = "#3b82f6"
  let icon = "📚"

  if (topicLower.includes("dhoni") || topicLower.includes("cricket") || topicLower.includes("sport")) {
    category = "sports"
    bgColor = "#10b981"
    icon = "🏏"
  } else if (topicLower.includes("science") || topicLower.includes("physics") || topicLower.includes("chemistry")) {
    category = "science"
    bgColor = "#8b5cf6"
    icon = "🔬"
  } else if (topicLower.includes("data") || topicLower.includes("programming") || topicLower.includes("tech")) {
    category = "technology"
    bgColor = "#f59e0b"
    icon = "💻"
  } else if (topicLower.includes("business") || topicLower.includes("finance") || topicLower.includes("money")) {
    category = "business"
    bgColor = "#ef4444"
    icon = "💼"
  } else if (topicLower.includes("art") || topicLower.includes("music") || topicLower.includes("creative")) {
    category = "arts"
    bgColor = "#ec4899"
    icon = "🎨"
  }

  // Create a styled placeholder SVG
  const placeholderSvg = `
    <svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${bgColor};stop-opacity:1" />
          <stop offset="100%" style="stop-color:${bgColor}dd;stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#bg)" rx="12"/>
      <circle cx="200" cy="120" r="40" fill="rgba(255,255,255,0.2)"/>
      <text x="200" y="135" textAnchor="middle" fontSize="32" fill="white">${icon}</text>
      <text x="200" y="180" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="18" fontWeight="bold" fill="white">${topic}</text>
      <text x="200" y="210" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="14" fill="rgba(255,255,255,0.8)">Educational Content</text>
      <text x="200" y="270" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="12" fill="rgba(255,255,255,0.6)">Powered by Wikimedia Commons</text>
    </svg>
  `

  const encodedSvg = encodeURIComponent(placeholderSvg.trim())
  return `data:image/svg+xml,${encodedSvg}`
}

export async function POST(request: NextRequest) {
  try {
    const { topic, visualDescription } = await request.json()

    console.log("[v0] Processing image request for topic:", topic)

    if (!topic) {
      return NextResponse.json({ error: "Topic is required" }, { status: 400 })
    }

    const imageUrl = await getTopicRelevantImage(topic)

    const result = {
      imageUrl,
      altText: `Image related to ${topic}`,
      attribution: {
        source: "Wikimedia Commons",
        photographer: "Various Contributors",
      },
    }

    console.log("[v0] Returning image result for topic:", topic)
    return NextResponse.json(result)
  } catch (error) {
    console.error("[v0] Error generating image:", error)

    const fallbackSvg = `
      <svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="300" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="2" rx="12"/>
        <circle cx="200" cy="120" r="30" fill="#e2e8f0"/>
        <text x="200" y="130" textAnchor="middle" fontSize="24" fill="#64748b">📖</text>
        <text x="200" y="170" textAnchor="middle" fontFamily="Arial" fontSize="16" fontWeight="bold" fill="#334155">Learning Content</text>
        <text x="200" y="200" textAnchor="middle" fontFamily="Arial" fontSize="14" fill="#64748b">Educational Material Available</text>
      </svg>
    `

    const encodedSvg = encodeURIComponent(fallbackSvg.trim())

    return NextResponse.json({
      imageUrl: `data:image/svg+xml,${encodedSvg}`,
      altText: "Educational content placeholder",
      attribution: {
        source: "Generated Placeholder",
        photographer: "System Generated",
      },
    })
  }
}
