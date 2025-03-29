import cv2
import tkinter as tk
from PIL import Image, ImageTk

cap = cv2.VideoCapture(0)
cap.set(3, 1920)
cap.set(4, 1080)

root = tk.Tk()
root.title("Camera Feed")
canvas = tk.Canvas(root, width=640, height=480)
canvas.pack()

def update_frame():
    ret, frame = cap.read()
    if ret:
        frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        image = Image.fromarray(frame)
        photo = ImageTk.PhotoImage(image)
        canvas.create_image(0, 0, image=photo, anchor=tk.NW)
    root.after(10, update_frame)

update_frame()
root.mainloop()
