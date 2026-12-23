# Thiệp Cưới Online — Đặng Minh Hà & Phạm Thị Lê Oanh

Website thiệp cưới online xây dựng bằng React + Vite, backend Google Apps Script + Google Sheets.

## Cấu trúc project

```
├── src/
│   ├── api/sheets.js          # Gọi API tới Google Apps Script
│   ├── components/            # 17 React components
│   ├── data/wedding.js        # Dữ liệu tĩnh (tên, ngày, ảnh, bank...)
│   ├── hooks/useScrollReveal.js
│   ├── styles/main.css        # Toàn bộ CSS
│   ├── App.jsx                # Component gốc
│   └── main.jsx               # Entry point
├── google-apps-script.js      # Code backend cho Google Apps Script
├── .env                       # Cấu hình API URL
├── index-original.html        # File HTML gốc (backup)
└── vite.config.js
```

## Cài đặt & Chạy

### 1. Frontend

```bash
npm install
npm run dev
```

Mở http://localhost:5173 để xem.

### 2. Google Sheets

1. Tạo Google Sheets mới
2. Sheets sẽ tự tạo khi có dữ liệu: **RSVP**, **VISITS**

### 3. Google Apps Script (Backend)

1. Mở Google Sheets → **Extensions > Apps Script**
2. Xóa code mặc định, dán nội dung file `google-apps-script.js`
3. Nhấn **Save** (Ctrl+S)
4. **Deploy > New deployment**
   - Type: **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Copy URL deployment
6. Dán vào file `.env`:
   ```
   VITE_GAS_URL=https://script.google.com/macros/s/YOUR_ID/exec
   ```

### 4. Google Sheets — Cấu trúc tự tạo

**Sheet RSVP:**
| ID | Họ tên | Tham dự tiệc nhà gái | Tham dự tiệc nhà trai | Số người tham dự | Lời chúc | Thời gian gửi |

**Sheet VISITS:**
| Thời gian | User Agent | Referrer |

## API Endpoints

| Action | Method | Params |
|--------|--------|--------|
| `submitRSVP` | POST | `type=rsvp`, `guestName`, `attendNhaGai`, `attendNhaTrai`, `guestCount`, `message` |
| `submitWish` | POST | `type=guestbook`, `authorName`, `message` |
| `trackView` | POST | `type=visit` |
| `getWishes` | GET | `?action=getWishes` |
| `getWeddingInfo` | GET | `?action=getWeddingInfo` |
| `getEvents` | GET | `?action=getEvents` |

## Deploy lên Vercel

```bash
npm run build
```

1. Push code lên GitHub
2. Vào [vercel.com](https://vercel.com) → Import project
3. Thêm Environment Variable: `VITE_GAS_URL` = URL Apps Script
4. Deploy

Hoặc dùng Vercel CLI:
```bash
npm i -g vercel
vercel --prod
```

## Cập nhật Apps Script

Khi thay đổi `google-apps-script.js`:
1. Mở Apps Script editor
2. Dán code mới
3. **Deploy > Manage deployments > Edit (bút chì) > Version: New version > Deploy**
