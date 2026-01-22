# 1. เลือก Base Image
FROM python:3.9-slim

# 2. ตั้งค่า Working directory ภายใน Image
WORKDIR /app

# 3. คัดลอกไฟล์ที่จำเป็นเข้าไปใน Image
COPY requirements.txt .

# 4. รันคำสั่งเพื่อติดตั้ง Dependencies ภายใน Image
RUN pip install -r requirements.txt

# 5. คัดลอกโค้ดทั้งหมดของโปรเจกต์เข้าไปใน Image
COPY . .

# 6. คำสั่งที่จะรันเมื่อ Container เริ่มทำงาน
CMD ["python", "app.py"]