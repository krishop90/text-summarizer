import { TextSummarizer } from "./components/text-summarizer"
import "./App.css"
import "./index.css"

export default function App() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary mb-2">Text Summarizer</h1>
          <p className="text-muted-foreground text-lg">
            Transform large paragraphs into concise, meaningful summaries
          </p>
        </header>
        <TextSummarizer />
      </div>
    </main>
  )
}