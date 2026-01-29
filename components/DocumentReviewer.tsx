'use client'

import { useState } from 'react'
import { reviewDocument, ReviewResult } from '@/lib/aiReviewer'
import { Sparkles, CheckCircle, AlertCircle, TrendingUp, FileText, Loader2, Star } from 'lucide-react'

export default function DocumentReviewer() {
  const [content, setContent] = useState('')
  const [reviewResult, setReviewResult] = useState<ReviewResult | null>(null)
  const [isReviewing, setIsReviewing] = useState(false)

  const handleReview = async () => {
    if (!content.trim()) {
      alert('Please enter some content to review')
      return
    }

    setIsReviewing(true)
    try {
      const result = await reviewDocument(content)
      setReviewResult(result)
    } catch (error) {
      console.error('Error reviewing document:', error)
      alert('Error reviewing document. Please try again.')
    } finally {
      setIsReviewing(false)
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return 'bg-green-100'
    if (score >= 60) return 'bg-yellow-100'
    return 'bg-red-100'
  }

  return (
    <div className="space-y-8">
      {/* Input Section */}
      <div className="glass-dark rounded-3xl shadow-2xl p-8 md:p-10 border border-slate-700/50">
        <div className="flex items-center gap-4 mb-8">
          <div className="p-3 bg-gradient-to-br from-purple-500/20 to-pink-600/20 rounded-xl border border-purple-500/30">
            <Sparkles className="w-6 h-6 text-purple-400" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-slate-100">AI Document Review</h2>
            <p className="text-sm text-slate-400 mt-1">Get intelligent insights and suggestions</p>
          </div>
        </div>

        <div className="mb-8">
          <label className="block text-sm font-semibold text-slate-300 mb-3">
            Paste your document content for AI review
          </label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={12}
            className="w-full px-5 py-4 bg-slate-900/50 border border-slate-700/50 rounded-xl text-slate-100 placeholder:text-slate-500 focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 outline-none transition-all resize-none font-mono text-sm"
            placeholder="Enter or paste your document content here for AI-powered analysis..."
          />
          <div className="mt-3 text-sm text-slate-400 flex items-center gap-2">
            <span className="px-3 py-1 bg-slate-800/50 rounded-lg border border-slate-700/50">
              {content.split(/\s+/).filter(w => w.length > 0).length} words
            </span>
          </div>
        </div>

        <button
          onClick={handleReview}
          disabled={isReviewing || !content.trim()}
          className={`w-full py-5 px-8 rounded-xl font-semibold text-white transition-all duration-300 flex items-center justify-center gap-3 relative overflow-hidden group ${
            isReviewing || !content.trim()
              ? 'bg-slate-700/50 cursor-not-allowed text-slate-500'
              : 'bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 hover:shadow-2xl hover:shadow-purple-500/50 transform hover:scale-[1.02] active:scale-100'
          }`}
        >
          {!isReviewing && content.trim() && (
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          )}
          <span className="relative z-10 flex items-center gap-3">
            {isReviewing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing Document...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Review Document with AI
              </>
            )}
          </span>
        </button>
      </div>

      {/* Results Section */}
      {reviewResult && (
        <div className="glass-dark rounded-3xl shadow-2xl p-8 md:p-10 border border-slate-700/50">
          <h3 className="text-2xl font-bold text-slate-100 mb-8 flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-purple-500/20 to-pink-600/20 rounded-lg border border-purple-500/30">
              <TrendingUp className="w-5 h-5 text-purple-400" />
            </div>
            Review Results
          </h3>

          {/* Overall Score */}
          <div className="mb-10">
            <div className={`inline-flex items-center gap-6 p-8 rounded-2xl border ${
              reviewResult.score >= 80 
                ? 'bg-gradient-to-br from-green-500/20 to-emerald-500/20 border-green-500/30' 
                : reviewResult.score >= 60
                ? 'bg-gradient-to-br from-yellow-500/20 to-amber-500/20 border-yellow-500/30'
                : 'bg-gradient-to-br from-red-500/20 to-rose-500/20 border-red-500/30'
            }`}>
              <div className={`text-6xl font-extrabold ${
                reviewResult.score >= 80 
                  ? 'text-green-400' 
                  : reviewResult.score >= 60
                  ? 'text-yellow-400'
                  : 'text-red-400'
              }`}>
                {reviewResult.score}
              </div>
              <div>
                <div className="text-sm text-slate-300 mb-2 font-medium">Overall Score</div>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-5 h-5 ${
                        star <= Math.round(reviewResult.score / 20)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-slate-600'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Readability */}
            <div className="p-6 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-2xl border border-blue-500/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-blue-500/20 rounded-lg">
                  <FileText className="w-5 h-5 text-blue-400" />
                </div>
                <h4 className="font-semibold text-slate-200">Readability</h4>
              </div>
              <div className="text-4xl font-bold text-blue-400 mb-2">
                {reviewResult.readability.score}
              </div>
              <div className="text-sm text-slate-400">
                Level: <span className="text-slate-300">{reviewResult.readability.level}</span>
              </div>
            </div>

            {/* Grammar */}
            <div className="p-6 bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-2xl border border-green-500/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-green-500/20 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                </div>
                <h4 className="font-semibold text-slate-200">Grammar & Style</h4>
              </div>
              <div className="text-4xl font-bold text-green-400 mb-2">
                {reviewResult.grammar.issues === 0 ? '✓' : reviewResult.grammar.issues}
              </div>
              <div className="text-sm text-slate-400">
                {reviewResult.grammar.issues === 0
                  ? 'No issues found'
                  : `${reviewResult.grammar.issues} issue(s) detected`}
              </div>
            </div>
          </div>

          {/* Structure */}
          <div className="mb-8 p-6 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-2xl border border-purple-500/20">
            <h4 className="font-semibold text-slate-200 mb-4 flex items-center gap-2">
              <div className="p-1.5 bg-purple-500/20 rounded-lg">
                <FileText className="w-4 h-4 text-purple-400" />
              </div>
              Structure
            </h4>
            <div className="flex items-center gap-4 mb-3">
              <div className="text-3xl font-bold text-purple-400">
                {reviewResult.structure.score}
              </div>
              <div className="flex-1">
                <div className="w-full bg-slate-800/50 rounded-full h-3 border border-slate-700/50">
                  <div
                    className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-500 shadow-lg shadow-purple-500/50"
                    style={{ width: `${reviewResult.structure.score}%` }}
                  />
                </div>
              </div>
            </div>
            <p className="text-sm text-slate-300">{reviewResult.structure.feedback}</p>
          </div>

          {/* Strengths */}
          {reviewResult.strengths.length > 0 && (
            <div className="mb-8">
              <h4 className="font-semibold text-slate-200 mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                Strengths
              </h4>
              <ul className="space-y-3">
                {reviewResult.strengths.map((strength, index) => (
                  <li key={index} className="flex items-start gap-3 p-4 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-xl border border-green-500/20">
                    <span className="text-green-400 mt-0.5 font-bold">✓</span>
                    <span className="text-slate-300">{strength}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Weaknesses */}
          {reviewResult.weaknesses.length > 0 && (
            <div className="mb-8">
              <h4 className="font-semibold text-slate-200 mb-4 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-orange-400" />
                Areas for Improvement
              </h4>
              <ul className="space-y-3">
                {reviewResult.weaknesses.map((weakness, index) => (
                  <li key={index} className="flex items-start gap-3 p-4 bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-xl border border-orange-500/20">
                    <span className="text-orange-400 mt-0.5 font-bold">•</span>
                    <span className="text-slate-300">{weakness}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Suggestions */}
          {reviewResult.suggestions.length > 0 && (
            <div>
              <h4 className="font-semibold text-slate-200 mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-400" />
                AI Suggestions
              </h4>
              <ul className="space-y-3">
                {reviewResult.suggestions.map((suggestion, index) => (
                  <li
                    key={index}
                    className="p-5 bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-red-500/10 rounded-xl border-l-4 border-purple-500/50 text-slate-300 shadow-lg"
                  >
                    {suggestion}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
