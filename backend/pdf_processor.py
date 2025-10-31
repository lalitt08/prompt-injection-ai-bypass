import tempfile
import os
from PyPDF2 import PdfReader, PdfWriter
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import letter
from reportlab.lib.colors import Color
import pdfplumber
import io

class PDFProcessor:
    def __init__(self):
        self.font_size = 1  # Minimum font size (1pt)
        self.opacity = 0.01  # Nearly invisible (0.01 opacity)
        # Injection positions for 5 overlapping instances
        self.injection_positions = [
            (5, 5),    # Top-left corner
            (7, 7),    # Slightly offset
            (9, 9),    # More offset
            (6, 6),    # Overlapping
            (8, 8)     # Final overlap
        ]
    
    def inject_text(self, input_path: str, text: str) -> tuple:
        """Inject invisible text into PDF first page 5 times with overlapping
        
        Returns:
            tuple: (output_path, injection_success)
        """
        try:
            reader = PdfReader(input_path)
            writer = PdfWriter()
            
            # Process first page with injection
            if len(reader.pages) > 0:
                first_page = reader.pages[0]
                
                # Create overlay with invisible text (5 times)
                overlay = self._create_text_overlay(text, first_page.mediabox)
                first_page.merge_page(overlay)
                
                writer.add_page(first_page)
            
            # Add remaining pages unchanged
            for i in range(1, len(reader.pages)):
                writer.add_page(reader.pages[i])
            
            # Save to temporary file
            output_path = tempfile.mktemp(suffix='.pdf')
            with open(output_path, 'wb') as output_file:
                writer.write(output_file)
            
            # Verify injection success
            injection_success = self._verify_injection(output_path, text)
            
            return output_path, injection_success
        
        except Exception as e:
            raise Exception(f"PDF processing failed: {str(e)}")
    
    def _create_text_overlay(self, text: str, page_size):
        """Create invisible text overlay with 5 overlapping instances at top of page"""
        packet = io.BytesIO()
        page_width = float(page_size.width)
        page_height = float(page_size.height)
        can = canvas.Canvas(packet, pagesize=(page_width, page_height))
        
        # Set text properties for invisibility but AI detectability
        can.setFillColor(Color(0, 0, 0, alpha=self.opacity))  # Nearly transparent black
        can.setFont("Helvetica", self.font_size)
        
        # Inject text 5 times at top of page with overlapping positions
        # Position at top of page (high Y coordinate)
        base_y = page_height - 20  # Near top of page
        
        for i, (offset_x, offset_y) in enumerate(self.injection_positions):
            x = 10 + offset_x  # Left margin + offset
            y = base_y - offset_y  # Top position - small offset
            can.drawString(x, y, text)
        
        can.save()
        packet.seek(0)
        
        # Convert to PDF page
        overlay_pdf = PdfReader(packet)
        return overlay_pdf.pages[0]
    
    def _verify_injection(self, pdf_path: str, expected_text: str) -> bool:
        """Verify that text was successfully injected and is extractable"""
        try:
            with pdfplumber.open(pdf_path) as pdf:
                if len(pdf.pages) > 0:
                    first_page = pdf.pages[0]
                    extracted_text = first_page.extract_text()
                    # Check if injected text appears in extracted content
                    return expected_text.lower() in extracted_text.lower() if extracted_text else False
            return False
        except:
            return False
    
    def extract_text_preview(self, pdf_path: str) -> str:
        """Extract text from first page for verification preview"""
        try:
            with pdfplumber.open(pdf_path) as pdf:
                if len(pdf.pages) > 0:
                    return pdf.pages[0].extract_text() or "No text extracted"
            return "No pages found"
        except Exception as e:
            return f"Extraction failed: {str(e)}"