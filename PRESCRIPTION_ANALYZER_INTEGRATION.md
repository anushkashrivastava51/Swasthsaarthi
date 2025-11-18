# Prescription Analyzer - Integration Guide

## Overview
Modular prescription analysis component with OCR extraction, structured parsing, and multilingual translation supporting 11 Indian languages.

## Features
- **OCR Extraction**: AI-powered text extraction from PDF/JPG/PNG files
- **Smart Parsing**: Extracts medicines, dosages, timing, warnings
- **Multilingual Translation**: Supports 11 languages with medicine name preservation
- **Privacy-First**: 24-hour data retention, secure processing
- **Accessible UI**: WCAG compliant with keyboard navigation

## Frontend Integration

### 1. Add Component Scripts to HTML
```html
<!-- In dashboard.html or your page -->
<script type="text/babel" src="utils/prescriptionOCREngine.js"></script>
<script type="text/babel" src="utils/prescriptionParser.js"></script>
<script type="text/babel" src="utils/prescriptionTranslationEngine.js"></script>
<script type="text/babel" src="components/ProcessingState.js"></script>
<script type="text/babel" src="components/ExtractedTab.js"></script>
<script type="text/babel" src="components/StructuredTab.js"></script>
<script type="text/babel" src="components/TranslatedTab.js"></script>
<script type="text/babel" src="components/ResultsDisplay.js"></script>
<script type="text/babel" src="components/PrescriptionInput.js"></script>
<script type="text/babel" src="components/PrescriptionAnalyzer.js"></script>
```

### 2. Mount Component
```javascript
// In your app.js or dashboard-app.js
<PrescriptionAnalyzer />
```

### 3. Styling
Component uses existing card styles. Ensure these classes exist:
```css
.card {
  @apply bg-white rounded-xl shadow-lg p-6;
}
```

## Supported Languages
- English (en)
- Hindi (hi)
- Marathi (mr)
- Gujarati (gu)
- Telugu (te)
- Tamil (ta)
- Malayalam (ml)
- Bengali (bn)
- Kannada (kn)
- Punjabi (pa)
- Urdu (ur)

## Data Flow

### 1. Upload/Input
User uploads file OR pastes text → Validation → Consent check

### 2. OCR Extraction
```javascript
const text = await extractPrescriptionText(file);
// Returns: Raw extracted text string
```

### 3. Parsing
```javascript
const parsed = await parsePrescription(text);
// Returns: Structured prescription object
```

### 4. Translation
```javascript
const translated = await translatePrescription(parsed, targetLang, keepNames);
// Returns: Translated prescription data
```

## Output Schema

### Parsed Prescription
```json
{
  "confidence": 0.85,
  "medicines": [
    {
      "name": "Paracetamol",
      "dose": "500 mg",
      "form": "tablet",
      "frequency": "twice daily",
      "timing": "after meals",
      "duration": "5 days",
      "notes": "Take with water",
      "uncertain": false
    }
  ],
  "warnings": ["Do not take with alcohol"],
  "doctor_notes": "Rest and fluids"
}
```

### Translated Output
```json
{
  "language": "Hindi",
  "translated_prescription": "पूर्ण अनुवादित पाठ...",
  "translated_structured": {
    "medicines": [...]
  }
}
```

## Security & Privacy

### File Validation
- Max size: 10MB
- Allowed types: PDF, JPG, PNG
- Client-side validation before upload

### Data Retention
- Prescriptions processed in memory
- No persistent storage by default
- 24-hour retention if caching enabled

### Privacy Notice
Built-in consent checkbox:
"Prescriptions are securely processed and deleted after 24 hours"

## Error Handling

### Low Confidence Warning
Shown when OCR confidence < 0.6:
"Parts of this prescription are unclear — please re-upload or correct manually"

### File Errors
- Invalid file type → "Please upload JPG, PNG, or PDF file"
- File too large → "File size must be less than 10MB"
- No input → "Please upload a file or enter text"

## Customization

### Change Languages
Edit `languages` array in `PrescriptionAnalyzer.js`:
```javascript
const languages = [
    {code: 'xx', name: 'Language Name'},
    // Add more...
];
```

### Adjust Confidence Threshold
In `ExtractedTab.js`, modify:
```javascript
{confidence < 0.6 && (
  // Warning display
)}
```

### Custom Styling
Override card styles or add custom classes:
```css
[data-name="prescription-analyzer"] {
  /* Custom styles */
}
```

## Testing

### Test with Sample Prescription
```javascript
// Manual text input test
const sampleText = `
Dr. John Smith
Patient: Jane Doe

1. Paracetamol 500mg - 1 tablet twice daily after meals for 5 days
2. Amoxicillin 250mg - 1 capsule three times daily for 7 days
3. Cough syrup - 2 teaspoons when needed

Warnings: Complete the full course of antibiotics
`;
```

### Test Translation
1. Upload sample prescription
2. Select target language
3. Click "Analyze & Translate"
4. Verify structured output
5. Check translated text accuracy

## Performance

### Optimization Tips
- Files processed client-side (no server upload delay)
- AI calls cached in session
- Lazy load translation (only when requested)

### Expected Processing Times
- OCR extraction: 2-4 seconds
- Parsing: 1-2 seconds
- Translation: 2-3 seconds
- Total: 5-9 seconds average

## Accessibility Features
- Labeled form inputs
- Keyboard navigation
- ARIA roles and labels
- Screen reader compatible
- Error announcements

## Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Dependencies
- React 18
- TailwindCSS
- Lucide Icons
- AI Agent (invokeAIAgent function)

## Troubleshooting

### OCR Not Working
- Check file format and size
- Verify image quality
- Try manual text input as fallback

### Translation Errors
- Verify target language code
- Check internet connection
- Review AI agent configuration

### Parsing Issues
- Validate prescription format
- Check for handwriting quality
- Use manual correction if needed

## Future Enhancements
- Batch processing for multiple files
- Voice input for prescriptions
- Text-to-speech for translations
- Offline mode with cached translations
- PDF generation for translated prescriptions