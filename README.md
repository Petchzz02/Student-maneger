# Student Manager (Web Application)

เว็บแอปพลิเคชันสำหรับจัดการข้อมูลนักเรียน (Student Management System) พัฒนาด้วย **React** และเชื่อมต่อฐานข้อมูล **Supabase** มาพร้อมกับดีไซน์ธีม Dark & Gold ที่เน้นความหรูหราและทันสมัย รองรับการทำงานแบบ CRUD (Create, Read, Update, Delete) อย่างสมบูรณ์

## ✨ ฟีเจอร์หลัก (Features)

* **Data Management:**
    * **เพิ่มข้อมูล:** ลงทะเบียนนักเรียนใหม่ (ชื่อ-นามสกุล, สาขาวิชา, ชั้นปี)
    * **แสดงผล:** ดึงข้อมูลล่าสุดจากฐานข้อมูลมาแสดงผลแบบ Real-time เรียงตามเวลาล่าสุด
    * **แก้ไข:** ปรับปรุงข้อมูลนักเรียนรายบุคคลได้
    * **ลบ:** ลบข้อมูลที่ไม่ต้องการพร้อม Popup ยืนยันความปลอดภัย
* **UI/UX Design:**
    * ธีม **Luxury Dark & Gold** สวยงาม สบายตา
    * Responsive Design รองรับการแสดงผลบนมือถือ
    * Animation Effect (Fade-in, Hover) เพิ่มความลื่นไหลในการใช้งาน
    * Empty State แสดงข้อความแจ้งเตือนเมื่อไม่มีข้อมูล

## 🛠️ เทคโนโลยีที่ใช้ (Tech Stack)

* **Frontend:** React 19
* **Backend/Database:** Supabase
* **Styling:** CSS3 (Custom Properties & Variables)
* **Build Tool:** Create React App (React Scripts)

## 🚀 วิธีการติดตั้งและรันโปรเจกต์ (Installation)

1.  **Clone Project** หรือดาวน์โหลดไฟล์ลงในเครื่อง
2.  **ติดตั้ง Dependencies** ผ่าน Terminal:
    ```bash
    npm install
    ```
3.  **รันโปรเจกต์**:
    ```bash
    npm start
    ```
    ระบบจะเปิดหน้าเว็บที่ `http://localhost:3000`

## 🗄️ การตั้งค่าฐานข้อมูล (Database Setup)

โปรเจกต์นี้เชื่อมต่อกับ Supabase โดยใช้ตารางชื่อ `students` กรุณาสร้าง Table ใน Supabase Dashboard ดังนี้:

* **Table Name:** `students`
* **Columns:**
    * `id` : int8 (Primary Key)
    * `created_at` : timestamptz (Default: now())
    * `fullname` : text
    * `major` : text
    * `year` : int8 / number

> **Note:** การตั้งค่าการเชื่อมต่อ (Connection) อยู่ที่ไฟล์ `src/supabase.js` โดยใช้ `supabaseUrl` และ `supabaseKey` ที่ระบุไว้ในโค้ด

## 📂 โครงสร้างไฟล์ (File Structure)

```text
src/
├── App.js          # Logic หลัก (CRUD) และ UI Layout
├── App.css         # Stylesheet หลัก (ธีม Dark & Gold)
├── supabase.js     # การตั้งค่า Supabase Client
├── index.js        # Entry Point ของ React
└── ...
