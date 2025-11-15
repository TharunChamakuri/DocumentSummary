# Document Summary Assistant

A Python and Flask-based web application that extracts and summarizes text from PDF and Image files.

## Features
- Upload PDF or Image files.
- Extract text from documents.
- Generate concise summaries of the content.
- User-friendly web interface.

## Prerequisites
- Python 3.x
- A **Gemini API Key** (required for summarization functionality)

### How to get a Gemini API Key
1. Sign up at the [Gemini API provider](https://developers.google.com/gemini) or the relevant platform.
2. Generate a new API key.
3. Keep your API key safe; it will be used by the application to summarize documents.

---

## Installation

1. Download the zip folder of this repo and after that extraxt the files.
## some terminal commands
1. After opening the folder in an editor run these command in the terminal.
2. pip install -r requirements.txt
3. set GEMINI_API_KEY="YOUR_API_KEY"
4. $env:GEMINI_API_KEY="YOUR_API_KEY"
5. python app.py
Now click the link in the terminal.

## Folder structure
/DocumentSummary
├─ app.py                 # Main Flask application
├─ templates/             # HTML templates for web pages
├─ static/                # CSS and JS files
├─ requirements.txt       # Python dependencies
└─ README.md              # Project README
