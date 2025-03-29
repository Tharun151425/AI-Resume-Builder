import fitz  

def extract_text_from_pdf(pdf_path):
    doc = fitz.open(pdf_path)
    
    for page_num in range(len(doc)):
        page = doc.load_page(page_num) 
        text = page.get_text() 
        
        print(f"--- Page {page_num + 1} ---")
        print(text)
        print("\n\n")  
        print(f"--- Page {page_num + 1} END---")

if __name__ == "__main__":
    pdf_path = input("Enter the path to your PDF: ")  
    extract_text_from_pdf(pdf_path)