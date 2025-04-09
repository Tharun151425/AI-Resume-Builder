import os
from dotenv import load_dotenv
import fitz  
import google.genai as genai

load_dotenv()

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

def extract_text_from_pdf(pdf_path):
    doc = fitz.open(pdf_path)
    extracted_text = ""

    for page_num in range(len(doc)):
        page = doc.load_page(page_num) 
        text = page.get_text() 
        extracted_text += f"--- Page {page_num + 1} ---\n{text}\n\n"
    
    return extracted_text

def refine_resume_with_gemini(extracted_text):
    response = client.models.generate_content(
        model="gemini-2.0-flash", 
        contents=f"{userinput}:\n\n{extracted_text}"
    )

    # Return the refined text from Gemini API
    return response.text

if __name__ == "__main__":
    # Get the PDF path from user input
    pdf_path = input("Enter the path to your PDF: ")

    # Step 1: Extract text from the PDF
    extracted_text = extract_text_from_pdf(pdf_path)

    # Print the first 500 characters of the extracted text for preview
    print("Original Extracted Text (first 500 characters):")
    print(extracted_text[:500])

    # Step 2: Refine the extracted text using Gemini API
    refined_text = refine_resume_with_gemini(extracted_text)

    # Print the refined resume text
    print("\nRefined Resume Text:")
    print(refined_text)
