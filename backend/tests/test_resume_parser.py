import io
import zipfile
from django.test import TestCase
from django.core.files.uploadedfile import SimpleUploadedFile
from applications.resume_parser import extract_text_from_pdf_stream, parse_uploaded_resume
from pypdf import PdfWriter

class ResumeParserTests(TestCase):
    def test_plain_text_resume_parsing_strips_nul_bytes(self):
        text_content = b"John Doe\x00\nSoftware Engineer\nSkills: Python, Django, Docker, Kubernetes"
        uploaded = SimpleUploadedFile("resume.txt", text_content, content_type="text/plain")
        result = parse_uploaded_resume(uploaded)
        
        self.assertEqual(result['filename'], 'resume.txt')
        self.assertIn("Python, Django", result['extracted_text'])
        self.assertNotIn("\x00", result['extracted_text'])
        self.assertGreater(result['word_count'], 5)

    def test_docx_resume_parsing(self):
        buf = io.BytesIO()
        with zipfile.ZipFile(buf, 'w') as zf:
            zf.writestr(
                'word/document.xml',
                '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'
                '<w:body><w:p><w:r><w:t>Jane Smith Senior React Engineer</w:t></w:r></w:p></w:body>'
                '</w:document>'
            )
        buf.seek(0)
        uploaded = SimpleUploadedFile("resume.docx", buf.read(), content_type="application/vnd.openxmlformats-officedocument.wordprocessingml.document")
        result = parse_uploaded_resume(uploaded)
        self.assertEqual(result['file_extension'], 'docx')
        self.assertIn("Jane Smith Senior React Engineer", result['extracted_text'])

    def test_pdf_resume_parsing(self):
        # Generate a small in-memory test PDF
        writer = PdfWriter()
        writer.add_blank_page(width=72, height=72)
        stream = io.BytesIO()
        writer.write(stream)
        stream.seek(0)

        uploaded = SimpleUploadedFile("test_resume.pdf", stream.read(), content_type="application/pdf")
        result = parse_uploaded_resume(uploaded)
        
        self.assertEqual(result['filename'], 'test_resume.pdf')
        self.assertEqual(result['file_extension'], 'pdf')
