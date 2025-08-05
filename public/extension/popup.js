// PhishShield Extension Popup Script
document.addEventListener("DOMContentLoaded", async () => {
  const currentUrlElement = document.getElementById("currentUrl")
  const statusIcon = document.getElementById("statusIcon")
  const statusText = document.getElementById("statusText")
  const scanButton = document.getElementById("scanButton")
  const scanText = document.getElementById("scanText")
  const loadingSpinner = document.getElementById("loadingSpinner")
  const results = document.getElementById("results")
  const scoreBadge = document.getElementById("scoreBadge")
  const reasons = document.getElementById("reasons")
  const dashboardLink = document.getElementById("dashboardLink")

  let currentUrl = ""
  const chrome = window.chrome // Declare the chrome variable

  // Get current tab URL
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })
    currentUrl = tab.url
    currentUrlElement.textContent = currentUrl

    // Initial security check
    await performSecurityCheck(currentUrl)
  } catch (error) {
    console.error("Error getting current tab:", error)
    currentUrlElement.textContent = "Unable to access current page"
    statusText.textContent = "Extension permissions required"
    statusIcon.className = "status-icon status-warning"
  }

  // Scan button click handler
  scanButton.addEventListener("click", async () => {
    if (!currentUrl) return

    scanText.classList.add("hidden")
    loadingSpinner.classList.remove("hidden")
    scanButton.disabled = true

    await performSecurityCheck(currentUrl)

    scanText.classList.remove("hidden")
    loadingSpinner.classList.add("hidden")
    scanButton.disabled = false
  })

  // Dashboard link handler
  dashboardLink.addEventListener("click", (e) => {
    e.preventDefault()
    chrome.tabs.create({ url: "https://your-phishshield-domain.com" })
  })

  async function performSecurityCheck(url) {
    try {
      // In a real extension, you'd call your API
      // For demo purposes, we'll simulate the analysis
      const mockResult = await simulatePhishingCheck(url)

      displayResults(mockResult)
    } catch (error) {
      console.error("Security check failed:", error)
      statusText.textContent = "Security check failed"
      statusIcon.className = "status-icon status-warning"
    }
  }

  function simulatePhishingCheck(url) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const urlObj = new URL(url)
        const domain = urlObj.hostname.toLowerCase()

        let riskScore = 0
        const detectedReasons = []

        // Simulate various checks
        const suspiciousPatterns = ["paypa1", "arnazon", "goog1e", "microsft"]
        const foundPattern = suspiciousPatterns.find((pattern) => domain.includes(pattern))

        if (foundPattern) {
          riskScore += 80
          detectedReasons.push(`Suspicious domain pattern: ${foundPattern}`)
        }

        if (domain.includes("bit.ly") || domain.includes("tinyurl")) {
          riskScore += 30
          detectedReasons.push("URL shortener detected")
        }

        if (url.startsWith("http://")) {
          riskScore += 20
          detectedReasons.push("Insecure HTTP connection")
        }

        if (domain.split(".").length > 4) {
          riskScore += 25
          detectedReasons.push("Excessive subdomains")
        }

        // Random factors for demo
        if (Math.random() > 0.8) {
          riskScore += 40
          detectedReasons.push("Domain flagged in threat database")
        }

        if (detectedReasons.length === 0) {
          detectedReasons.push("No immediate threats detected")
        }

        resolve({
          is_phishing: riskScore >= 50,
          risk_score: Math.min(riskScore, 100),
          reasons: detectedReasons,
        })
      }, 1500)
    })
  }

  function displayResults(result) {
    // Update status
    if (result.risk_score >= 70) {
      statusIcon.className = "status-icon status-danger"
      statusText.textContent = "High Risk Detected"
    } else if (result.risk_score >= 30) {
      statusIcon.className = "status-icon status-warning"
      statusText.textContent = "Moderate Risk"
    } else {
      statusIcon.className = "status-icon status-safe"
      statusText.textContent = "Appears Safe"
    }

    // Update score badge
    scoreBadge.textContent = `${result.risk_score}%`
    if (result.risk_score >= 70) {
      scoreBadge.className = "score-badge score-danger"
    } else if (result.risk_score >= 30) {
      scoreBadge.className = "score-badge score-warning"
    } else {
      scoreBadge.className = "score-badge score-safe"
    }

    // Update reasons
    reasons.innerHTML = ""
    result.reasons.forEach((reason) => {
      const reasonElement = document.createElement("div")
      reasonElement.className = "reason-item"
      reasonElement.innerHTML = `
                <div class="reason-bullet"></div>
                <span>${reason}</span>
            `
      reasons.appendChild(reasonElement)
    })

    // Show results
    results.classList.remove("hidden")
  }
})
