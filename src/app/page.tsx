
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PrescriptionScanner } from "@/app/components/prescription-scanner"
import { MedicineIdentifier } from "@/app/components/medicine-identifier"
import { Chatbot } from "@/app/components/chatbot"
import { Logo } from "@/components/logo"

import { ThemeToggle } from "@/components/theme-toggle"

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/20 dark:bg-muted/40">
      <header className="sticky top-0 z-30 flex h-20 items-center justify-center border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
        <div className="flex items-center gap-2">
           <Logo />
           <h1 className="font-headline text-xl font-semibold tracking-tight text-foreground">
            PHARMASCAN-AI
           </h1>
        </div>
        <div className="absolute right-4">
          <ThemeToggle />
        </div>
      </header>
      <main className="flex-1">
        <section className="w-full border-b bg-background">
          <div className="container mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-12 text-center md:py-20 lg:py-24">
            <div className="flex flex-col items-center space-y-4">
              <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none">
                Your Intelligent Healthcare Assistant
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                Scan prescriptions, identify medicines, and get answers instantly with the power of AI.
              </p>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-3 max-w-5xl">
              <div className="flex flex-col items-center p-6 bg-card rounded-lg border-2 border-primary/20 shadow-lg hover:border-primary/40 transition-all">
                <h3 className="text-xl font-semibold mb-3 text-primary">Smart Prescription Analysis</h3>
                <p className="text-sm text-muted-foreground text-center leading-relaxed">Advanced OCR and AI processing for highly accurate prescription reading and analysis</p>
              </div>
              <div className="flex flex-col items-center p-6 bg-card rounded-lg border-2 border-primary/20 shadow-lg hover:border-primary/40 transition-all">
                <h3 className="text-xl font-semibold mb-3 text-primary">Visual Medicine ID</h3>
                <p className="text-sm text-muted-foreground text-center leading-relaxed">Instant medicine recognition from photos with detailed composition analysis</p>
              </div>
              <div className="flex flex-col items-center p-6 bg-card rounded-lg border-2 border-primary/20 shadow-lg hover:border-primary/40 transition-all">
                <h3 className="text-xl font-semibold mb-3 text-primary">AI Health Assistant</h3>
                <p className="text-sm text-muted-foreground text-center leading-relaxed">24/7 intelligent responses to your medication queries using medical knowledge base</p>
              </div>
            </div>
          </div>
        </section>

        

        <div id="features" className="scroll-mt-20">
          <div className="mx-auto max-w-4xl p-4 sm:p-6 md:p-8">
            <Tabs defaultValue="scan" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="scan">Scan Prescription</TabsTrigger>
                <TabsTrigger value="identify">Identify Medicine</TabsTrigger>
                <TabsTrigger value="chat">Ask a Question</TabsTrigger>
              </TabsList>
              <TabsContent value="scan">
                <PrescriptionScanner />
              </TabsContent>
              <TabsContent value="identify">
                <MedicineIdentifier />
              </TabsContent>
              <TabsContent value="chat">
                <Chatbot />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>

      <section className="py-16 bg-muted/10">
        <div className="container mx-auto max-w-7xl px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Advanced AI Capabilities</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Prescription Analysis</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Multilingual prescription recognition</li>
                <li>• Advanced handwriting recognition and analysis</li>
                <li>• Automatic dosage and timing extraction</li>
                <li>• Drug interaction warnings</li>
                <li>• Prescription validity verification</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Medicine Information</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Visual medicine identification</li>
                <li>• Composition analysis</li>
                <li>• Side effects prediction</li>
                <li>• Alternative medicine suggestions</li>
                <li>• Dosage optimization</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t bg-background/80 py-8 text-center">
        <div className="container mx-auto">
          <div className="mt-8 border-t pt-8">
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto text-sm">
              <div>
                <h4 className="font-semibold mb-3">Tech Stack</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li>Next.js 15.3</li>
                  <li>Google Gemini AI</li>
                  <li>TypeScript</li>
                  <li>Radix UI + Tailwind</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Legal</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li>Privacy Policy</li>
                  <li>Terms of Service</li>
                  <li>Medical Disclaimer</li>
                  <li>Data Protection</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Resources</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li>Documentation</li>
                  <li>API Reference</li>
                  <li>Support Center</li>
                  <li>Contact Us</li>
                </ul>
              </div>
            </div>
            <div className="mt-6 text-center text-sm text-muted-foreground">
              <p>
                Developed by <span className="font-medium">Azan Latif</span> — © {new Date().getFullYear()} All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}