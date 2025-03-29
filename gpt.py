import openai
import fitz  # PyMuPDF
from dotenv import load_dotenv
import os
import time  # Importing time to add a delay

# Load environment variables from the .env file
load_dotenv()

# Get the OpenAI API key from the environment
openai.api_key = os.getenv("OPENAI_API_KEY")

def extract_text_from_pdf(pdf_path):
    """Extracts text from the PDF using PyMuPDF (fitz)."""
    doc = fitz.open(pdf_path)
    text = ""
    
    # Loop through each page to extract text
    for page_num in range(len(doc)):
        page = doc.load_page(page_num)
        text += page.get_text()  # Concatenate text from each page
    
    return text

def generate_text_with_openai(text):
    """Generate refined or summarized text using OpenAI's GPT model."""
    prompt = f"Please summarize or rephrase the following content to make it more readable:\n\n{text}"

    # Retry logic for rate limiting
    retries = 5  # Number of retries before giving up
    for attempt in range(retries):
        try:
            # Use the new models gpt-3.5-turbo or gpt-4
            response = openai.completions.create(
                model="gpt-3.5-turbo",  # Or use 'gpt-4' if you have access to GPT-4
                prompt=prompt,
                max_tokens=500,  # Limit the response length
                temperature=0.7  # Controls the randomness of the output
            )

            # Get the generated text from the response
            refined_text = response['choices'][0]['text'].strip()
            return refined_text

        except openai.RateLimitError as e:
            print(f"Rate limit error encountered: {e}. Retrying in 10 seconds...")
            time.sleep(10)  # Wait for 10 seconds before retrying
        except Exception as e:
            print(f"An error occurred: {e}")
            break  # Exit the loop if it's an error other than rate limit

    return "Failed to generate response after multiple retries."

if __name__ == "__main__":
    # Prompt the user to input the path to the PDF
    pdf_path = input("Enter the path to your PDF: ")  
    
    # Extract text from the PDF
    extracted_text = extract_text_from_pdf(pdf_path)
    
    if extracted_text:
        print("\nOriginal Extracted Text (first 500 characters):\n")
        print(extracted_text[:500])  # Display the first 500 characters of the extracted text
        
        # Generate refined or summarized text using OpenAI
        refined_text = generate_text_with_openai(extracted_text)
        
        print("\nRefined Text (Summary or Rephrased):\n")
        print(refined_text)  # Display the refined output
    else:
        print("No text extracted from the PDF.")
