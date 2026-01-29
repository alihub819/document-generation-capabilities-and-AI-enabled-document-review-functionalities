export interface ReviewResult {
  score: number
  suggestions: string[]
  strengths: string[]
  weaknesses: string[]
  readability: {
    level: string
    score: number
  }
  grammar: {
    issues: number
    suggestions: string[]
  }
  structure: {
    score: number
    feedback: string
  }
}

// Mock AI Review Service
// In production, this would call OpenAI API or another AI service
export const reviewDocument = async (content: string): Promise<ReviewResult> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500))
  
  // Analyze content
  const wordCount = content.split(/\s+/).length
  const sentenceCount = content.split(/[.!?]+/).filter(s => s.trim().length > 0).length
  const paragraphCount = content.split(/\n\n/).filter(p => p.trim().length > 0).length
  
  // Calculate readability score (simplified Flesch Reading Ease approximation)
  const avgWordsPerSentence = wordCount / Math.max(sentenceCount, 1)
  const readabilityScore = Math.max(0, Math.min(100, 100 - (avgWordsPerSentence * 1.5)))
  
  let readabilityLevel = 'College'
  if (readabilityScore >= 80) readabilityLevel = 'Very Easy'
  else if (readabilityScore >= 70) readabilityLevel = 'Easy'
  else if (readabilityScore >= 60) readabilityLevel = 'Fairly Easy'
  else if (readabilityScore >= 50) readabilityLevel = 'Standard'
  else if (readabilityScore >= 30) readabilityLevel = 'Difficult'
  
  // Detect common issues
  const suggestions: string[] = []
  const grammarSuggestions: string[] = []
  let grammarIssues = 0
  
  // Check for passive voice
  const passiveVoiceMatches = content.match(/\b(is|are|was|were|been|being)\s+\w+ed\b/gi)
  if (passiveVoiceMatches && passiveVoiceMatches.length > 3) {
    suggestions.push('Consider using more active voice to make your writing more engaging')
    grammarIssues++
  }
  
  // Check for long sentences
  const sentences = content.split(/[.!?]+/)
  const longSentences = sentences.filter(s => s.split(/\s+/).length > 25)
  if (longSentences.length > 0) {
    suggestions.push(`Found ${longSentences.length} sentence(s) that may be too long. Consider breaking them into shorter sentences.`)
    grammarIssues++
  }
  
  // Check for paragraph length
  if (paragraphCount > 0) {
    const avgWordsPerParagraph = wordCount / paragraphCount
    if (avgWordsPerParagraph > 200) {
      suggestions.push('Some paragraphs are quite long. Consider breaking them into smaller paragraphs for better readability.')
    }
  }
  
  // Check for repetitive words
  const words = content.toLowerCase().split(/\s+/)
  const wordFreq: Record<string, number> = {}
  words.forEach(word => {
    const cleanWord = word.replace(/[^\w]/g, '')
    if (cleanWord.length > 4) {
      wordFreq[cleanWord] = (wordFreq[cleanWord] || 0) + 1
    }
  })
  
  const repetitiveWords = Object.entries(wordFreq)
    .filter(([_, count]) => count > 5)
    .map(([word, count]) => ({ word, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 3)
  
  if (repetitiveWords.length > 0) {
    suggestions.push(`Consider using synonyms for frequently repeated words: ${repetitiveWords.map(w => w.word).join(', ')}`)
  }
  
  // Check for structure
  const hasTitle = content.length > 0 && content.split('\n')[0].length < 100
  const hasParagraphs = paragraphCount >= 2
  const hasConclusion = content.toLowerCase().includes('conclusion') || 
                        content.toLowerCase().includes('summary') ||
                        content.toLowerCase().includes('in conclusion')
  
  let structureScore = 50
  let structureFeedback = 'Document structure could be improved.'
  
  if (hasTitle) structureScore += 15
  if (hasParagraphs) structureScore += 20
  if (hasConclusion) structureScore += 15
  
  if (structureScore >= 80) {
    structureFeedback = 'Document has good structure with clear organization.'
  } else if (structureScore >= 60) {
    structureFeedback = 'Document structure is adequate but could benefit from clearer organization.'
  }
  
  // Identify strengths
  const strengths: string[] = []
  if (wordCount > 200) strengths.push('Comprehensive content with good detail')
  if (paragraphCount >= 3) strengths.push('Well-organized with multiple sections')
  if (readabilityScore >= 60) strengths.push('Good readability level')
  if (suggestions.length === 0) strengths.push('No major issues detected')
  
  // Identify weaknesses
  const weaknesses: string[] = []
  if (wordCount < 100) weaknesses.push('Content may be too brief')
  if (paragraphCount < 2) weaknesses.push('Could benefit from more structured paragraphs')
  if (readabilityScore < 50) weaknesses.push('Readability could be improved')
  if (grammarIssues > 0) weaknesses.push('Some grammar and style issues detected')
  
  // Calculate overall score
  const overallScore = Math.round(
    (readabilityScore * 0.3) +
    ((100 - Math.min(grammarIssues * 10, 50)) * 0.3) +
    (structureScore * 0.4)
  )
  
  return {
    score: overallScore,
    suggestions,
    strengths,
    weaknesses,
    readability: {
      level: readabilityLevel,
      score: Math.round(readabilityScore)
    },
    grammar: {
      issues: grammarIssues,
      suggestions: grammarSuggestions
    },
    structure: {
      score: structureScore,
      feedback: structureFeedback
    }
  }
}
