"use client"
import { useState } from "react"
import { Button } from "../components/ui/button"
import { Textarea } from "../components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Badge } from "../components/ui/badge"
import { Loader2, FileText, Sparkles } from "lucide-react"


export function TextSummarizer() {
  const [inputText, setInputText] = useState("")
  const [summary, setSummary] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [wordCount, setWordCount] = useState(0)

  const handleInputChange = (value: string) => {
    setInputText(value)
    setWordCount(
      value
        .trim()
        .split(/\s+/)
        .filter((word) => word.length > 0).length,
    )
  }

  const summarizeText = async () => {
  if (!inputText.trim()) return;

  setIsLoading(true);

  try {
    const response = await fetch("http://localhost:8080/api/summarize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: inputText }),
    });

    const data = await response.json();

    if (response.ok) {
      setSummary(data.summary);
    } else {
      setSummary("Error: " + data.error);
    }
  } catch (error) {
    console.error("API error:", error);
    setSummary("Error generating summary. Please try again.");
  }

  setIsLoading(false);
};


  const clearAll = () => {
    setInputText("")
    setSummary("")
    setWordCount(0)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Input Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            Input Text
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Paste your large paragraph or text here to get a concise summary..."
            value={inputText}
            onChange={(e) => handleInputChange(e.target.value)}
            className="min-h-[200px] resize-none"
          />
          <div className="flex items-center justify-between">
            <Badge variant="secondary" className="text-sm">
              {wordCount} words
            </Badge>
            <div className="flex gap-2">
              <Button variant="outline" onClick={clearAll} disabled={!inputText && !summary}>
                Clear All
              </Button>
              <Button onClick={summarizeText} disabled={!inputText.trim() || isLoading} className="min-w-[120px]">
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    Summarizing...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4 mr-2" />
                    Summarize
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Output Section */}
      {summary && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-accent" />
              Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-muted/50 rounded-lg p-4 border-l-4 border-l-primary">
              <ul className="list-disc pl-5 space-y-2 text-foreground leading-relaxed">
                {summary
                  .split("•")
                  .map((point) => point.trim())
                  .filter((point) => point.length > 0)
                  .map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
              </ul>
            </div>
            <div className="mt-4 flex justify-between items-center text-sm text-muted-foreground">
              <span>Summary: {summary.split(/\s+/).length} words</span>
              <span>Reduction: {Math.round((1 - summary.split(/\s+/).length / wordCount) * 100)}%</span>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Instructions */}
      <Card className="bg-muted/30">
        <CardContent className="pt-6">
          <h3 className="font-semibold mb-2 text-foreground">How it works:</h3>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Paste your text in the input area above</li>
            <li>• Click "Summarize" to generate a concise summary</li>
            <li>• The algorithm identifies key sentences based on word frequency</li>
            <li>• Perfect for articles, reports, and long paragraphs</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
