# 🚀 Hướng dẫn Deploy Website 3I Express lên Firebase Hosting

## ✨ Tóm tắt

Website của bạn đã được chuẩn bị để deploy lên **Firebase Hosting**, cho phép mọi người truy cập từ bất kỳ đâu qua internet.

**URL sau khi deploy:**
- 🔗 https://httt-10da1.web.app
- 🔗 https://httt-10da1.firebaseapp.com

---

## 📋 Yêu cầu trước khi deploy

1. ✅ **Node.js** đã được cài đặt
2. ✅ **Firebase project** đã được tạo (`httt-10da1`)
3. ✅ **Firebase CLI** (sẽ cài trong bước 1)

---

## 🎯 Hướng dẫn Deploy (3 bước đơn giản)

### **Bước 1: Cài đặt Firebase CLI**

Mở **PowerShell** hoặc **Terminal** và chạy:

```bash
npm install -g firebase-tools
```

Nếu gặp lỗi permission, thử:
```bash
npm install -g firebase-tools --force
```

### **Bước 2: Đăng nhập Firebase**

```bash
firebase login
```

Trình duyệt sẽ mở ra → Chọn tài khoản Google có quyền truy cập project `httt-10da1`.

### **Bước 3: Deploy**

Chạy một trong các cách sau:

**Cách 1: Dùng script tự động (Khuyên dùng)**
```bash
# Windows
deploy.bat

# Mac/Linux
chmod +x deploy.sh
./deploy.sh
```

**Cách 2: Deploy thủ công**
```bash
firebase deploy --only hosting
```

---

## 📁 Cấu trúc file đã được copy

Tất cả file đã được copy vào folder `public/`:

```
public/
├── index.html (Trang chủ - Landing page)
├── Log&Sign.html (Đăng nhập/Đăng ký)
├── customer_dashboard.html (Dashboard khách hàng)
├── driver_shuttle.html (Tài xế trung chuyển)
├── driver_longhaul.html (Tài xế đường dài)
├── settings.html
├── support.html
├── history.html
├── info.html
├── order-details.html
└── Admin/
    ├── admin_new.html (Admin dashboard)
    ├── support_workspace.html (Support workspace)
    └── assets/ (Icons, images)
```

---

## 🌐 URL sau khi deploy

Sau khi deploy thành công, bạn sẽ nhận được URL:

| Trang | URL |
|-------|-----|
| **Trang chủ** | https://httt-10da1.web.app |
| **Đăng nhập** | https://httt-10da1.web.app/Log&Sign.html |
| **Dashboard Khách hàng** | https://httt-10da1.web.app/customer_dashboard.html |
| **Admin Dashboard** | https://httt-10da1.web.app/Admin/admin_new.html |
| **Support Workspace** | https://httt-10da1.web.app/Admin/support_workspace.html |
| **Tài xế trung chuyển** | https://httt-10da1.web.app/driver_shuttle.html |
| **Tài xế đường dài** | https://httt-10da1.web.app/driver_longhaul.html |

---

## 🔄 Cập nhật website (Sau khi chỉnh sửa code)

Mỗi khi bạn chỉnh sửa code, làm theo các bước:

1. **Copy file mới vào `public/`** (hoặc chạy `deploy.bat` để tự động copy)
2. **Deploy lại:**
   ```bash
   firebase deploy --only hosting
   ```

**Hoặc dùng script tự động:**
```bash
deploy.bat  # Sẽ tự động copy + deploy
```

---

## 🛠️ Các lệnh hữu ích khác

### Xem hosting info
```bash
firebase hosting:channel:list
```

### Test local trước khi deploy
```bash
firebase serve
```
Truy cập: http://localhost:5000

### Xem lịch sử deploy
```bash
firebase hosting:clone --version <version-id>
```

### Kiểm tra project
```bash
firebase projects:list
```

### Kiểm tra hosting settings
```bash
firebase hosting:sites:list
```

---

## ⚠️ Troubleshooting

### **Lỗi: "Firebase CLI not found"**
```bash
npm install -g firebase-tools
```

### **Lỗi: "Permission denied" hoặc "Not logged in"**
```bash
firebase login
```

### **Lỗi: "Project not found"**
- Kiểm tra file `.firebaserc` có đúng project ID: `httt-10da1`
- Hoặc chạy: `firebase use httt-10da1`

### **Lỗi: "File not found" trong browser**
- Kiểm tra file đã được copy vào `public/` chưa
- Chạy lại `deploy.bat` để copy file

### **Lỗi: "Deploy failed"**
- Kiểm tra kết nối internet
- Kiểm tra bạn có quyền truy cập Firebase project
- Xem log chi tiết: `firebase deploy --only hosting --debug`

---

## 💡 Tips

1. **Backup trước khi deploy:** Luôn kiểm tra file trong `public/` trước khi deploy
2. **Test local:** Dùng `firebase serve` để test trước khi deploy
3. **Version control:** Firebase tự động lưu version, có thể rollback nếu cần
4. **Custom domain:** Có thể thêm custom domain trong Firebase Console
5. **HTTPS tự động:** Firebase Hosting tự động cung cấp HTTPS miễn phí

---

## 📞 Hỗ trợ

Nếu gặp vấn đề:
1. Kiểm tra file `DEPLOY.md` để xem hướng dẫn chi tiết
2. Xem log: `firebase deploy --only hosting --debug`
3. Kiểm tra Firebase Console: https://console.firebase.google.com

---

## ✅ Checklist trước khi deploy

- [ ] Đã cài Firebase CLI: `firebase --version`
- [ ] Đã login: `firebase login`
- [ ] Đã copy file vào `public/` (hoặc chạy `deploy.bat`)
- [ ] Đã kiểm tra file `.firebaserc` có project ID đúng
- [ ] Đã test local: `firebase serve` (tùy chọn)

---

**Chúc bạn deploy thành công! 🎉**





