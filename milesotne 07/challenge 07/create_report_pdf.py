from pathlib import Path
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, KeepTogether

OUT = Path(__file__).with_name('ReturnMyStuff-MVP-Budget-Report.pdf')

def build():
    doc = SimpleDocTemplate(
        str(OUT), pagesize=letter, rightMargin=0.62*inch, leftMargin=0.62*inch,
        topMargin=0.42*inch, bottomMargin=0.42*inch,
        title='ReturnMyStuff MVP Budget Report', author='Manus AI'
    )
    styles = getSampleStyleSheet()
    styles.add(ParagraphStyle(name='TitleCustom', parent=styles['Title'], fontName='Helvetica-Bold', fontSize=20, leading=23, textColor=colors.HexColor('#12304A'), alignment=TA_CENTER, spaceAfter=8))
    styles.add(ParagraphStyle(name='Subtitle', parent=styles['Normal'], fontSize=8.8, leading=11, textColor=colors.HexColor('#52616B'), alignment=TA_CENTER, spaceAfter=18))
    styles.add(ParagraphStyle(name='SectionCustom', parent=styles['Heading2'], fontName='Helvetica-Bold', fontSize=12.5, leading=15, textColor=colors.HexColor('#087E8B'), spaceBefore=12, spaceAfter=7))
    styles.add(ParagraphStyle(name='BodyCustom', parent=styles['BodyText'], fontName='Helvetica', fontSize=8.7, leading=11.5, textColor=colors.HexColor('#263238'), spaceAfter=8))
    styles.add(ParagraphStyle(name='Small', parent=styles['BodyText'], fontSize=8, leading=10, textColor=colors.HexColor('#52616B')))
    styles.add(ParagraphStyle(name='QuoteCustom', parent=styles['BodyText'], fontName='Helvetica-Oblique', fontSize=8.8, leading=11, textColor=colors.HexColor('#12304A'), leftIndent=14, rightIndent=14, borderColor=colors.HexColor('#F4A261'), borderWidth=1, borderPadding=8, spaceBefore=5, spaceAfter=6))

    story = []
    story.append(Paragraph('ReturnMyStuff MVP Budget Report', styles['TitleCustom']))
    story.append(Paragraph('The 40-Point Sprint | Challenge #7', styles['Subtitle']))
    meta = Table([[Paragraph('<b>Role</b><br/>Lead Engineer', styles['Small']), Paragraph('<b>Sprint capacity</b><br/>40 Story Points', styles['Small']), Paragraph('<b>Decision standard</b><br/>Core workflow first', styles['Small'])]], colWidths=[2.2*inch, 2.2*inch, 2.2*inch])
    meta.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,-1),colors.HexColor('#EAF6F6')),('BOX',(0,0),(-1,-1),0.6,colors.HexColor('#B7DDE0')),('INNERGRID',(0,0),(-1,-1),0.4,colors.white),('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(-1,-1),9),('RIGHTPADDING',(0,0),(-1,-1),9),('TOPPADDING',(0,0),(-1,-1),7),('BOTTOMPADDING',(0,0),(-1,-1),7)]))
    story += [meta, Spacer(1, 10)]

    story.append(Paragraph('Step 1 — MVP Feature Selection', styles['SectionCustom']))
    story.append(Paragraph('The MVP selects the smallest coherent feature set that supports the complete core workflow: recording an item and borrower, viewing active loans, and reminding the borrower.', styles['BodyCustom']))
    rows = [[Paragraph('<b>Selected feature</b>', styles['Small']), Paragraph('<b>Points</b>', styles['Small']), Paragraph('<b>MVP responsibility</b>', styles['Small'])],
        ['Manual Text & Photo Upload', '5', 'Records the item name, borrower, and optional photo with minimal complexity.'],
        ['Inventory Dashboard', '15', 'Shows all currently lent items, who has each item, and how long it has been out.'],
        ['1-Click “Polite Nudge” SMS Button', '10', 'Lets the lender send a friendly return reminder to the borrower.'],
        ['Push Notification Due Dates', '10', 'Adds automatic reminders as a due date approaches, reducing forgotten returns.'],
        [Paragraph('<b>Total</b>', styles['BodyCustom']), Paragraph('<b>40</b>', styles['BodyCustom']), Paragraph('<b>Exactly within the sprint budget.</b>', styles['BodyCustom'])]]
    table = Table(rows, colWidths=[2.3*inch, 0.62*inch, 3.68*inch], repeatRows=1)
    table.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,0),colors.HexColor('#12304A')),('TEXTCOLOR',(0,0),(-1,0),colors.white),('FONTNAME',(0,0),(-1,0),'Helvetica-Bold'),('FONTSIZE',(0,0),(-1,-1),7.8),('LEADING',(0,0),(-1,-1),9.5),('GRID',(0,0),(-1,-1),0.35,colors.HexColor('#C9D6DC')),('ROWBACKGROUNDS',(0,1),(-1,-2),[colors.white,colors.HexColor('#F5F9FA')]),('BACKGROUND',(0,-1),(-1,-1),colors.HexColor('#FFF4E5')),('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(-1,-1),7),('RIGHTPADDING',(0,0),(-1,-1),7),('TOPPADDING',(0,0),(-1,-1),6),('BOTTOMPADDING',(0,0),(-1,-1),6)]))
    story += [table, Spacer(1, 9)]
    story.append(Paragraph('This selection covers the three required user actions in sequence. A lender can create a loan record, review the outstanding-loan list, and initiate a reminder. Due-date notifications strengthen the reminder workflow without displacing any core capability.', styles['BodyCustom']))

    story.append(Paragraph('Step 2 — Smart Engineering Trade-Off', styles['SectionCustom']))
    story.append(Paragraph('I did not choose the <b>AI Photo Auto-Categorizer</b>, which costs 30 points, because automatic identification is a convenience rather than a requirement for tracking a loan. Instead, I chose <b>Manual Text & Photo Upload</b> for 5 points. A simple item name and optional photo capture the information the product needs, while avoiding AI integration, model errors, extra infrastructure, and testing overhead. This trade-off saves 25 points and leaves enough capacity for the dashboard, SMS reminder, and due-date notifications required for a useful first release.', styles['BodyCustom']))

    story.append(Paragraph('Step 3 — Scope Creep Callout', styles['SectionCustom']))
    story.append(Paragraph('The <b>Blockchain Collateral System</b> should not be included in the MVP. At 40 points, it consumes the entire sprint budget while still failing to provide the basic ability to record, view, or remind users about lent items. It introduces wallet, custody, transaction, security, and recovery concerns before the product has validated whether students need digital collateral. It is a classic Day-1 scope-creep trap: technically impressive, expensive, and unrelated to the minimum workflow that makes ReturnMyStuff useful.', styles['BodyCustom']))

    story.append(Paragraph('Engineering Decision Summary', styles['SectionCustom']))
    story.append(Paragraph('The release prioritizes a dependable end-to-end workflow over novelty. The selected features use every available point, but none is a budget-buster or a prerequisite for infrastructure the MVP does not yet need. In-app chat, the public trust leaderboard, AI categorization, and blockchain collateral remain intentionally deferred until usage demonstrates a clear need and the team can fund them without putting the core product at risk.', styles['BodyCustom']))
    story.append(Paragraph('“Launch principle: ship the smallest product that completes the user’s job, then use evidence from real users to decide what earns the next sprint’s budget.”', styles['QuoteCustom']))
    story.append(Paragraph('Submission checklist: selected features included; total calculated; one trade-off explained; one scope-creep feature rejected; total does not exceed 40 points.', styles['Small']))
    doc.build(story)
    print(OUT)

if __name__ == '__main__':
    build()
