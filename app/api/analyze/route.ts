import { type NextRequest, NextResponse } from "next/server"

interface PhishingResult {
  is_phishing: boolean
  risk_score: number
  reasons: string[]
  domain_age: number
  ssl_valid: boolean
  similar_domains: string[]
  scan_time: number
}

// Mock phishing detection logic
function analyzeUrl(url: string): PhishingResult {
  const startTime = Date.now()

  try {
    const urlObj = new URL(url)
    const domain = urlObj.hostname.toLowerCase()

    const reasons: string[] = []
    let riskScore = 0

    // Check for suspicious patterns
    const suspiciousPatterns = [
      "paypa1",
      "arnazon",
      "goog1e",
      "microsft",
      "app1e",
      "netf1ix",
      "secure-",
      "verify-",
      "update-",
      "confirm-",
      "suspended-",
    ]

    const knownPhishingDomains = ["phishing-example.com", "fake-bank.net", "suspicious-site.org"]

    const legitimateDomains = [
      "google.com",
      "microsoft.com",
      "apple.com",
      "amazon.com",
      "paypal.com",
      "netflix.com",
      "facebook.com",
      "twitter.com",
    ]

    // Domain age simulation (random for demo)
    const domainAge = Math.floor(Math.random() * 3650) + 1

    // SSL validation simulation
    const sslValid = Math.random() > 0.1 // 90% chance of valid SSL

    // Check against known phishing domains
    if (knownPhishingDomains.some((phishDomain) => domain.includes(phishDomain))) {
      reasons.push("Domain found in phishing database")
      riskScore += 90
    }

    // Check for suspicious patterns
    const foundSuspiciousPattern = suspiciousPatterns.find((pattern) => domain.includes(pattern))
    if (foundSuspiciousPattern) {
      reasons.push(`Suspicious domain pattern detected: ${foundSuspiciousPattern}`)
      riskScore += 70
    }

    // Check domain age
    if (domainAge < 30) {
      reasons.push("Domain registered less than 30 days ago")
      riskScore += 50
    } else if (domainAge < 90) {
      reasons.push("Domain is relatively new (less than 90 days)")
      riskScore += 25
    }

    // Check SSL certificate
    if (!sslValid) {
      reasons.push("Invalid or missing SSL certificate")
      riskScore += 40
    }

    // Check for URL shorteners
    const shorteners = ["bit.ly", "tinyurl.com", "t.co", "goo.gl", "ow.ly"]
    if (shorteners.some((shortener) => domain.includes(shortener))) {
      reasons.push("URL shortener detected - destination unclear")
      riskScore += 30
    }

    // Check for IP addresses instead of domains
    const ipPattern = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/
    if (ipPattern.test(domain)) {
      reasons.push("Using IP address instead of domain name")
      riskScore += 60
    }

    // Check for excessive subdomains
    const subdomainCount = domain.split(".").length - 2
    if (subdomainCount > 2) {
      reasons.push("Excessive subdomains detected")
      riskScore += 25
    }

    // Find similar legitimate domains
    const similarDomains: string[] = []
    legitimateDomains.forEach((legitDomain) => {
      const similarity = calculateSimilarity(domain, legitDomain)
      if (similarity > 0.7 && similarity < 1.0) {
        similarDomains.push(legitDomain)
        reasons.push(`Similar to legitimate domain: ${legitDomain}`)
        riskScore += 80
      }
    })

    // Cap risk score at 100
    riskScore = Math.min(riskScore, 100)

    // If no suspicious indicators found
    if (reasons.length === 0) {
      reasons.push("No immediate threats detected")
      if (legitimateDomains.some((legitDomain) => domain.includes(legitDomain))) {
        reasons.push("Domain appears to be legitimate")
        riskScore = Math.max(riskScore - 20, 0)
      }
    }

    const scanTime = Date.now() - startTime

    return {
      is_phishing: riskScore >= 50,
      risk_score: riskScore,
      reasons,
      domain_age: domainAge,
      ssl_valid: sslValid,
      similar_domains: similarDomains,
      scan_time: scanTime,
    }
  } catch (error) {
    return {
      is_phishing: true,
      risk_score: 100,
      reasons: ["Invalid URL format"],
      domain_age: 0,
      ssl_valid: false,
      similar_domains: [],
      scan_time: Date.now() - startTime,
    }
  }
}

// Simple string similarity calculation
function calculateSimilarity(str1: string, str2: string): number {
  const longer = str1.length > str2.length ? str1 : str2
  const shorter = str1.length > str2.length ? str2 : str1

  if (longer.length === 0) return 1.0

  const editDistance = levenshteinDistance(longer, shorter)
  return (longer.length - editDistance) / longer.length
}

function levenshteinDistance(str1: string, str2: string): number {
  const matrix = []

  for (let i = 0; i <= str2.length; i++) {
    matrix[i] = [i]
  }

  for (let j = 0; j <= str1.length; j++) {
    matrix[0][j] = j
  }

  for (let i = 1; i <= str2.length; i++) {
    for (let j = 1; j <= str1.length; j++) {
      if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1]
      } else {
        matrix[i][j] = Math.min(matrix[i - 1][j - 1] + 1, matrix[i][j - 1] + 1, matrix[i - 1][j] + 1)
      }
    }
  }

  return matrix[str2.length][str1.length]
}

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json()

    if (!url) {
      return NextResponse.json({ error: "URL is required" }, { status: 400 })
    }

    const result = analyzeUrl(url)

    return NextResponse.json(result)
  } catch (error) {
    return NextResponse.json({ error: "Failed to analyze URL" }, { status: 500 })
  }
}
