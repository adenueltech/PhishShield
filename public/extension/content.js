// PhishShield Content Script
;(() => {
  // Declare chrome variable
  const chrome = window.chrome

  // Create floating security indicator
  function createSecurityIndicator() {
    const indicator = document.createElement("div")
    indicator.id = "phishshield-indicator"
    indicator.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            width: 50px;
            height: 50px;
            background: linear-gradient(135deg, #1e293b, #334155);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            cursor: pointer;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
            transition: all 0.3s ease;
            border: 2px solid #10b981;
        `

    indicator.innerHTML = "🛡️"
    indicator.title = "PhishShield - Click to check page security"

    indicator.addEventListener("click", () => {
      chrome.runtime.sendMessage({ action: "openPopup" })
    })

    indicator.addEventListener("mouseenter", () => {
      indicator.style.transform = "scale(1.1)"
    })

    indicator.addEventListener("mouseleave", () => {
      indicator.style.transform = "scale(1)"
    })

    document.body.appendChild(indicator)

    // Auto-hide after 5 seconds
    setTimeout(() => {
      indicator.style.opacity = "0.7"
    }, 5000)

    return indicator
  }

  // Check if page might be suspicious
  function performQuickCheck() {
    const url = window.location.href
    const domain = window.location.hostname.toLowerCase()

    let suspiciousScore = 0

    // Quick checks
    const suspiciousPatterns = ["paypa1", "arnazon", "goog1e", "microsft", "app1e"]
    if (suspiciousPatterns.some((pattern) => domain.includes(pattern))) {
      suspiciousScore += 50
    }

    if (url.startsWith("http://")) {
      suspiciousScore += 20
    }

    if (domain.split(".").length > 4) {
      suspiciousScore += 15
    }

    return suspiciousScore
  }

  // Initialize when page loads
  function initialize() {
    // Don't run on extension pages or chrome:// URLs
    if (
      window.location.protocol === "chrome-extension:" ||
      window.location.protocol === "chrome:" ||
      window.location.protocol === "moz-extension:"
    ) {
      return
    }

    const suspiciousScore = performQuickCheck()
    const indicator = createSecurityIndicator()

    // Update indicator based on quick check
    if (suspiciousScore >= 50) {
      indicator.style.borderColor = "#ef4444"
      indicator.style.animation = "pulse 2s infinite"

      // Add pulse animation
      const style = document.createElement("style")
      style.textContent = `
                @keyframes pulse {
                    0% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7); }
                    70% { box-shadow: 0 0 0 10px rgba(239, 68, 68, 0); }
                    100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
                }
            `
      document.head.appendChild(style)
    } else if (suspiciousScore >= 20) {
      indicator.style.borderColor = "#f59e0b"
    }
  }

  // Wait for DOM to be ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize)
  } else {
    initialize()
  }
})()
