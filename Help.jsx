export default function Help() {
  return (
    <div className="prose prose-zinc dark:prose-invert max-w-2xl">
      <h2>How to use FinVoice</h2>
      <ol>
        <li>Press the microphone button to start/stop voice input.</li>
        <li>Ask about budgets, savings, spending, or investments.</li>
        <li>View summarized insights on the dashboard and past conversations in history.</li>
      </ol>
      <p className="text-sm">Future: real-time voice transcription and AI-generated financial suggestions via the Python/Flask backend.</p>
    </div>
  )
}