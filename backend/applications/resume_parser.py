import io
import re
import zipfile
import xml.etree.ElementTree as ET
from pypdf import PdfReader


def _sanitize_text(text: str) -> str:
    """Removes NUL bytes and normalizes whitespace so database inserts never fail."""
    if not text:
        return ""
    cleaned = text.replace("\x00", "")
    cleaned = re.sub(r"[ \t]+", " ", cleaned)
    cleaned = re.sub(r"\n{3,}", "\n\n", cleaned)
    return cleaned.strip()


def extract_text_from_pdf_stream(stream) -> str:
    """
    Extracts raw text content from a PDF file stream or bytes object.
    Supports in-memory file uploads (InMemoryUploadedFile, TemporaryUploadedFile, bytes).
    """
    try:
        if isinstance(stream, bytes):
            stream = io.BytesIO(stream)
        elif hasattr(stream, 'read'):
            stream.seek(0)
            content = stream.read()
            stream.seek(0)
            if isinstance(content, bytes):
                stream = io.BytesIO(content)
            else:
                return _sanitize_text(str(content))

        reader = PdfReader(stream)
        text_parts = []
        for page in reader.pages:
            page_text = page.extract_text()
            if page_text:
                text_parts.append(page_text)

        return _sanitize_text("\n".join(text_parts))
    except Exception as e:
        print(f"[ResumeParser] Error reading PDF: {e}")
        return ""


def extract_text_from_docx_stream(stream) -> str:
    """Extracts readable text from a .docx ZIP archive's word/document.xml."""
    try:
        if isinstance(stream, bytes):
            stream = io.BytesIO(stream)
        elif hasattr(stream, 'read'):
            stream.seek(0)
            content = stream.read()
            stream.seek(0)
            if not isinstance(content, bytes):
                return ""
            stream = io.BytesIO(content)

        with zipfile.ZipFile(stream) as zf:
            if 'word/document.xml' not in zf.namelist():
                return ""
            xml_bytes = zf.read('word/document.xml')

        root = ET.fromstring(xml_bytes)
        paragraphs = []
        for elem in root.iter():
            if elem.tag.endswith('}p'):
                texts = [t.text for t in elem.iter() if t.tag.endswith('}t') and t.text]
                if texts:
                    paragraphs.append("".join(texts))
        return _sanitize_text("\n".join(paragraphs))
    except Exception as e:
        print(f"[ResumeParser] Error reading DOCX: {e}")
        return ""


def parse_uploaded_resume(uploaded_file) -> dict:
    """
    Parses an uploaded resume file and returns extracted text and metadata.
    """
    filename = getattr(uploaded_file, 'name', '') or 'resume.pdf'
    ext = filename.split('.')[-1].lower() if '.' in filename else ''

    extracted_text = ""
    if ext == 'pdf':
        extracted_text = extract_text_from_pdf_stream(uploaded_file)
    elif ext == 'docx':
        extracted_text = extract_text_from_docx_stream(uploaded_file)
    else:
        try:
            if hasattr(uploaded_file, 'read'):
                uploaded_file.seek(0)
                raw = uploaded_file.read()
                uploaded_file.seek(0)
                decoded = raw.decode('utf-8', errors='ignore') if isinstance(raw, bytes) else str(raw)
                extracted_text = _sanitize_text(decoded)
        except Exception as e:
            print(f"[ResumeParser] Plain text read error: {e}")

    return {
        'filename': filename,
        'file_extension': ext,
        'extracted_text': extracted_text,
        'character_count': len(extracted_text),
        'word_count': len(extracted_text.split()) if extracted_text else 0
    }
