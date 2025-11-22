# 🚀 Hướng dẫn Deploy lên Firebase Hosting

## Bước 1: Cài đặt Firebase CLI

Mở PowerShell hoặc Terminal và chạy:

```bash
npm install -g firebase-tools
```

## Bước 2: Đăng nhập Firebase

```bash
firebase login
```

Mở trình duyệt và đăng nhập bằng tài khoản Google của bạn.

## Bước 3: Kiểm tra Firebase project

```bash
firebase projects:list
```

Đảm bảo project `httt-10da1` có trong danh sách.

## Bước 4: Deploy lên Firebase Hosting

```bash
firebase deploy --only hosting
```

Sau khi deploy thành công, bạn sẽ nhận được URL:
- **URL chính**: https://httt-10da1.web.app
- **URL backup**: https://httt-10da1.firebaseapp.com

## Bước 5: Truy cập website

Sau khi deploy, mọi người có thể truy cập qua:
- **Trang chủ**: https://httt-10da1.web.app
- **Đăng nhập**: https://httt-10da1.web.app/Log&Sign.html
- **Dashboard khách hàng**: https://httt-10da1.web.app/customer_dashboard.html
- **Admin**: https://httt-10da1.web.app/Admin/admin_new.html
- **Support**: https://httt-10da1.web.app/Admin/support_workspace.html

## Các lệnh hữu ích khác

### Xem hosting info
```bash
firebase hosting:channel:list
```

### Test local trước khi deploy
```bash
firebase serve
```
Sau đó truy cập: http://localhost:5000

### Xem log
```bash
firebase hosting:clone --version <version-id>
```

### Undo deploy (rollback)
```bash
firebase hosting:channel:deploy preview --expires 30d
```

## Lưu ý

1. **Mỗi lần chỉnh sửa code**, chạy lại lệnh deploy:
   ```bash
   firebase deploy --only hosting
   ```

2. **Kiểm tra file** trong folder `public/` trước khi deploy

3. **Firebase Hosting miễn phí** với:
   - 10 GB storage
   - 360 MB/day data transfer
   - Custom domain support

## Cấu trúc file đã được copy vào public/

```
public/
├── index.html (Landing page)
├── Log&Sign.html
├── customer_dashboard.html
├── driver_shuttle.html
├── driver_longhaul.html
├── settings.html
├── support.html
├── history.html
├── info.html
├── order-details.html
└── Admin/
    ├── admin_new.html
    ├── support_workspace.html
    └── assets/
```

## Troubleshooting

### Lỗi: "Firebase CLI not found"
→ Cài đặt lại: `npm install -g firebase-tools`

### Lỗi: "Permission denied"
→ Kiểm tra đã login: `firebase login`

### Lỗi: "Project not found"
→ Kiểm tra project ID trong `.firebaserc`

### File không hiển thị
→ Kiểm tra file đã được copy vào `public/` chưa





