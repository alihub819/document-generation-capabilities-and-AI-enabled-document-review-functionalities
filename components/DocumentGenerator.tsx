'use client'

import { useState } from 'react'
import { generatePDF, documentTemplates, DocumentData } from '@/lib/documentGenerator'
import { Download, FileText, Sparkles, Loader2 } from 'lucide-react'

export default function DocumentGenerator() {
  const [formData, setFormData] = useState<DocumentData>({
    title: '',
    content: '',
    author: '',
    date: new Date().toLocaleDateString(),
    type: ''
  })
  
  const [selectedTemplate, setSelectedTemplate] = useState<string>('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generated, setGenerated] = useState(false)

  const handleTemplateSelect = (templateKey: string) => {
    const template = documentTemplates[templateKey as keyof typeof documentTemplates]
    if (template) {
      setFormData({
        ...template,
        author: formData.author || '',
        date: formData.date || new Date().toLocaleDateString(),
        type: template.type
      })
      setSelectedTemplate(templateKey)
    }
  }

  const handleGenerate = async () => {
    if (!formData.title || !formData.content) {
      alert('Please fill in title and content')
      return
    }

    setIsGenerating(true)
    try {
      const blob = await generatePDF(formData)
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `${formData.title.replace(/\s+/g, '_')}.pdf`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
      setGenerated(true)
      setTimeout(() => setGenerated(false), 3000)
    } catch (error) {
      console.error('Error generating PDF:', error)
      alert('Error generating PDF. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="glass-dark rounded-3xl shadow-2xl p-8 md:p-10 border border-slate-700/50">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-xl border border-blue-500/30">
          <FileText className="w-6 h-6 text-blue-400" />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-slate-100">Document Generator</h2>
          <p className="text-sm text-slate-400 mt-1">Create professional PDFs with ease</p>
        </div>
      </div>

      {/* Template Selection */}
      <div className="mb-8">
        <label className="block text-sm font-semibold text-slate-300 mb-4">
          Choose a Template <span className="text-slate-500 font-normal">(Optional)</span>
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.entries(documentTemplates).map(([key, template]) => (
            <button
              key={key}
              onClick={() => handleTemplateSelect(key)}
              className={`p-5 rounded-xl border transition-all duration-300 text-left group ${
                selectedTemplate === key
                  ? 'border-blue-500/50 bg-gradient-to-br from-blue-500/20 to-purple-500/20 shadow-lg shadow-blue-500/20 scale-105'
                  : 'border-slate-700/50 bg-slate-800/50 hover:border-blue-500/30 hover:bg-slate-800/70 hover:scale-102'
              }`}
            >
              <div className={`font-semibold mb-2 ${selectedTemplate === key ? 'text-blue-300' : 'text-slate-200 group-hover:text-blue-300'}`}>
                {template.type}
              </div>
              <div className={`text-sm ${selectedTemplate === key ? 'text-slate-300' : 'text-slate-400 group-hover:text-slate-300'}`}>
                {template.title}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Form */}
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-slate-300 mb-3">
            Document Title <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-5 py-4 bg-slate-900/50 border border-slate-700/50 rounded-xl text-slate-100 placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 outline-none transition-all"
            placeholder="Enter document title"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-3">
              Author
            </label>
            <input
              type="text"
              value={formData.author}
              onChange={(e) => setFormData({ ...formData, author: e.target.value })}
              className="w-full px-5 py-4 bg-slate-900/50 border border-slate-700/50 rounded-xl text-slate-100 placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 outline-none transition-all"
              placeholder="Author name"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-3">
              Date
            </label>
            <input
              type="text"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full px-5 py-4 bg-slate-900/50 border border-slate-700/50 rounded-xl text-slate-100 placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 outline-none transition-all"
              placeholder="Date"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-300 mb-3">
            Document Content <span className="text-red-400">*</span>
          </label>
          <textarea
            value={formData.content}
            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            rows={14}
            className="w-full px-5 py-4 bg-slate-900/50 border border-slate-700/50 rounded-xl text-slate-100 placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 outline-none transition-all resize-none font-mono text-sm"
            placeholder="Enter your document content here..."
          />
          <div className="mt-3 text-sm text-slate-400 flex items-center gap-2">
            <span className="px-3 py-1 bg-slate-800/50 rounded-lg border border-slate-700/50">
              {formData.content.split(/\s+/).filter(w => w.length > 0).length} words
            </span>
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={isGenerating || !formData.title || !formData.content}
          className={`w-full py-5 px-8 rounded-xl font-semibold text-white transition-all duration-300 flex items-center justify-center gap-3 relative overflow-hidden group ${
            isGenerating || !formData.title || !formData.content
              ? 'bg-slate-700/50 cursor-not-allowed text-slate-500'
              : 'bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:shadow-2xl hover:shadow-blue-500/50 transform hover:scale-[1.02] active:scale-100'
          }`}
        >
          {!isGenerating && !generated && !(!formData.title || !formData.content) && (
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          )}
          <span className="relative z-10 flex items-center gap-3">
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Generating PDF...
              </>
            ) : generated ? (
              <>
                <Sparkles className="w-5 h-5" />
                PDF Generated Successfully!
              </>
            ) : (
              <>
                <Download className="w-5 h-5" />
                Generate & Download PDF
              </>
            )}
          </span>
        </button>
      </div>
    </div>
  )
}
