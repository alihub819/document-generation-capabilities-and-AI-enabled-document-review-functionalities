'use client'

import { useState } from 'react'
import DocumentGenerator from '@/components/DocumentGenerator'
import DocumentReviewer from '@/components/DocumentReviewer'
import { FileText, Sparkles, Zap } from 'lucide-react'

export default function Home() {
  const [activeTab, setActiveTab] = useState<'generate' | 'review'>('generate')

  return (
    <main className="min-h-screen">
      <div className="container mx-auto px-4 py-12 md:py-16">
        {/* Header */}
        <header className="mb-16 text-center">
          <div className="inline-flex items-center justify-center gap-4 mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl blur-xl opacity-50 animate-pulse"></div>
              <div className="relative p-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-2xl">
                <FileText className="w-10 h-10 text-white" />
              </div>
            </div>
            <div>
              <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                Document Platform
              </h1>
              <div className="flex items-center justify-center gap-2 text-sm text-slate-400">
                <Zap className="w-4 h-4" />
                <span>AI-Powered</span>
              </div>
            </div>
          </div>
          <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto font-light mb-3">
            Professional Document Generation & Intelligent Review
          </p>
          <p className="text-sm text-slate-500 max-w-2xl mx-auto">
            Create polished documents instantly and get AI-powered insights to enhance your writing
          </p>
        </header>

        {/* Navigation Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex glass-dark rounded-2xl p-2 gap-2 shadow-2xl">
            <button
              onClick={() => setActiveTab('generate')}
              className={`px-8 py-4 rounded-xl font-semibold transition-all duration-300 flex items-center gap-3 ${
                activeTab === 'generate'
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/50 scale-105'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              <FileText className="w-5 h-5" />
              <span>Generate</span>
            </button>
            <button
              onClick={() => setActiveTab('review')}
              className={`px-8 py-4 rounded-xl font-semibold transition-all duration-300 flex items-center gap-3 ${
                activeTab === 'review'
                  ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-lg shadow-purple-500/50 scale-105'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              <Sparkles className="w-5 h-5" />
              <span>AI Review</span>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-6xl mx-auto">
          {activeTab === 'generate' ? (
            <DocumentGenerator />
          ) : (
            <DocumentReviewer />
          )}
        </div>
      </div>
    </main>
  )
}
