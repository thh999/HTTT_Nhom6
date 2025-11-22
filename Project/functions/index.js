// functions/index.js
const functions = require("firebase-functions");
const admin = require("firebase-admin");
const express = require("express");
const cors = require("cors");
const PayOS = require("@payos/node");

// Khởi tạo Firebase Admin
admin.initializeApp();
const db = admin.firestore();

const app = express();
app.use(cors({ origin: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// --- CẤU HÌNH PAYOS ---
// LƯU Ý QUAN TRỌNG: Bạn cần chạy lệnh để set các biến môi trường này
// firebase functions:config:set payos.client_id="YOUR_CLIENT_ID" payos.api_key="YOUR_API_KEY" payos.checksum_key="YOUR_CHECKSUM_KEY"
const payos = new PayOS(
  functions.config().payos.client_id, 
  functions.config().payos.api_key, 
  functions.config().payos.checksum_key
);

/**
 * @route   POST /api/create-payment-link
 * @desc    Tạo link thanh toán và lưu đơn hàng vào Firestore
 */
app.post('/create-payment-link', async (req, res) => {
  const orderCode = Math.floor(Math.random() * 10000000);
  const { description, price } = req.body;

  // URL của webhook - PayOS sẽ gọi vào đây khi thanh toán thành công
  // Thay YOUR_PROJECT_ID bằng ID dự án Firebase của bạn
  const webhookUrl = `https://asia-southeast1-httt-10da1.cloudfunctions.net/api/payos-webhook`;

  const orderPayload = {
    amount: parseInt(price),
    description: description,
    orderCode: orderCode,
    // Link returnUrl và cancelUrl là để chuyển hướng người dùng nếu họ thanh toán trên trang của PayOS
    returnUrl: `https://httt-10da1.web.app/success.html`,
    cancelUrl: `https://httt-10da1.web.app/cancel.html`,
    // PayOS sẽ sử dụng webhookUrl này để gửi thông báo về server của bạn
    webhookUrl: webhookUrl
  };

  try {
    // 1. Lưu đơn hàng vào Firestore với trạng thái 'PENDING'
    const orderRef = db.collection('orders').doc(String(orderCode));
    await orderRef.set({
      status: 'PENDING',
      amount: parseInt(price),
      description: description,
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    });

    // 2. Gọi PayOS để tạo link thanh toán, PayOS sẽ trả về mã QR
    const paymentLink = await payos.createPaymentLink(orderPayload);
    
    return res.json({
      qrCode: paymentLink.qrCode,
      checkoutUrl: paymentLink.checkoutUrl,
      orderCode: orderCode
    });

  } catch (error) {
    console.error('Lỗi khi tạo link thanh toán:', error);
    return res.status(500).json({ error: 'Đã có lỗi xảy ra.' });
  }
});

/**
 * @route   GET /api/get-order-status/:orderCode
 * @desc    API cho client gọi liên tục (short polling) để lấy trạng thái
 */
app.get('/get-order-status/:orderCode', async (req, res) => {
  const { orderCode } = req.params;
  try {
    const orderRef = db.collection('orders').doc(orderCode);
    const doc = await orderRef.get();

    if (doc.exists) {
      return res.json({ status: doc.data().status });
    } else {
      return res.status(404).json({ error: 'Không tìm thấy đơn hàng.' });
    }
  } catch (error) {
    console.error("Lỗi khi lấy trạng thái đơn hàng:", error);
    return res.status(500).json({ error: "Lỗi máy chủ" });
  }
});

/**
 * @route   POST /api/payos-webhook
 * @desc    API mà PayOS sẽ gọi vào (dựa vào link return/webhook) để cập nhật trạng thái
 */
app.post('/payos-webhook', async (req, res) => {
  try {
    const webhookData = payos.verifyPaymentWebhook(req.body);
    const { orderCode } = webhookData.data;
    
    if (webhookData.success) {
      console.log(`Webhook nhận được cho đơn hàng: ${orderCode}`);
      
      const orderRef = db.collection('orders').doc(String(orderCode));
      const doc = await orderRef.get();

      if (doc.exists && doc.data().status === 'PENDING') {
        await orderRef.update({ status: 'PAID', paidAt: admin.firestore.FieldValue.serverTimestamp() });
        console.log(`Webhook: Đã cập nhật đơn hàng ${orderCode} thành PAID`);
      } else {
        console.log(`Webhook: Đơn hàng ${orderCode} không tồn tại hoặc đã xử lý.`);
      }
    }
    return res.status(200).json({ success: true, message: 'Webhook received' });

  } catch (error) {
    console.error('Webhook lỗi:', error.message);
    return res.status(400).json({ success: false, message: 'Webhook verification failed' });
  }
});

// Xuất Express app như một Cloud Function
exports.api = functions.region("asia-southeast1").https.onRequest(app);

