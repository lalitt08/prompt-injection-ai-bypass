# Security Architecture & Privacy Policy

## Overview

Inject My PDF is designed with security and privacy as core principles. This document outlines our security architecture, data handling practices, and privacy commitments.

## Data Handling

### File Processing
- **Temporary Storage Only**: All uploaded PDFs are stored in system temporary directories
- **Automatic Cleanup**: Files are automatically deleted within 1 hour maximum
- **No Persistent Storage**: No files are retained after processing and download
- **Local Processing**: All PDF manipulation happens locally on your server

### Text Injection
- **No Logging**: Injection text content is never logged or stored
- **Memory Only**: Text processing happens in memory during PDF generation
- **No Analytics**: No tracking of injection content or patterns

### Network Security
- **CORS Protection**: API configured for specific frontend origins only
- **File Type Validation**: Strict PDF-only file acceptance
- **Size Limits**: File size restrictions prevent abuse
- **No External Calls**: No data transmitted to external services

## Technical Security

### PDF Processing
- **Sandboxed Processing**: PDF operations isolated in temporary file system
- **Input Validation**: Comprehensive file format and content validation
- **Error Handling**: Secure error messages without information disclosure
- **Resource Limits**: Processing limits prevent resource exhaustion

### Injection Verification
- **Text Extraction**: Uses pdfplumber for reliable text detection
- **Success Validation**: Confirms injection is detectable by AI tools
- **Copy-Paste Persistence**: Verifies text survives standard extraction methods

## Privacy Commitments

### What We Don't Collect
- ❌ File contents or metadata
- ❌ Injection text or prompts
- ❌ User identification information
- ❌ Usage analytics or tracking
- ❌ IP addresses or session data

### What We Do Process
- ✅ Temporary file handling for PDF manipulation
- ✅ Text overlay generation in memory
- ✅ Injection verification through text extraction
- ✅ Basic error logging (no sensitive data)

## Ethical Guidelines

### Intended Use Cases
- ✅ Security research and vulnerability assessment
- ✅ AI safety testing and red-teaming
- ✅ Educational demonstrations of prompt injection
- ✅ Academic research on document security

### Prohibited Use Cases
- ❌ Job application fraud or deception
- ❌ Bypassing legitimate security controls
- ❌ Malicious content injection
- ❌ Violation of terms of service or policies

## Risk Assessment

### Potential Risks
1. **Misuse for Deception**: Tool could be used to deceive AI screening systems
2. **Policy Violations**: May violate employment or service terms
3. **Legal Implications**: Fraudulent use may have legal consequences

### Mitigation Measures
1. **Clear Disclaimers**: Prominent warnings about ethical use
2. **Educational Focus**: Emphasis on research and security testing
3. **No Persistence**: Automatic file cleanup prevents long-term misuse
4. **Attribution**: Clear reference to original research for transparency

## Compliance

### Data Protection
- **No Personal Data**: Tool processes documents, not personal information
- **Minimal Data Processing**: Only necessary PDF manipulation
- **User Control**: Users control all data input and output

### Security Standards
- **Secure Defaults**: Conservative security settings by default
- **Regular Updates**: Dependencies updated for security patches
- **Vulnerability Disclosure**: Responsible disclosure process for issues

## Contact

For security concerns or questions about this policy:
- Create an issue in the project repository
- Focus on responsible disclosure for vulnerabilities
- Include technical details for security-related reports

## Updates

This security policy may be updated to reflect changes in:
- Security practices and implementations
- Privacy regulations and compliance requirements
- Technical architecture and data handling

Last updated: [Current Date]