import { Chrome, Download, Shield, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function ExtensionPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-blue-500/10 text-blue-400 px-4 py-2 rounded-full mb-6">
            <Chrome className="h-4 w-4" />
            <span className="text-sm font-medium">Browser Extension</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            PhishShield
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400"> Extension</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Real-time phishing protection directly in your browser. Automatically scan every page you visit for
            potential threats.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm mb-8">
            <CardHeader className="text-center">
              <div className="mx-auto w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-4">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-white text-2xl">Install PhishShield Extension</CardTitle>
              <CardDescription className="text-slate-400">
                Get instant protection against phishing attacks while browsing
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
                <Download className="h-5 w-5 mr-2" />
                Add to Chrome
              </Button>
              <p className="text-sm text-slate-500 mt-4">Free • No registration required • Privacy focused</p>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="bg-slate-800/30 border-slate-700">
              <CardHeader>
                <Zap className="h-8 w-8 text-yellow-400 mb-2" />
                <CardTitle className="text-white">Real-Time Scanning</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-400">
                  Automatically checks every website you visit for phishing indicators and malicious content.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/30 border-slate-700">
              <CardHeader>
                <Shield className="h-8 w-8 text-green-400 mb-2" />
                <CardTitle className="text-white">Instant Alerts</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-400">
                  Get immediate warnings when visiting suspicious or potentially dangerous websites.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/30 border-slate-700">
              <CardHeader>
                <Chrome className="h-8 w-8 text-blue-400 mb-2" />
                <CardTitle className="text-white">Lightweight</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-400">
                  Minimal impact on browser performance while providing maximum protection.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white">How to Install</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  1
                </div>
                <div>
                  <h3 className="text-white font-medium">Download the Extension</h3>
                  <p className="text-slate-400 text-sm">
                    Click the "Add to Chrome" button above to download the extension files.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  2
                </div>
                <div>
                  <h3 className="text-white font-medium">Enable Developer Mode</h3>
                  <p className="text-slate-400 text-sm">
                    Go to chrome://extensions/ and enable "Developer mode" in the top right.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  3
                </div>
                <div>
                  <h3 className="text-white font-medium">Load Extension</h3>
                  <p className="text-slate-400 text-sm">
                    Click "Load unpacked" and select the downloaded extension folder.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
