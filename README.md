# Document Platform Prototype

A modern web platform featuring document generation capabilities and AI-enabled document review functionalities. Built with Next.js, React, TypeScript, and Tailwind CSS.

## Features

### 📄 Document Generation
- **Template Library**: Pre-built templates for contracts, reports, and business letters
- **Custom Documents**: Create documents from scratch with customizable title, author, and content
- **PDF Export**: Generate professional PDF documents with proper formatting and page numbers
- **Real-time Word Count**: Track document length as you type

### 🤖 AI Document Review
- **Comprehensive Analysis**: Get detailed insights on readability, grammar, and structure
- **Smart Suggestions**: Receive AI-powered recommendations for improvement
- **Score System**: Overall quality score with breakdown by category
- **Strengths & Weaknesses**: Identify what works well and what needs improvement

## Tech Stack

- **Framework**: Next.js 14 (React)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **PDF Generation**: jsPDF
- **Icons**: Lucide React
- **AI Review**: Custom analysis engine (ready for OpenAI integration)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main page with tab navigation
│   └── globals.css         # Global styles
├── components/
│   ├── DocumentGenerator.tsx  # Document creation interface
│   └── DocumentReviewer.tsx   # AI review interface
├── lib/
│   ├── documentGenerator.ts   # PDF generation logic
│   └── aiReviewer.ts          # AI review analysis
└── package.json
```

## Usage

### Generating Documents

1. Navigate to the "Generate Document" tab
2. Optionally select a template (Contract, Report, or Letter)
3. Fill in the document title, author, date, and content
4. Click "Generate & Download PDF" to create and download your document

### Reviewing Documents

1. Navigate to the "AI Review" tab
2. Paste or type your document content
3. Click "Review Document with AI"
4. Review the comprehensive analysis including:
   - Overall quality score
   - Readability assessment
   - Grammar and style check
   - Structure evaluation
   - Strengths and weaknesses
   - AI-powered suggestions

## Features in Detail

### Document Templates

- **Contract Template**: Service agreement template with sections for services, terms, compensation, and termination
- **Report Template**: Project report template with executive summary, methodology, findings, and recommendations
- **Letter Template**: Business letter template with proper formatting

### AI Review Capabilities

The AI review system analyzes:
- **Readability**: Calculates reading level and ease score
- **Grammar**: Detects passive voice, long sentences, and style issues
- **Structure**: Evaluates organization, paragraph structure, and flow
- **Content Quality**: Identifies repetitive words and suggests improvements

## Future Enhancements

- Integration with OpenAI API for more advanced AI analysis
- Additional document templates
- Document history and version control
- User authentication and document storage
- Collaborative editing features
- Export to multiple formats (Word, HTML)
- Advanced formatting options

## License

This is a prototype project for demonstration purposes.

## Support

For questions or issues, please refer to the project documentation or contact the development team.
