import cv2
import time

def capture_image():
    cap = cv2.VideoCapture(0) 

    if not cap.isOpened():
        print("Error: Could not open webcam.")
        return

    print("Starting video stream...")
    time.sleep(5)
    ret, frame = cap.read()

    if ret:
        image_filename = "captured_image.jpg"
        cv2.imwrite(image_filename, frame)

        print(f"Image captured and saved as {image_filename}")
    else:
        print("Error: Failed to capture image.")
    cap.release()

if __name__ == "__main__":
    capture_image()
