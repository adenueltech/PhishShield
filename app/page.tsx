"use client"

import { useState } from "react"
import { Shield, Search, AlertTriangle, CheckCircle, XCircle, Globe, Clock, Lock, Eye, Zap, Chrome } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface PhishingResult {
  is_phishing: boolean
  risk_score: number
  reasons: string[]
  domain_age: number
  ssl_valid: boolean
  similar_domains: string[]
  scan_time: number
}

export default function PhishShieldDashboard() {
  const [url, setUrl] = useState("")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<PhishingResult | null>(null)
  const [error, setError] = useState("")

  const analyzeUrl = async () => {
    if (!url.trim()) {
      setError("Please enter a URL to analyze")
      return
    }

    setLoading(true)
    setError("")
    setResult(null)

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim() }),
      })

      if (!response.ok) {
        throw new Error("Analysis failed")
      }

      const data = await response.json()
      setResult(data)
    } catch (err) {
      setError("Failed to analyze URL. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const getRiskColor = (score: number) => {
    if (score >= 80) return "text-red-500"
    if (score >= 50) return "text-yellow-500"
    return "text-green-500"
  }

  const getRiskBadgeColor = (score: number) => {
    if (score >= 80) return "bg-red-500/10 text-red-500 border-red-500/20"
    if (score >= 50) return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
    return "bg-green-500/10 text-green-500 border-green-500/20"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Shield className="h-6 w-6 sm:h-8 sm:w-8 text-blue-400" />
                <div className="absolute -top-1 -right-1 h-2 w-2 sm:h-3 sm:w-3 bg-green-400 rounded-full animate-pulse" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-white">PhishShield</h1>
                <p className="text-xs sm:text-sm text-slate-400">Real-Time Phishing Detection</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-4">
              <Badge variant="outline" className="text-green-400 border-green-400/30 text-xs sm:text-sm">
                <Zap className="h-2 w-2 sm:h-3 sm:w-3 mr-1" />
                Live Protection
              </Badge>
              <Button
                variant="outline"
                size="sm"
                className="text-slate-300 border-slate-600 bg-transparent text-xs sm:text-sm px-2 sm:px-4"
              >
                <Chrome className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Get Extension</span>
                <span className="sm:hidden">Extension</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 sm:py-8 min-h-screen flex flex-col">
        {/* Hero Section */}
        <div className="text-center mb-8 sm:mb-12 px-4">
          <div className="inline-flex items-center space-x-2 bg-blue-500/10 text-blue-400 px-3 sm:px-4 py-2 rounded-full mb-4 sm:mb-6 text-xs sm:text-sm">
            <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
            <span className="font-medium">No Login Required • Privacy First</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
            Protect Yourself from
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400"> Phishing</span>
          </h2>
          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto px-4">
            Instantly analyze suspicious URLs and detect phishing attempts before they can harm you. Real-time
            protection powered by advanced threat intelligence.
          </p>
        </div>

        {/* URL Analysis Section */}
        <Card className="max-w-4xl mx-auto mb-8 bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Search className="h-5 w-5 mr-2 text-blue-400" />
              URL Security Scanner
            </CardTitle>
            <CardDescription className="text-slate-400">
              Paste any suspicious URL below for instant phishing analysis
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
              <Input
                placeholder="https://suspicious-website.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="flex-1 bg-slate-900/50 border-slate-600 text-white placeholder:text-slate-500 text-sm sm:text-base"
                onKeyPress={(e) => e.key === "Enter" && analyzeUrl()}
              />
              <Button
                onClick={analyzeUrl}
                disabled={loading}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-8 w-full sm:w-auto"
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    Scanning...
                  </div>
                ) : (
                  <>
                    <Shield className="h-4 w-4 mr-2" />
                    Analyze
                  </>
                )}
              </Button>
            </div>

            {error && (
              <Alert className="bg-red-500/10 border-red-500/20 text-red-400">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Results Section */}
        {result && (
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Risk Score Card */}
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-white flex items-center">
                    {result.is_phishing ? (
                      <XCircle className="h-5 w-5 mr-2 text-red-500" />
                    ) : (
                      <CheckCircle className="h-5 w-5 mr-2 text-green-500" />
                    )}
                    Security Analysis Results
                  </CardTitle>
                  <Badge className={getRiskBadgeColor(result.risk_score)}>Risk Score: {result.risk_score}%</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                  <div className="space-y-2">
                    <div className="flex items-center text-slate-300">
                      <Globe className="h-4 w-4 mr-2" />
                      Domain Age
                    </div>
                    <p className="text-xl sm:text-2xl font-bold text-white">{result.domain_age} days</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center text-slate-300">
                      <Lock className="h-4 w-4 mr-2" />
                      SSL Certificate
                    </div>
                    <p
                      className={`text-xl sm:text-2xl font-bold ${result.ssl_valid ? "text-green-400" : "text-red-400"}`}
                    >
                      {result.ssl_valid ? "Valid" : "Invalid"}
                    </p>
                  </div>
                  <div className="space-y-2 sm:col-span-2 md:col-span-1">
                    <div className="flex items-center text-slate-300">
                      <Clock className="h-4 w-4 mr-2" />
                      Scan Time
                    </div>
                    <p className="text-xl sm:text-2xl font-bold text-white">{result.scan_time}ms</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Threat Details */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white">Threat Indicators</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {result.reasons.map((reason, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <AlertTriangle className="h-4 w-4 text-yellow-500 flex-shrink-0" />
                        <span className="text-slate-300">{reason}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {result.similar_domains.length > 0 && (
                <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white">Similar Domains Detected</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {result.similar_domains.map((domain, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <div className="h-2 w-2 bg-red-400 rounded-full" />
                          <span className="text-slate-300 font-mono text-sm">{domain}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        )}

        {/* Features Section */}
        <div className="mt-12 sm:mt-16 mb-12 sm:mb-16 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          <Card className="bg-slate-800/30 border-slate-700 backdrop-blur-sm">
            <CardHeader>
              <Shield className="h-8 w-8 text-blue-400 mb-2" />
              <CardTitle className="text-white">Real-Time Protection</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-400">
                Instant analysis using multiple threat intelligence sources and advanced detection algorithms.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/30 border-slate-700 backdrop-blur-sm">
            <CardHeader>
              <Eye className="h-8 w-8 text-green-400 mb-2" />
              <CardTitle className="text-white">Privacy First</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-400">
                No registration required. We don't store your data or track your browsing activity.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/30 border-slate-700 backdrop-blur-sm">
            <CardHeader>
              <Zap className="h-8 w-8 text-yellow-400 mb-2" />
              <CardTitle className="text-white">Lightning Fast</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-400">
                Get results in milliseconds with our optimized detection engine and global infrastructure.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Spacer to push footer down */}
        <div className="flex-grow"></div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-900/50 backdrop-blur-sm mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-slate-400">
            <p>© 2025 PhishShield. Protecting users from phishing attacks worldwide.</p>
            <p className="text-sm mt-2">Built with security and privacy in mind.</p>
            <p className="text-sm mt-3 text-slate-500">
              Developed by{" "}
              <a
                href="https://github.com/adenueltech"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 font-medium hover:text-blue-300 transition-colors duration-200 underline decoration-blue-400/30 hover:decoration-blue-300"
              >
                Adenueltech
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
