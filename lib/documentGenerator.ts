import jsPDF from 'jspdf'

export interface DocumentData {
  title: string
  content: string
  author?: string
  date?: string
  type?: string
}

export const generatePDF = async (data: DocumentData): Promise<Blob> => {
  const doc = new jsPDF()
  
  // Set font
  doc.setFontSize(20)
  doc.setFont('helvetica', 'bold')
  
  // Title
  doc.text(data.title, 20, 30)
  
  // Metadata
  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  const metadata = []
  if (data.author) metadata.push(`Author: ${data.author}`)
  if (data.date) metadata.push(`Date: ${data.date}`)
  if (data.type) metadata.push(`Type: ${data.type}`)
  
  if (metadata.length > 0) {
    doc.text(metadata.join(' | '), 20, 40)
  }
  
  // Content
  doc.setFontSize(12)
  const lines = doc.splitTextToSize(data.content, 170)
  let yPosition = 55
  
  lines.forEach((line: string) => {
    if (yPosition > 270) {
      doc.addPage()
      yPosition = 20
    }
    doc.text(line, 20, yPosition)
    yPosition += 7
  })
  
  // Footer
  const pageCount = doc.getNumberOfPages()
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i)
    doc.setFontSize(8)
    doc.text(
      `Page ${i} of ${pageCount}`,
      doc.internal.pageSize.getWidth() / 2,
      doc.internal.pageSize.getHeight() - 10,
      { align: 'center' }
    )
  }
  
  return doc.output('blob')
}

export const documentTemplates = {
  contract: {
    title: 'Service Agreement',
    content: `This Service Agreement ("Agreement") is entered into on [DATE] between [PARTY A] and [PARTY B].

1. SERVICES
The Provider agrees to provide the following services:
- [Service description 1]
- [Service description 2]
- [Service description 3]

2. TERM
This Agreement shall commence on [START DATE] and continue until [END DATE], unless terminated earlier in accordance with this Agreement.

3. COMPENSATION
The Client agrees to pay the Provider [AMOUNT] for the services rendered, payable [PAYMENT TERMS].

4. TERMINATION
Either party may terminate this Agreement with [NOTICE PERIOD] days written notice.

5. GOVERNING LAW
This Agreement shall be governed by the laws of [JURISDICTION].

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first written above.`,
    type: 'Contract'
  },
  report: {
    title: 'Project Report',
    content: `PROJECT REPORT

Executive Summary
This report provides an overview of the [PROJECT NAME] project, including objectives, methodology, findings, and recommendations.

1. INTRODUCTION
[Project introduction and background information]

2. OBJECTIVES
The primary objectives of this project were:
- Objective 1
- Objective 2
- Objective 3

3. METHODOLOGY
[Description of methods and approaches used]

4. FINDINGS
Key findings from the project include:
- Finding 1
- Finding 2
- Finding 3

5. RECOMMENDATIONS
Based on the findings, the following recommendations are proposed:
- Recommendation 1
- Recommendation 2
- Recommendation 3

6. CONCLUSION
[Summary and conclusion]

Prepared by: [AUTHOR NAME]
Date: [DATE]`,
    type: 'Report'
  },
  letter: {
    title: 'Business Letter',
    content: `[DATE]

[RECIPIENT NAME]
[RECIPIENT ADDRESS]

Dear [RECIPIENT NAME],

Subject: [SUBJECT LINE]

I am writing to [PURPOSE OF LETTER].

[Main body paragraph 1]

[Main body paragraph 2]

[Main body paragraph 3]

I look forward to [NEXT STEPS OR CLOSING STATEMENT].

Sincerely,

[SENDER NAME]
[SENDER TITLE]
[SENDER CONTACT INFORMATION]`,
    type: 'Letter'
  }
}
