import fitz  
def extract_text_from_pdf(pdf_path):
    doc = fitz.open(pdf_path)
    
    for page_num in range(len(doc)):
        page = doc.load_page(page_num) 
        text = page.get_text() 
        
        print(f"--- Page {page_num + 1} ---")
        print(text)
        print("\n\n")  
        print(len(text), len(text.split()))
        print(f"--- Page {page_num + 1} END---"))
if __name__ == '__main__':
    pdf_path = input("Enter the path to your PDF: ")  
    extract_text_from_pdf(pdf_path)

# def prime_score(arr):
#     scr = []
#     for i in range(len(arr)):
#         s = 0
#         temp = arr[i]
#         for j in range(2, int(arr[i]**0.5) + 1):
#             if temp % j == 0:  # Check if divisible by j
#                 s += 1
#                 while temp % j == 0:  # Divide temp by j as long as it's divisible
#                     temp //= j
#         if temp > 1:  # If temp is still greater than 1, it's a prime factor
#             s += 1
#         scr.append([arr[i], s])
#     return scr

# def LeftRight(arr):
#     n = len(arr)
#     l = [-1]*len(arr)
#     r = [n]*len(arr)
#     # first left[i]: nearest index to the left where the prime score is greater than or equal to s[i] (set to -1 if none).
#     for i in range(1,n-1):
#         for j in range(i-1,-1,-1):
#             if arr[j][1] >= arr[i][1]:
#                 l[i] = j
#                 break
#         for k in range(i+1,n):
#             if arr[k][1] >= arr[i][1]:
#                 l[i] = k
#                 break
#     print(l)
#     print(r)


# if __name__ == "__main__":
#     nums = [19,12,14,6,10,18]
#     l = prime_score(nums)
    sorted_l = sorted(l, key=lambda x: (-x[1], -x[0]))
    print(l, "\n", sorted_l)
    LeftRight(l)