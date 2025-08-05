// PhishShield Background Service Worker
const chrome = window.chrome // Declare the chrome variable

chrome.runtime.onInstalled.addListener(() => {
  console.log("PhishShield extension installed")

  // Set up context menu
  chrome.contextMenus.create({
    id: "checkUrl",
    title: "Check URL with PhishShield",
    contexts: ["link"],
  })
})

// Handle context menu clicks
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "checkUrl" && info.linkUrl) {
    // Open popup or dashboard with the URL
    chrome.tabs.create({
      url: `https://your-phishshield-domain.com?url=${encodeURIComponent(info.linkUrl)}`,
    })
  }
})

// Handle messages from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "openPopup") {
    chrome.action.openPopup()
  }
})

// Monitor navigation for real-time protection
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === "complete" && tab.url) {
    // Perform background security check
    performBackgroundCheck(tab.url, tabId)
  }
})

async function performBackgroundCheck(url, tabId) {
  try {
    // In a real implementation, you'd call your API here
    const urlObj = new URL(url)
    const domain = urlObj.hostname.toLowerCase()

    // Quick suspicious domain check
    const suspiciousDomains = ["phishing-example.com", "fake-bank.net"]
    const suspiciousPatterns = ["paypa1", "arnazon", "goog1e"]

    let isHighRisk = false

    if (suspiciousDomains.some((d) => domain.includes(d)) || suspiciousPatterns.some((p) => domain.includes(p))) {
      isHighRisk = true
    }

    if (isHighRisk) {
      // Show warning notification
      chrome.notifications.create({
        type: "basic",
        iconUrl: "icons/icon48.png",
        title: "PhishShield Warning",
        message: `Potentially dangerous website detected: ${domain}`,
      })

      // Update badge
      chrome.action.setBadgeText({
        text: "!",
        tabId: tabId,
      })
      chrome.action.setBadgeBackgroundColor({
        color: "#ef4444",
        tabId: tabId,
      })
    } else {
      // Clear badge
      chrome.action.setBadgeText({
        text: "",
        tabId: tabId,
      })
    }
  } catch (error) {
    console.error("Background check failed:", error)
  }
}
