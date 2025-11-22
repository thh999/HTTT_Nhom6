/**
 * Hàm trợ giúp để tạo biển số xe 5 số ngẫu nhiên (dạng XXY-NNN.NN)
 * @returns {string} Một biển số xe ngẫu nhiên
 */
function taoBienSoGia() {
  // Một số mã tỉnh/thành phố phổ biến
  const maTinh = ['51', '29', '60', '61', '43', '92', '79', '14', '30'];
  const chuCai = 'ABCFGHKLMNPSTUVXYZ'; // Các chữ cái thường dùng

  // Chọn ngẫu nhiên
  const tinh = maTinh[Math.floor(Math.random() * maTinh.length)];
  const kyTu = chuCai[Math.floor(Math.random() * chuCai.length)];

  // Tạo số ngẫu nhiên
  const so1 = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  const so2 = Math.floor(Math.random() * 100).toString().padStart(2, '0');

  return `${tinh}${kyTu}-${so1}.${so2}`;
}

// ---- Dữ liệu chính ----

const danhSachXe = [];
let idCounter = 1;

// 1. Thêm 10 xe Ford Transit 16 chỗ
const loaiXeFord = "Ford Transit 16 chỗ";
for (let i = 0; i < 10; i++) {
  danhSachXe.push({
    id: idCounter++,
    loaiXe: loaiXeFord,
    bienSo: taoBienSoGia(),
    trangThai: ['dang_su_dung', 'san_sang', 'bao_tri', 'nghi'][Math.floor(Math.random() * 4)],
    lanSuaChuaGanNhat: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString('vi-VN'),
    kmDaChay: Math.floor(Math.random() * 100000) + 10000,
    mauSac: ['Trắng', 'Xanh', 'Đỏ', 'Xám', 'Đen'][Math.floor(Math.random() * 5)],
    namSanXuat: 2020 + Math.floor(Math.random() * 4),
    taiXeHienTai: drivers[Math.floor(Math.random() * drivers.length)]?.name || 'Chưa phân công'
  });
}

// 2. Thêm 20 xe Thaco Mobilehome
const loaiXeThaco = "Thaco Mobilehome";
for (let i = 0; i < 20; i++) {
  danhSachXe.push({
    id: idCounter++,
    loaiXe: loaiXeThaco,
    bienSo: taoBienSoGia(),
    trangThai: ['dang_su_dung', 'san_sang', 'bao_tri', 'nghi'][Math.floor(Math.random() * 4)],
    lanSuaChuaGanNhat: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString('vi-VN'),
    kmDaChay: Math.floor(Math.random() * 100000) + 10000,
    mauSac: ['Trắng', 'Xanh', 'Đỏ', 'Xám', 'Đen'][Math.floor(Math.random() * 5)],
    namSanXuat: 2020 + Math.floor(Math.random() * 4),
    taiXeHienTai: drivers[Math.floor(Math.random() * drivers.length)]?.name || 'Chưa phân công'
  });
}

// In kết quả ra console để xem
console.log("Danh sách tổng cộng:", danhSachXe.length, "xe");
console.log(danhSachXe);

// Bạn có thể xem riêng từng loại xe nếu muốn
console.log("\n---- Xe Ford ----");
console.log(danhSachXe.filter(xe => xe.loaiXe === loaiXeFord));

console.log("\n---- Xe Thaco ----");
console.log(danhSachXe.filter(xe => xe.loaiXe === loaiXeThaco));

// Data
const drivers = [
  // Lưu ý: địa chỉ thực tại TP.HCM (dùng cho hiển thị)
  { id:1, name:"Bùi Nhật Minh", area:"Quận 5", status:"on_trip", rating:4.6, rides:2256, phone:"0903 001 276", email:"minh.bn@3i.vn", cccd:"079099000001", join:"2022-03-01", avatar:"https://raw.githubusercontent.com/Chamngo-create/-nh/main/cn1-removebg-preview.png", experience:3, address:"18 An Dương Vương, Phường 9, Quận 5, TP.HCM", bank:{name:"Vietcombank", number:"0451 888 123"}, vehicles:[{model:"Thaco", color:"White", plate:"586 5GX"}], stats:{total:2400, completed:2256, ontime:2160} },
  { id:2, name:"Cao Tuấn Khang", area:"Quận 10", status:"on_trip", rating:4.8, rides:2926, phone:"0868 327 915", email:"khang.ct@3i.vn", cccd:"079099000002", join:"2023-01-10", avatar:"https://raw.githubusercontent.com/Chamngo-create/-nh/main/cn2-removebg-preview.png", experience:2, address:"5 Nguyễn Tiểu La, Phường 5, Quận 10, TP.HCM", rent:"100.000 VND", bank:{name:"360Bank", number:"7812 2139 0823 2365"}, vehicles:[{model:"Thaco", color:"White", plate:"DHR3421H"}], stats:{total:3050, completed:2926, ontime:2840} },
  { id:3, name:"Trần Đăng Khoa", area:"Quận 1", status:"idle", rating:4.5, rides:2126, phone:"0903 002 176", email:"khoa.td@3i.vn", cccd:"079099000003", join:"2021-09-20", avatar:"https://raw.githubusercontent.com/Chamngo-create/-nh/main/cn3-removebg-preview.png", experience:4, address:"2 Hai Bà Trưng, Bến Nghé, Quận 1, TP.HCM", bank:{name:"ACB", number:"1666 888 999"}, vehicles:[{model:"Hyundai i10", color:"Silver", plate:"51F-123.45"}], stats:{total:2300, completed:2126, ontime:2050} },
  { id:4, name:"Trần Hữu Huy", area:"Quận 10", status:"idle", rating:4.6, rides:2299, phone:"0903 003 176", email:"huy.th@3i.vn", cccd:"079099000004", join:"2022-06-01", avatar:"https://raw.githubusercontent.com/Chamngo-create/-nh/main/cn4-removebg-preview.png", experience:1, address:"268 Lý Thường Kiệt, Phường 14, Quận 10, TP.HCM", bank:{name:"TPBank", number:"0007 123 456"}, vehicles:[{model:"Kia Morning", color:"White", plate:"51F-678.90"}], stats:{total:2400, completed:2299, ontime:2210} },
  { id:5, name:"Nguyễn Gia Phúc", area:"Quận 3", status:"break", rating:4.4, rides:1802, phone:"0938 001 888", avatar:"https://raw.githubusercontent.com/Chamngo-create/-nh/main/cn5-removebg-preview.png", experience:5, address:"01 Nam Kỳ Khởi Nghĩa, Quận 3, TP.HCM", bank:{name:"VIB", number:"1212 3434 5656"}, vehicles:[{model:"Honda City", color:"Gray", plate:"59A-111.22"}] },
  { id:6, name:"Phạm Nhật Quang", area:"Quận 11", status:"on_trip", rating:4.7, rides:2451, phone:"0937 223 777", avatar:"https://raw.githubusercontent.com/Chamngo-create/-nh/main/cn6-removebg-preview.png", experience:3, address:"32 Ông Ích Khiêm, Phường 10, Quận 11, TP.HCM", bank:{name:"Sacombank", number:"0400 998 221"}, vehicles:[{model:"Toyota Vios", color:"White", plate:"51G-889.01"}] },
  { id:7, name:"Lê Minh Tâm", area:"Bình Thạnh", status:"idle", rating:4.9, rides:3100, phone:"0934 888 222", avatar:"https://raw.githubusercontent.com/Chamngo-create/-nh/main/n%E1%BB%AF_3-removebg-preview.png", experience:6, address:"1 Điện Biên Phủ, Phường 25, Bình Thạnh, TP.HCM", bank:{name:"Techcombank", number:"1903 0001 234"}, vehicles:[{model:"Ford Ranger", color:"Blue", plate:"51D-555.66"}] },
  { id:8, name:"Võ Thanh Trúc", area:"Phú Nhuận", status:"on_trip", rating:4.8, rides:2877, phone:"0902 999 333", avatar:"https://raw.githubusercontent.com/Chamngo-create/-nh/main/kh3-removebg-preview.png", experience:4, address:"18 Nguyễn Văn Trỗi, Phú Nhuận, TP.HCM", bank:{name:"MB", number:"0688 777 444"}, vehicles:[{model:"Suzuki Blind Van", color:"White", plate:"51C-321.45"}] },
  { id:9, name:"Đỗ Hải Nam", area:"Quận 7", status:"idle", rating:4.3, rides:1501, phone:"0901 777 222", avatar:"https://raw.githubusercontent.com/Chamngo-create/-nh/main/kh8-removebg-preview.png", experience:2, address:"469 Nguyễn Hữu Thọ, Tân Hưng, Quận 7, TP.HCM", bank:{name:"VietinBank", number:"1020 5566 7788"}, vehicles:[{model:"Mitsubishi Xpander", color:"Black", plate:"51H-456.78"}] },
  { id:10, name:"Huỳnh Bảo Long", area:"Quận 5", status:"on_trip", rating:4.5, rides:2105, phone:"0908 111 000", avatar:"https://raw.githubusercontent.com/Chamngo-create/-nh/main/kh3-removebg-preview.png", experience:3, address:"718 Trần Hưng Đạo, Phường 2, Quận 5, TP.HCM", bank:{name:"Agribank", number:"2200 3344 5566"}, vehicles:[{model:"Toyota Innova", color:"Silver", plate:"52F-789.10"}] },
  { id:11, name:"Ngô Trọng Nghĩa", area:"Quận 3", status:"break", rating:4.2, rides:1322, phone:"0968 222 111", avatar:"https://raw.githubusercontent.com/Chamngo-create/-nh/main/kh3-removebg-preview.png", experience:5, address:"702 Trường Sa, Phường 14, Quận 3, TP.HCM", bank:{name:"BIDV", number:"1268 333 777"}, vehicles:[{model:"Honda Winner", color:"Red", plate:"59B1-123.45"}] },
  { id:12, name:"Đặng Tấn Lộc", area:"Quận 1", status:"on_trip", rating:4.9, rides:3302, phone:"0989 667 889", avatar:"https://raw.githubusercontent.com/Chamngo-create/-nh/main/kh10-removebg-preview.png", experience:7, address:"76 Lê Lai, Phường Bến Thành, Quận 1, TP.HCM", bank:{name:"VPBank", number:"8686 222 111"}, vehicles:[{model:"Kia Carnival", color:"White", plate:"51K-888.88"}] }
];
// ===== Data demo cho điều phối
const Orders = [
  { id:'A129', from:'Chợ An Đông', to:'Bến Thành Market', district:'Quận 1', status:'assigned' },
  { id:'B221', from:'Vạn Hạnh Mall', to:'BV Chợ Rẫy',      district:'Quận 5', status:'pending'  },
  { id:'C337', from:'Nguyễn Trãi, Q5', to:'Nguyễn Hữu Thọ, Q7', district:'Quận 7', status:'pending' },
  { id:'D418', from:'Takashimaya', to:'Hutech Ung Văn Khiêm',   district:'Quận 1', status:'assigned' },
  { id:'E502', from:'Crescent Mall', to:'KĐT Phú Mỹ Hưng',      district:'Quận 7', status:'pending'  },
  { id:'F663', from:'Parkson Hùng Vương', to:'Hẻm 84 Hoà Hảo',  district:'Quận 10', status:'assigned' },
  { id:'G714', from:'Aeon Tân Phú', to:'ĐH Kinh Tế',            district:'Quận 10', status:'pending'  },
  { id:'H889', from:'Bitexco', to:'Nhà thờ Đức Bà',             district:'Quận 1', status:'pending'  },
];
// ========= STATE "sống" cho Dashboard =========
const dashState = {
  kpis: { total: 1420, success: 1336, failed: 84, revenue: 286, cost: 173 },
  series: {
    revenue: Array.from({length:7}, (_,i)=> 120 + i*20 + Math.random()*25),  // triệu
    orders:  Array.from({length:7}, (_,i)=> 180 + i*10 + Math.random()*40)
  }
};

// (Tùy chọn) nếu bạn muốn lấy KPI từ dữ liệu Orders thực:
function computeKPIsFromOrders() {
  if (!Array.isArray(Orders) || !Orders.length) return null;
  const total   = Orders.length;
  const success = Orders.filter(o => o.status === 'assigned' || o.status === 'delivered').length;
  const failed  = Orders.filter(o => o.status === 'failed').length;
  // Nếu có o.amount, tính thật; nếu không, giả lập:
  const revenue = Orders.reduce((s,o)=> s + (o.amount || 0), 0) || (200 + Math.random()*120);
  const cost    = Math.max(50, revenue * 0.6 + (Math.random()*30-10));
  return { total, success, failed, revenue, cost };
}

// Map district → tag class
function tagClassByDistrict(d) {
  const t = (d||'').toLowerCase();
  if (t.includes('quận 1'))  return 'tag--q1';
  if (t.includes('quận 5'))  return 'tag--q5';
  if (t.includes('quận 7'))  return 'tag--q7';
  if (t.includes('quận 10')) return 'tag--q10';
  return 'tag--q1';
}

function statusBadge(st){
  const s = (st||'').toLowerCase();
  if (s==='assigned'){
    return `<span class="badge badge--assigned"><i data-lucide="user-check"></i><span>assigned</span></span>`;
  }
  if (s==='pending'){
    return `<span class="badge badge--pending"><i data-lucide="clock"></i><span>pending</span></span>`;
  }
  return `<span class="badge badge--failed"><i data-lucide="alert-triangle"></i><span>failed</span></span>`;
}

// one marker per driver within map bounds near Chợ An Đông
const mapCars = drivers.map((d, idx) => ({
  id: d.id,
  left: 45 + (Math.random()*20 - 10),
  top: 45 + (Math.random()*20 - 10),
  rotate: (Math.random()*40 - 20)
}));

let selectedId = null;
let selectedEmpId = null;
// Tab hiện tại của khu Nhân sự
window.currentView = 'drivers';
// Early pagination/sort state (avoid TDZ on first render)
var drvState = { sortKey:'name', asc:true, page:1, per:5 };
var cusState = { sortKey:'name', asc:true, page:1, per:5 };

// DOM helpers
const $ = (sel, p = document) => p.querySelector(sel);
const $$ = (sel, p = document) => Array.from(p.querySelectorAll(sel));

// ✅ Thêm đoạn này ngay bên dưới:
function toRawGithub(url) {
  if (!url) return '';
  // Nếu đã là link raw thì giữ nguyên
  if (/^https?:\/\/raw\.githubusercontent\.com\//i.test(url)) return url;
  // Nếu là link github.com/.../blob/... thì đổi sang raw
  if (/^https?:\/\/github\.com\//i.test(url)) {
    return url
      .replace('github.com/', 'raw.githubusercontent.com/')
      .replace('/blob/', '/');
  }
  return url;
}


function starStr(v){
  const full = Math.round(v);
  return "★".repeat(full) + (full < 5 ? "☆".repeat(5-full) : "");
}

function statusLabel(st){
  if(st==='idle') return 'Đang rảnh';
  if(st==='on_trip') return 'Đang giao';
  return 'Nghỉ';
}

// Employees dataset (quản lý/điều phối/CSKH)
const employees = [
  { id:101, name:'Nguyễn Thị Trang', role:'Dispatcher', status:'Online', phone:'0905 111 222', email:'trang.ng@3i.vn', area:'Quận 5', address:'120 Hùng Vương, Q5', join:'2021-02-01', avatar:'https://raw.githubusercontent.com/Chamngo-create/-nh/main/v%C4%83n_ph%C3%B2ng_n%E1%BB%AF_1-removebg-preview.png', perf:{cases: 1250, resolved: 1200, ontime: 96} },
  { id:102, name:'Phạm Quang Huy', role:'Admin', status:'Online', phone:'0906 222 333', email:'huy.pq@3i.vn', area:'Quận 1', address:'15 Nguyễn Huệ, Q1', join:'2020-08-15', avatar:'https://raw.githubusercontent.com/Chamngo-create/-nh/main/nam_v%C4%83n_ph%C3%B2ng_2-removebg-preview.png', perf:{cases: 980, resolved: 950, ontime: 94} },
  { id:103, name:'Hoàng Minh Châu', role:'CSKH', status:'Offline', phone:'0907 333 444', email:'chau.hm@3i.vn', area:'Quận 10', address:'25 Sư Vạn Hạnh, Q10', join:'2022-11-20', avatar:'https://raw.githubusercontent.com/Chamngo-create/-nh/main/v%C4%83n_ph%C3%B2ng_n%E1%BB%AF_2-removebg-preview.png', perf:{cases: 760, resolved: 730, ontime: 92} },
  { id:104, name:'Trần Hải Nam', role:'Manager', status:'Online', phone:'0908 555 666', email:'nam.th@3i.vn', area:'Quận 3', address:'12 Nam Kỳ Khởi Nghĩa, Q3', join:'2019-05-10', avatar:'https://raw.githubusercontent.com/Chamngo-create/-nh/main/nam_v%C4%83n_ph%C3%B2ng_2-removebg-preview.png', perf:{cases: 540, resolved: 520, ontime: 97} }
];

function renderDriverCard(d){
  const card = document.createElement('div');
  card.className = 'driver-card' + (selectedId === d.id ? ' selected' : '');
  card.dataset.id = d.id;
  card.innerHTML = `
    <div class="avatar"><img src="${d.avatar}" alt="${d.name}"/></div>
    <div>
      <div class="driver-name">${d.name}</div>
      <div class="driver-meta">${d.vehicles?.[0]?.model || 'Vehicle'} - ${d.vehicles?.[0]?.color || ''} - ${d.vehicles?.[0]?.plate || ''}</div>
      <div class="driver-meta">📞 ${d.phone}</div>
      <div class="driver-meta">📍 ${d.area}</div>
      <div class="driver-meta"><span class="stars">${starStr(d.rating)}</span> <span class="muted">${d.rating.toFixed(1)} / ${d.rides}</span></div>
      <div style="margin-top:8px"><span class="badge">${statusLabel(d.status)}</span></div>
    </div>
    <div class="muted">⋯</div>
  `;
  card.addEventListener('click', ()=>selectDriver(d.id));
  return card;
}

function renderDriverList(filter=''){
  const list = $('#driver-list');
  list.innerHTML = '';
  const q = filter.trim().toLowerCase();
  const st = $('#f-status').value;
  const ar = $('#f-area').value;
  const minR = $('#f-rating').value;
  drivers
    .filter(d => d.name.toLowerCase().includes(q))
    .filter(d => st==='all' ? true : d.status===st)
    .filter(d => ar==='all' ? true : d.area===ar)
    .filter(d => minR==='all' ? true : d.rating >= parseFloat(minR))
    .forEach(d => list.appendChild(renderDriverCard(d)));
}
function statusBadgeClass(st) {
  const s = (st || '').toLowerCase();
  if (s === 'online')  return 'badge active';   // xanh
  if (s === 'offline') return 'badge off';      // đỏ/xám
  return 'badge idle';
}
// Helpers khác… (statusText, formatPhone, v.v.)

// [ADD] Pretty status chip (pill)
// [ADD] Pretty status chip (pill) — robust mapping
function statusChip(status){
  const raw = (status ?? '').toString().trim().toLowerCase();
  // Bỏ dấu tiếng Việt + thay khoảng trắng thành gạch dưới để dễ so sánh
  const norm = raw
    .normalize('NFD').replace(/[\u0300-\u036f]/g,'') // remove diacritics
    .replace(/\s+/g,'_');                            // spaces -> underscore

  switch (norm) {
    // Đang giao
    case 'on_trip':
    case 'busy':
    case 'dang_giao':
      return `<span class="chip chip--busy" aria-label="Đang giao">
                <i data-lucide="truck"></i><span>Đang giao</span>
              </span>`;

    // Đang rảnh
    case 'online':
    case 'idle':
    case 'dang_ranh':
    case 'available':
      return `<span class="chip chip--idle" aria-label="Đang rảnh">
                <i data-lucide="activity"></i><span>Đang rảnh</span>
              </span>`;

    // Nghỉ phép
    case 'on_leave':
    case 'nghi_phep':
    case 'leave':
      return `<span class="chip chip--leave" aria-label="Nghỉ phép">
                <i data-lucide="coffee"></i><span>Nghỉ phép</span>
              </span>`;

    // Nghỉ / Tắt / Break
    case 'off':
    case 'tat':
    case 'nghi':
    case 'break':
    case 'rest':
      return `<span class="chip chip--off" aria-label="Nghỉ">
                <i data-lucide="power"></i><span>Nghỉ</span>
              </span>`;

    // fallback
    default:
      return `<span class="chip chip--error">
                <i data-lucide="circle-help"></i><span>${status || 'Trạng thái'}</span>
              </span>`;
  }
}



function ratingStars(r) {
  // hiển thị số + icon nhỏ: ★ x r (giữ đơn giản; nếu bạn đã có icon star sẵn thì thay)
  return `⭐ ${Number(r || 0).toFixed(1)}`;
}

function renderEmployeeList(filter = '') {
  const wrap = document.getElementById('employee-list');
  if (!wrap) return;

  // === Đọc input & bộ lọc của TAB NHÂN VIÊN ===
  const q   = (filter || '').trim().toLowerCase();
  const stV = document.getElementById('f-status')?.value || 'all'; // active/off/on_leave/idle/all
  const arV = document.getElementById('f-area')?.value   || 'all'; // tên khu vực hoặc all
  const rtV = document.getElementById('f-rating')?.value || 'all'; // 95 / 90 / all

  // Map status về key filter cho nhân viên
  const empStatusKey = (s) => {
    const x = (s || '').toLowerCase();
    if (x === 'online')  return 'active';   // đang hoạt động
    if (x === 'offline') return 'off';      // tắt
    // giữ nguyên các giá trị đã đúng key
    if (x === 'on_leave' || x === 'idle' || x === 'active' || x === 'off') return x;
    return x || 'idle';
  };

  const statusText = (s) => {
    const k = empStatusKey(s);
    if (k === 'active')   return 'Đang hoạt động';
    if (k === 'off')      return 'Tắt';
    if (k === 'on_leave') return 'Nghỉ phép';
    return 'Tạm rảnh';
  };

  // === LỌC NHÂN VIÊN ===
  const rows = (employees || [])
    // 1) Lọc theo text
    .filter(e =>
      !q ||
      String(e.name||'').toLowerCase().includes(q) ||
      String(e.email||'').toLowerCase().includes(q) ||
      String(e.phone||'').toLowerCase().includes(q)
    )
    // 2) Lọc theo trạng thái
    .filter(e => stV === 'all' ? true : empStatusKey(e.status) === stV)
    // 3) Lọc theo khu vực (nếu bạn có area cho nhân viên; dùng "chứa" cho linh hoạt)
    .filter(e => {
      if (arV === 'all') return true;
      const a = String(e.area || '').toLowerCase();
      return a.includes(String(arV).toLowerCase());
    })
    // 4) Lọc theo đánh giá (KPI đúng hạn) ≥95% hoặc ≥90%
    .filter(e => {
      if (rtV === 'all') return true;
      // ontime trong dữ liệu của bạn đang là số % (ví dụ 96)
      let ontime = e?.perf?.ontime;
      if (ontime == null) return false;
      ontime = Number(ontime);
      if (!Number.isFinite(ontime)) return false;

      if (rtV === '95') return ontime >= 95;
      if (rtV === '90') return ontime >= 90;
      return true;
    });

  // === VẼ THẺ ===
  wrap.innerHTML = rows.map(e => `
   <div class="emp-card">
    <div class="ava">
      <img src="${e.avatar || 'assets/avatar-user.svg'}" alt="${e.name}">
    </div>
    <div>
      <div class="title">${e.name}</div>
      <div class="sub">${e.role || ''}</div>
      <div class="info">
        <div class="line"><span class="i i-phone"></span> ${e.phone || ''}</div>
        <div class="line"><span class="i i-mail"></span> ${e.email || ''}</div>
      </div>
      <span class="${statusBadgeClass(e.status)}">${statusText(e.status)}</span>
    </div>
    <div class="more">⋯</div>
   </div>
  `).join('');


  // === Click chọn card + mở chi tiết ===
  wrap.querySelectorAll('.emp-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = parseInt(card.dataset.id, 10);
      selectedEmpId = id;
      wrap.querySelectorAll('.emp-card').forEach(c => {
        c.classList.toggle('selected', parseInt(c.dataset.id,10) === selectedEmpId);
      });
      openEmployeeDetail(id);     // hàm bạn đã có
    });
  });
}



// Driver efficiency helper
function calcEff(d){
  const t=d.stats?.total||d.rides; const c=d.stats?.completed||d.rides; const o=d.stats?.ontime||Math.round(c*0.94); const rate = t? Math.round(c/t*100):100; const ontime = t? Math.round(o/t*100):100; return {rate, ontime};
}

function renderMapInto(selector){
  const map = $(selector);
  if(!map) return;
  mapCars.forEach((p,i)=>{
    const e = document.createElement('div');
    e.className = 'car animate';
    e.style.left = p.left+'%';
    e.style.top = p.top+'%';
    e.style.transform = `translate(-50%,-50%) rotate(${p.rotate}deg)`;
    e.innerHTML = `<img src="assets/car-taxi.svg" alt="car"/>`;
    e.dataset.id = p.id;
    map.appendChild(e);
  });
}

function selectDriver(id){
  selectedId = id;
  // Left list highlight
  renderDriverList($('#search').value);
  // Open details
  const d = drivers.find(x=>x.id===id);
  if(!d) return;
  fillDriverDetails(d);
  $('#details').classList.remove('hidden');
}

function fillDriverDetails(d){
  // Top brief
  $('#driver-brief').innerHTML = `
    <div class="title">
      <div class="avatar" style="width:42px;height:42px"><img src="${d.avatar}" alt="${d.name}"/></div>
      <div class="name">${d.name}</div>
      <div class="spacer"></div>
      <span class="status-chip">${statusLabel(d.status)} • <span class="rate">${d.rating.toFixed(1)}</span></span>
    </div>
    <div class="sub">Biển số: ${d.vehicles?.[0]?.plate || ''} • Kinh nghiệm ${d.experience} năm</div>
  `;

  // Route header
  $('#route-title').textContent = '135 Summit Place → 9222 Messerschmidt Circle';

  // Mini-map animation along path
  const svg = $('#mini-map svg');
  const path = svg.getElementById ? svg.getElementById('routePath') : svg.querySelector('#routePath');
  const car = svg.getElementById ? svg.getElementById('carOnRoute') : svg.querySelector('#carOnRoute');
  const len = path.getTotalLength();
  let t = 0;
  clearInterval(window.__driveInt);
  window.__driveInt = setInterval(()=>{
    t = (t + 2) % len;
    const pt = path.getPointAtLength(t);
    car.setAttribute('transform', `translate(${pt.x-12},${pt.y-14}) rotate(${(t/len)*40-20},12,14)`);
  }, 50);

  // Info
  $('#driver-info').innerHTML = `
    <div class="card-title">Thông tin tài xế</div>
    <div class="rows">
      <div class="item"><div class="label">Địa chỉ</div><div class="value">${d.address || '—'}</div></div>
      <div class="item"><div class="label">Phone</div><div class="value">${d.phone}</div></div>
      <div class="item"><div class="label">Ngân hàng</div><div class="value">${d.bank?.name || ''}</div></div>
      <div class="item"><div class="label">Số tài khoản</div><div class="value">${d.bank?.number || ''}</div></div>
    </div>
  `;

  // Passengers
  const passengers = [
    { name: 'Michael Nguyen', rating: 5, comment: 'It was a very good trip and I was satisfied with his driving' },
    { name: 'Phạm Thu Giang', rating: 5, comment: 'Friendly driver. Đúng giờ.' },
    { name: 'Ngô Thị Bích Châm', rating: 5, comment: 'Rất hài lòng. Sẽ đặt lại.' }
  ];
  const pList = $('#passenger-list');
  pList.innerHTML = '';
  passengers.forEach((p,idx)=>{
    const card = document.createElement('div');
    card.className = 'passenger-card';
    card.innerHTML = `
      <div class="avatar" style="width:44px;height:44px"><img src="assets/avatar-user.svg" alt="${p.name}"/></div>
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center"><strong>${p.name}</strong><span class="muted">⋯</span></div>
        <div class="muted">bd de Magenta → Palais Garnier</div>
        <div style="margin-top:6px" class="muted">${p.comment}</div>
        <div class="stars" style="margin-top:6px">${'★'.repeat(p.rating)}</div>
      </div>`;
    if(idx===0){
      card.style.outline = '2px dashed #8bb6ff';
      card.style.outlineOffset = '2px';
      card.style.borderColor = '#cfe1ff';
    }
    pList.appendChild(card);
  });

  // Fill other tabs
  fillHistory(d);
  fillAnalytics(d);
  fillProfile(d);
  fillActivity(d);
  fillVehicles(d);
  setupChat(d);
}

function refreshList() {
  const q = $('#search')?.value || '';
  if (window.currentView === 'employees') {
    // Nếu bạn đã có hàm lọc cho nhân viên thì gọi nó:
    if (typeof renderEmployeeListFiltered === 'function') {
      renderEmployeeListFiltered();
    } else {
      // fallback: dùng hàm renderEmployeeList hiện tại với text search
      renderEmployeeList(q);
    }
  } else {
    // drivers
    if (typeof renderDriverListFiltered === 'function') {
      renderDriverListFiltered();
    } else {
      renderDriverList(q);
    }
  }
}

// Search
$('#search')?.addEventListener('input', () => {
  refreshList();
});

// Filters
['f-status','f-area','f-rating'].forEach(id => {
  document.getElementById(id)?.addEventListener('change', () => {
    refreshList();
  });
});

// Reset
$('#btn-reset-filter')?.addEventListener('click', () => {
  const st = document.getElementById('f-status');
  const ar = document.getElementById('f-area');
  const rt = document.getElementById('f-rating');
  const s  = document.getElementById('search');

  if (st) st.value = 'all';
  if (ar) ar.value = 'all';
  if (rt) rt.value = 'all';
  if (s)  s.value  = '';

  refreshList();
});


// Toggle panels with X buttons
const layoutEl = document.querySelector('.layout');
const driverPanel = document.getElementById('driver-list-panel');
const openLeftBtn = document.getElementById('btn-open-left');
const closeLeftBtn = document.getElementById('btn-close-left');
const closeDetailsBtn = document.getElementById('btn-close-details');

function closeLeftPanel(){
  driverPanel.classList.add('hidden');
  layoutEl.classList.add('no-left');
  openLeftBtn.classList.remove('hidden');
}
function openLeftPanel(){
  driverPanel.classList.remove('hidden');
  layoutEl.classList.remove('no-left');
  openLeftBtn.classList.add('hidden');
}

closeLeftBtn.addEventListener('click', closeLeftPanel);
openLeftBtn.addEventListener('click', openLeftPanel);
closeDetailsBtn.addEventListener('click', ()=>{
  document.getElementById('details').classList.add('hidden');
});


// ================== Simple Charts & Dashboard KPIs ==================
// ====== KPIs + chuỗi biểu đồ (khởi tạo nhẹ) ======
let kpis = { total: 8, success: 3, failed: 0, revenue: 238, cost: 140 }; // triệu
const stateSeries = {
  revenue: [120, 130, 145, 150, 165, 172, 180],   // triệu (7 điểm)
  orders:  [160, 170, 180, 190, 210, 195, 205]    // số đơn/ngày (7 điểm)
};

// Cấu hình nhịp biến động “tự nhiên”
const SIM = {
  avgOrderValueMin: 0.6,  // triệu/đơn
  avgOrderValueMax: 1.2,
  newOrderBias: 0.65,     // 65% tick có đơn mới
  deliverBias:  0.55,     // 55% tick có giao thành công
  failBias:     0.15,     // 15% tick có phát sinh thất bại (tối đa 1 đơn)
  tickMin: 7000,          // 7s
  tickMax: 11000          // 11s
};


function updateKPIs(){
  const set = (id, val) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = val;
    el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
  };

  set('kpi-total',   kpis.total.toLocaleString('vi-VN'));
  set('kpi-success', kpis.success.toLocaleString('vi-VN'));
  set('kpi-failed',  kpis.failed.toLocaleString('vi-VN'));
  set('kpi-revenue', Math.round(kpis.revenue) + ' triệu');
  set('kpi-cost',    Math.round(kpis.cost)    + ' triệu');
}


let revenueChart, orderChart;

function renderLineChart(canvasSelector, data){
  const ctx = document.querySelector(canvasSelector)?.getContext('2d');
  if (!ctx) {
    console.warn('Canvas not found:', canvasSelector);
    return;
  }

  // Kiểm tra Chart.js đã load chưa
  if (typeof Chart === 'undefined') {
    console.warn('Chart.js not loaded yet');
    setTimeout(() => renderLineChart(canvasSelector, data), 100);
    return;
  }

  if (revenueChart) revenueChart.destroy();
  revenueChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['T2','T3','T4','T5','T6','T7','CN'],
      datasets: [{
        label: 'Doanh thu (triệu)',
        data,
        borderColor: '#2563eb',
        backgroundColor: 'rgba(37,99,235,0.18)',
        tension: 0.35, fill: true, borderWidth: 2, pointRadius: 3
      }]
    },
    options: { responsive: true, plugins:{legend:{display:false}}, scales:{y:{beginAtZero:true}} }
  });
}

function renderBarChart(canvasSelector, data){
  const ctx = document.querySelector(canvasSelector)?.getContext('2d');
  if (!ctx) {
    console.warn('Canvas not found:', canvasSelector);
    return;
  }

  // Kiểm tra Chart.js đã load chưa
  if (typeof Chart === 'undefined') {
    console.warn('Chart.js not loaded yet');
    setTimeout(() => renderBarChart(canvasSelector, data), 100);
    return;
  }

  if (orderChart) orderChart.destroy();
  orderChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['T2','T3','T4','T5','T6','T7','CN'],
      datasets: [{ label:'Số đơn', data, backgroundColor:'#3b82f6', borderRadius:8 }]
    },
    options: { responsive: true, plugins:{legend:{display:false}}, scales:{y:{beginAtZero:true}} }
  });
}

function randInt(a, b){ return a + Math.floor(Math.random()*(b-a+1)); }
function randf(a, b){ return a + Math.random()*(b-a); }
function pushKeep(arr, v){ arr.push(v); if(arr.length>7) arr.shift(); }

function tickDashboard(){
  // Tính pending hiện tại
  let pending = Math.max(0, kpis.total - kpis.success - kpis.failed);

  // 3.1 Đơn mới
  const hasNew = Math.random() < SIM.newOrderBias;
  const newOrders = hasNew ? randInt(0, 3) : 0;      // 0–3 đơn
  kpis.total += newOrders;
  pending    += newOrders;

  // 3.2 Giao thành công
  const canDeliver = Math.min(pending, randInt(0, 2) + (Math.random()<0.35?1:0)); // 0–3 đơn
  const delivered  = (Math.random() < SIM.deliverBias) ? canDeliver : 0;
  kpis.success += delivered;
  pending     -= delivered;

  // 3.3 Thất bại (hiếm, tối đa 1)
  const failed = (Math.random() < SIM.failBias && pending>0) ? 1 : 0;
  kpis.failed += failed;
  pending     -= failed;

  // 3.4 Doanh thu & chi phí đi theo đơn đã giao
  const avgVal  = randf(SIM.avgOrderValueMin, SIM.avgOrderValueMax); // triệu/đơn
  const revInc  = delivered * avgVal;
  kpis.revenue  = Math.max(50, kpis.revenue + revInc);
  // Chi phí trơn + nhiễu nhẹ (theo ~62% doanh thu)
  kpis.cost     = Math.max(30, kpis.cost*0.9 + (0.62*kpis.revenue)*0.1 + randf(-1.2, 1.2));

  // 3.5 Cập nhật KPI
  updateKPIs();

  // 3.6 Chuỗi biểu đồ cập nhật êm (EMA thô)
  const lastRev = stateSeries.revenue.at(-1);
  const nextRev = Math.max(60, lastRev*0.9 + revInc*4);           // tăng từ tốn
  pushKeep(stateSeries.revenue, nextRev);

  const lastOrd = stateSeries.orders.at(-1);
  const ordBump = newOrders + delivered;                           // hoạt động trong tick
  const nextOrd = Math.max(80, lastOrd*0.85 + ordBump*22 + randf(0,10));
  pushKeep(stateSeries.orders, nextOrd);

  // 3.7 Vẽ lại biểu đồ (không animation để mượt)
  if (typeof revenueChart !== 'undefined' && revenueChart){
    revenueChart.data.datasets[0].data = [...stateSeries.revenue];
    revenueChart.update('none');
  }
  if (typeof orderChart !== 'undefined' && orderChart){
    orderChart.data.datasets[0].data = [...stateSeries.orders];
    orderChart.update('none');
  }
}


function scheduleTick(){
  const ms = randInt(SIM.tickMin, SIM.tickMax);
  setTimeout(()=>{ tickDashboard(); scheduleTick(); }, ms);
}
scheduleTick();



function initDashboard(){
  updateKPIs();
  renderLineChart('#chart-revenue', stateSeries.revenue);
  renderBarChart('#chart-orders', stateSeries.orders);
  renderMapInto('#dash-map');
}




// ================== Customers ==================
const customers = [
  {name:'Michael Nguyen', phone:'0909 000 111', email:'michael@example.com', type:'individual', orders: 28, rating: 4.9, note:'Good trip and satisfied.',avatar:'https://raw.githubusercontent.com/Chamngo-create/-nh/main/nam_v%C4%83n_ph%C3%B2ng_1-removebg-preview.png'},
  {name:'Lan Phạm', phone:'0908 123 456', email:'lan.pham@acme.vn', type:'business', orders: 14, rating: 4.7, note:'Tài xế thân thiện.',avatar:'https://raw.githubusercontent.com/Chamngo-create/-nh/main/nam_v%C4%83n_ph%C3%B2ng_1-removebg-preview.png'},
  {name:'Quang Trần', phone:'0932 888 777', email:'quang.tran@example.com', type:'individual', orders: 9, rating: 4.6, note:'Giao đúng giờ.', avatar:'https://raw.githubusercontent.com/Chamngo-create/-nh/main/nam_v%C4%83n_ph%C3%B2ng_1-removebg-preview.png'},
  {name:'Phương Võ', phone:'0912 333 444', email:'phuong.vo@company.vn', type:'business', orders: 21, rating: 4.8, note:'Đóng gói cẩn thận.', avatar:'https://raw.githubusercontent.com/Chamngo-create/-nh/main/nam_v%C4%83n_ph%C3%B2ng_1-removebg-preview.png'},
  {name:'Giang Phạm', phone:'0915 111 444', email:'giang.vo@company.vn', type:'business', orders: 22, rating: 4.8, note:'Phục vụ tốt.', avatar:'https://raw.githubusercontent.com/Chamngo-create/-nh/main/nam_v%C4%83n_ph%C3%B2ng_1-removebg-preview.png'},
];


function renderCustomers(){
  const list = $('#customer-list');
  const fb   = $('#customer-feedback');
  if(!list || !fb) return;

  // Ưu tiên mảng đã “bơm” vào window (thường có trường avatar)
  const rows = (window.customers || customers || []);

  list.innerHTML = rows.map(c => {
    const avatar = toRawGithub(c.avatar) || c.avatar || 'assets/avatar-user.svg';
    const rating = Number.isFinite(+c.rating) ? Math.max(0, Math.min(5, +c.rating)) : 0;
    const stars  = '★'.repeat(Math.round(rating)) || '—';

    return `
      <div class="passenger-card" style="grid-template-columns:44px 1fr auto">
        <div class="avatar" style="width:44px;height:44px">
          <img src="${avatar}" alt="${c.name || ''}"
               onerror="this.src='assets/avatar-user.svg'">
        </div>
        <div>
          <strong>${c.name || ''}</strong>
          <div class="muted">${c.phone || ''} • ${(c.email || '')}</div>
        </div>
        <div style="text-align:right">
          <div>Đơn: ${c.orders ?? 0}</div>
          <div class="stars">${stars}</div>
          <div><button class="btn-reset" data-view-customer="${c.name || ''}">Chi tiết</button></div>
        </div>
      </div>
    `;
  }).join('');

  fb.innerHTML = rows.map(c => `
    <div class="notif-item">
      <strong>${c.name || ''}</strong>
      <div class="muted">${c.feedback || c.note || ''}</div>
    </div>
  `).join('');
}

// ================== View switching ==================
function switchView(key){
  $$('.side-btn[data-view]').forEach(b=>b.classList.toggle('active', b.dataset.view===key));
  $('#view-dashboard')?.classList.toggle('hidden', key!=='dashboard');
  $('#view-staff')?.classList.toggle('hidden', key!=='staff');
  $('#view-customers')?.classList.toggle('hidden', key!=='customers');
  $('#view-dispatch')?.classList.toggle('hidden', key!=='dispatch');
  $('#view-logs')?.classList.toggle('hidden', key!=='logs');
  $('#view-settings')?.classList.toggle('hidden', key!=='settings');
  $('#view-finance')?.classList.toggle('hidden', key!=='finance');
  $('#view-help')?.classList.toggle('hidden', key!=='help');
  const bc = {dashboard:'Dashboard', staff:'Nhân sự', customers:'Khách hàng', dispatch:'Điều phối', logs:'Nhật ký', settings:'Cài đặt', finance:'Tài chính', reports:'Báo cáo'};
  const bcel = document.getElementById('breadcrumb'); if(bcel) bcel.textContent = bc[key] || '';
  if(key==='dispatch') renderOrders();
  if(key==='logs') renderLogs();
  if(key==='customers') { renderCustomerTable(); }
  if(key==='staff') { renderDriverTable(); }
  if(key==='reports') { buildAllReports(); }
  if (key === 'finance') {
  requestAnimationFrame(() => {
    initFinance?.();
    startFinanceSync();                  // ✅ bắt đầu đồng bộ chậm theo Dashboard
    window.dispatchEvent(new Event('resize'));
    

  });

} else {
  // Khi rời Finance thì dừng sync để tránh “nhảy số” ở nền
  stopFinanceSync();
}
  if (key === 'help') initHelp();
 

}
$$('.side-btn[data-view]').forEach(btn=>{
  btn.addEventListener('click', ()=> switchView(btn.dataset.view));
});
// Init
document.addEventListener('DOMContentLoaded', () => {
  // --- init có sẵn ---
  renderDriverList();
  renderEmployeeList();
  renderMapInto('#map');
  renderMapInto('#dash-map');
  initDashboard();
  renderCustomers();
  renderDriverTable();
  renderCustomerTable();
  renderOrders();
  renderLogs();
  switchView('dashboard');  // Sửa lại để mặc định hiển thị dashboard


  // === ADDED: logic ẩn/hiện Nhân sự & Bảng ===
  const staffChooser = document.getElementById('staff-chooser');            // khối chọn "Tài xế / Nhân viên / Bảng ..."
  const mapWrap      = document.querySelector('.map-wrap');                 // bản đồ bên phải trong view nhân sự
  const drvTable     = document.getElementById('driver-table-card');        // bảng tài xế
  const empTable     = document.getElementById('employee-table-card');      // bảng nhân viên

  const btnOpenDrv   = document.getElementById('btn-show-driver-table');    // nút "Bảng tài xế"
  const btnOpenEmp   = document.getElementById('btn-show-emp-table');       // nút "Bảng nhân viên"
  const btnCloseDrv  = document.getElementById('btn-close-driver-table');   // nút X của bảng tài xế
  const btnCloseEmp  = document.getElementById('btn-close-emp-table');      // nút X của bảng nhân viên

  function showChooser(){
    staffChooser?.classList.remove('hidden');
    mapWrap?.classList.remove('hidden');
    drvTable?.classList.add('hidden');
    empTable?.classList.add('hidden');
  }
  function openDriverTable(){
    staffChooser?.classList.add('hidden');
    mapWrap?.classList.add('hidden');
    empTable?.classList.add('hidden');
    drvTable?.classList.remove('hidden');
  }
  function openEmpTable(){
    staffChooser?.classList.add('hidden');
    mapWrap?.classList.add('hidden');
    drvTable?.classList.add('hidden');
    empTable?.classList.remove('hidden');
  }

  btnOpenDrv?.addEventListener('click', openDriverTable);
  btnOpenEmp?.addEventListener('click', openEmpTable);
  btnCloseDrv?.addEventListener('click', showChooser);
  btnCloseEmp?.addEventListener('click', showChooser);

  // Khi bấm menu "Nhân sự" ở sidebar → về màn hình chọn
  const navStaff = document.querySelector('[data-view="staff"]') || document.getElementById('nav-staff');
  navStaff?.addEventListener('click', () => {
    if (typeof switchView === 'function') switchView('staff');
    showChooser();
  });

  // Trạng thái ban đầu: màn hình chọn
  showChooser();
});



// Staff switch (Drivers / Employees)
function toggleStaffView(type){
  // set active cho 2 nút xanh
  $$('#staff-switch button').forEach(b => b.classList.toggle('active', b.dataset.type === type));

  // ẨN 2 BẢNG (table)
  document.getElementById('driver-table-card')?.classList.add('hidden');
  document.getElementById('employee-table-card')?.classList.add('hidden');

  // HIỆN map + search + filters
  document.querySelector('.map-wrap')?.classList.remove('hidden');
  document.querySelector('#driver-list-panel .search-box')?.classList.remove('hidden');
  document.querySelector('#driver-list-panel .filters')?.classList.remove('hidden');

  const drvList = document.getElementById('driver-list');
  const empList = document.getElementById('employee-list');
  const inp = document.querySelector('#driver-list-panel .search-box input');
  const stSel = document.getElementById('f-status');
  const arSel = document.getElementById('f-area');
  const rtSel = document.getElementById('f-rating');

  if (type === 'employees') {
    window.currentView = 'employees';

    // hiện list nhân viên, ẩn list tài xế
    drvList?.classList.add('hidden');
    empList?.classList.remove('hidden');

    if (inp) inp.placeholder = 'Search Employee';

    // nạp options cho bộ lọc NHÂN VIÊN
    if (stSel) stSel.innerHTML = `
      <option value="all">Trạng thái: Tất cả</option>
      <option value="active">Đang hoạt động</option>
      <option value="off">Tắt</option>
      <option value="on_leave">Nghỉ phép</option>
      <option value="idle">Tạm rảnh</option>
    `;
    if (rtSel) rtSel.innerHTML = `
      <option value="all">Đánh giá: Tất cả</option>
      <option value="95">Trên 95%</option>
      <option value="90">Trên 90%</option>
    `;
    if (stSel) stSel.value = 'all';
    if (arSel) arSel.value = 'all';
    if (rtSel) rtSel.value = 'all';

    // render nhân viên theo search + filter
    renderEmployeeList($('#search').value || '');
    return;
  }

  // ==== DRIVERS ====
  window.currentView = 'drivers';

  empList?.classList.add('hidden');
  drvList?.classList.remove('hidden');

  if (inp) inp.placeholder = 'Search Driver';

  // nạp options cho bộ lọc TÀI XẾ
  if (stSel) stSel.innerHTML = `
    <option value="all">Trạng thái: Tất cả</option>
    <option value="idle">Đang rảnh</option>
    <option value="on_trip">Đang giao</option>
    <option value="break">Nghỉ</option>
  `;
  // (giữ nguyên danh sách khu vực)
  if (rtSel) rtSel.innerHTML = `
    <option value="all">Đánh giá: Tất cả</option>
    <option value="4">Từ 4.0</option>
    <option value="4.5">Từ 4.5</option>
    <option value="4.8">Từ 4.8</option>
  `;
  if (stSel) stSel.value = 'all';
  if (arSel) arSel.value = 'all';
  if (rtSel) rtSel.value = 'all';

  renderDriverList($('#search').value || '');
}


document.getElementById('btn-staff-employees')?.addEventListener('click', ()=> toggleStaffView('employees'));
document.getElementById('btn-staff-drivers')?.addEventListener('click', ()=> toggleStaffView('drivers'));

// Employees table
const empState = {sortKey:'name', asc:true, page:1, per:6};
function renderEmployeeTable(){
  const tbl = document.getElementById('employee-table'); if(!tbl) return;
  const q=(document.getElementById('emp-search')?.value||'').toLowerCase();
  const role=(document.getElementById('emp-role-filter')?.value||'all');
  const data=[...employees]
    .filter(e=> e.name.toLowerCase().includes(q) || e.phone.includes(q) || (e.email||'').toLowerCase().includes(q))
    .filter(e=> role==='all' ? true : e.role===role)
    .sort((a,b)=>{ const k=empState.sortKey; const av=(a[k]??'').toString().toLowerCase(); const bv=(b[k]??'').toString().toLowerCase(); return empState.asc ? (av>bv?1:av<bv?-1:0) : (av<bv?1:av>bv?-1:0); });
  const start=(empState.page-1)*empState.per, end=start+empState.per; const page=data.slice(start,end);
  tbl.innerHTML = `<thead><tr>
    <th data-k='name'>Nhân viên</th>
    <th data-k='role'>Vai trò</th>
    <th data-k='area'>Khu vực</th>
    <th data-k='phone'>SĐT</th>
    <th data-k='email'>Email</th>
    <th>Status</th>
    <th>Hiệu suất</th>
    <th data-k='join'>Ngày vào</th>
    <th>Chi tiết</th>
  </tr></thead><tbody>
    ${page.map(e=>{ const rate = Math.round((e.perf?.resolved||0)/(e.perf?.cases||1)*100); return `<tr>
      <td>${e.name}</td><td>${e.role}</td><td>${e.area}</td><td>${e.phone}</td><td>${e.email}</td>
      <td><span class='pill' style='${e.status==='Online'?'background:#e9fbea;color:#0a7a3e;border-color:#bcefcf':'background:#f3f4f6;color:#6b7280;border-color:#e5e7eb'}'>${e.status}</span></td>
      <td><div class='progress'><span style='width:${rate}%'></span></div> ${rate}%</td>
      <td>${e.join}</td>
      <td>
       <button class="btn btn-soft-emerald" data-view-emp="${e.id}">
        <i data-lucide="eye"></i><span>Xem</span>
       </button>
      </td>

    </tr>`}).join('')}
  </tbody>`;
  tbl.querySelectorAll('th').forEach(th=> th.onclick=()=>{ const k=th.dataset.k; if(!k) return; empState.asc = empState.sortKey===k ? !empState.asc : true; empState.sortKey=k; renderEmployeeTable(); });
  const pager=document.getElementById('emp-pager'); const pages=Math.ceil(data.length/empState.per); pager.innerHTML=`<button ${empState.page<=1?'disabled':''} id='emp-prev'>Trước</button><span>Trang ${empState.page}/${pages}</span><button ${empState.page>=pages?'disabled':''} id='emp-next'>Sau</button>`; document.getElementById('emp-prev').onclick=()=>{if(empState.page>1){empState.page--; renderEmployeeTable();}}; document.getElementById('emp-next').onclick=()=>{if(empState.page<pages){empState.page++; renderEmployeeTable();}};
  document.getElementById('emp-export').onclick=()=> exportCSV(['name','role','area','phone','email','status','join'], data, 'employees.csv');
  tbl.querySelectorAll('[data-view-emp]').forEach(btn=> btn.onclick=()=> openEmployeeDetail(parseInt(btn.dataset.viewEmp,10)) );
}
document.getElementById('emp-search')?.addEventListener('input', renderEmployeeTable);
document.getElementById('emp-role-filter')?.addEventListener('change', renderEmployeeTable);
document.getElementById('drv-search')?.addEventListener('input', renderDriverTable);
document.getElementById('drv-area-filter')?.addEventListener('change', renderDriverTable);

function openEmployeeDetail(id){
  const e = employees.find(x=>x.id===id); if(!e) return;
  const rate = Math.round((e.perf?.resolved||0)/(e.perf?.cases||1)*100);
  const spark = `<svg viewBox='0 0 300 60' preserveAspectRatio='none' style='width:100%'><rect width='300' height='60' fill='#f7f9fd'/><path d='M 0 40 L 50 35 L 100 28 L 150 32 L 200 26 L 250 20 L 300 24' stroke='#2563eb' stroke-width='2' fill='none'/></svg>`;
  openModal('Chi tiết nhân viên', `
    <div class='rows'>
      <div class='item'><div class='label'>Họ tên</div><div class='value'>${e.name}</div></div>
      <div class='item'><div class='label'>Vai trò</div><div class='value'>${e.role}</div></div>
      <div class='item'><div class='label'>Trạng thái</div><div class='value'>${e.status}</div></div>
      <div class='item'><div class='label'>SĐT</div><div class='value'>${e.phone}</div></div>
      <div class='item'><div class='label'>Email</div><div class='value'>${e.email}</div></div>
      <div class='item'><div class='label'>Khu vực</div><div class='value'>${e.area}</div></div>
      <div class='item'><div class='label'>Ngày vào</div><div class='value'>${e.join}</div></div>
    </div>
    <div class='card-title' style='margin-top:12px'>Hiệu suất</div>
    <div class='rows'>
      <div class='item'><div class='label'>Tổng case</div><div class='value'>${e.perf?.cases||0}</div></div>
      <div class='item'><div class='label'>Đã xử lý</div><div class='value'>${e.perf?.resolved||0}</div></div>
      <div class='item'><div class='label'>Tỷ lệ hoàn thành</div><div class='value'>${rate}%</div></div>
      <div class='item'><div class='label'>Đúng hạn SLA</div><div class='value'>${e.perf?.ontime||0}%</div></div>
    </div>
    <div style='margin-top:10px'>${spark}</div>
    <div class='card-title' style='margin-top:12px'>Phân công ca trực</div>
    <div class='rows'>
      <div class='item'><div class='label'>Ngày</div><input id='as-date' type='date' style='width:100%;border:0;background:transparent;font-weight:700'></div>
      <div class='item'><div class='label'>Ca</div><select id='as-shift' style='width:100%'><option>Sáng</option><option>Chiều</option><option>Tối</option></select></div>
    </div>
    <div style='margin-top:10px;display:flex;gap:8px'>
      <button id='emp-assign' class='btn-reset' style='border:1px solid var(--line)'>Gán ca</button>
      <button id='emp-edit' class='btn-reset' style='border:1px solid var(--line)'>Chỉnh sửa thông tin</button>
    </div>
  `);
  document.getElementById('emp-edit').onclick=()=>{
    openModal('Chỉnh sửa nhân viên', `
      <div class='rows'>
        <div class='item'><div class='label'>Họ tên</div><input id='e-name' value='${e.name}' style='width:100%;border:0;background:transparent;font-weight:700'></div>
        <div class='item'><div class='label'>Vai trò</div><input id='e-role' value='${e.role}' style='width:100%;border:0;background:transparent;font-weight:700'></div>
        <div class='item'><div class='label'>SĐT</div><input id='e-phone' value='${e.phone}' style='width:100%;border:0;background:transparent;font-weight:700'></div>
        <div class='item'><div class='label'>Email</div><input id='e-email' value='${e.email}' style='width:100%;border:0;background:transparent;font-weight:700'></div>
        <div class='item'><div class='label'>Khu vực</div><input id='e-area' value='${e.area}' style='width:100%;border:0;background:transparent;font-weight:700'></div>
        <div class='item'><div class='label'>Ngày vào</div><input id='e-join' value='${e.join}' style='width:100%;border:0;background:transparent;font-weight:700'></div>
      </div>
      <div style='margin-top:10px'><button id='e-save' class='btn-reset' style='border:1px solid var(--line)'>Lưu</button></div>
    `);
    document.getElementById('e-save').onclick=()=>{ e.name=$('#e-name').value; e.role=$('#e-role').value; e.phone=$('#e-phone').value; e.email=$('#e-email').value; e.area=$('#e-area').value; e.join=$('#e-join').value; modal.classList.remove('show'); renderEmployeeTable(); pushNotif('Đã cập nhật thông tin nhân viên'); pushLog && pushLog('employee','Cập nhật '+e.name); };
  };
  document.getElementById('emp-assign').onclick=()=>{ const d=$('#as-date').value||new Date().toISOString().slice(0,10); const s=$('#as-shift').value; pushNotif(`Gán ca cho ${e.name}: ${d} • ${s}`); pushLog && pushLog('assign','Gán ca '+e.name+` ${d} ${s}`); modal.classList.remove('show'); };
}

// Provide a simple renderer if none exists (per your snippet)
if (typeof window !== 'undefined' && !window.renderEmployeeTable) {
  window.renderEmployeeTable = function renderEmployeeTable() {
    const table = document.getElementById('employee-table');
    if (!table) return;
    table.innerHTML = `
      <tr>
        <th>Tên</th>
        <th>Vai trò</th>
        <th>Trạng thái</th>
        <th>SĐT</th>
        <th>Email</th>
        <th>Khu vực</th>
        <th>Hiệu suất</th>
      </tr>
      ${employees.map(e => `
        <tr>
          <td>${e.name}</td>
          <td>${e.role}</td>
          <td>${e.status||''}</td>
          <td>${e.phone}</td>
          <td>${e.email||''}</td>
          <td>${e.area||''}</td>
          <td>${e.perf ? `${e.perf.resolved}/${e.perf.cases} (${e.perf.ontime}%)` : ''}</td>
        </tr>
      `).join('')}
    `;
  };
}

// ================== STAFF SWITCH (Drivers vs Employees) ==================
// Compatibility layer matching user's requested snippet while using existing logic
(function(){
  const staffSwitch = document.getElementById('staff-switch');
  const btnDrivers = document.getElementById('btn-staff-drivers');
  const btnEmployees = document.getElementById('btn-staff-employees');
  const drvCard = document.getElementById('driver-table-card');
  const empCard = document.getElementById('employee-table-card');
  if (staffSwitch && btnDrivers && btnEmployees) {
    staffSwitch.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      [btnDrivers, btnEmployees].forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const type = btn.dataset.type;
      if (typeof toggleStaffView === 'function') {
        toggleStaffView(type);
      } else {
        if (type === 'drivers') {
          drvCard?.classList.remove('hidden');
          empCard?.classList.add('hidden');
        } else {
          drvCard?.classList.add('hidden');
          empCard?.classList.remove('hidden');
          try { renderEmployeeTable(); } catch (_) {}
        }
      }
    });
  }
  if (typeof renderEmployeeTable === 'function') {
    // Ensure employee table is rendered at least once
    try { renderEmployeeTable(); } catch (_) {}
  }
})();

// Preselect Cao Tuấn Khang to demonstrate the detailed page
const preselect = drivers.find(d=>d.name.startsWith('Cao Tuấn Khang'))?.id || drivers[0].id;
selectDriver(preselect);

// Tabs behavior
$('#detail-tabs').addEventListener('click', (e)=>{
  const btn = e.target.closest('.tab');
  if(!btn) return;
  $$('.tab', $('#detail-tabs')).forEach(t=>t.classList.remove('active'));
  btn.classList.add('active');
  const tab = btn.dataset.tab;
  $$('.tab-panel', document).forEach(p=>{
    if(p.dataset.tab===tab) p.classList.remove('hidden'); else if(['overview','history','analytics','profile','activity','vehicles','chat'].includes(p.dataset.tab)) p.classList.add('hidden');
  });
});

// Notifications
const notifDrawer = $('#notif-drawer');
const notifList = $('#notif-list');
const bellBtn = document.querySelector('.bell');
bellBtn.addEventListener('click', ()=>{
  notifDrawer.classList.toggle('hidden');
});
$('#notif-clear').addEventListener('click', ()=>{
  notifList.innerHTML='';
});
function pushNotif(text){
  const item = document.createElement('div');
  item.className='notif-item';
  const time = new Date().toLocaleTimeString('vi-VN', {hour:'2-digit', minute:'2-digit'});
  item.innerHTML = `<div><strong>${text}</strong></div><div class='muted' style='margin-top:4px'>${time}</div>`;
  notifList.prepend(item);
}

// Real-time simulation for positions and status
setInterval(()=>{
  // move each car slightly
  mapCars.forEach(p=>{
    p.left += (Math.random()-0.5)*2;
    p.top  += (Math.random()-0.5)*2;
    p.rotate += (Math.random()-0.5)*6;
    p.left = Math.max(20, Math.min(80, p.left));
    p.top  = Math.max(25, Math.min(80, p.top));
    const els = document.querySelectorAll(`.car[data-id='${p.id}']`);
    els.forEach(el=>{
      el.style.left = p.left+'%';
      el.style.top = p.top+'%';
      el.style.transform = `translate(-50%,-50%) rotate(${p.rotate}deg)`;
    });
  });
  // random status flip
  const d = drivers[Math.floor(Math.random()*drivers.length)];
  const states = ['idle','on_trip','break'];
  const old = d.status;
  d.status = states[Math.floor(Math.random()*states.length)];
  if(old!==d.status){
    pushNotif(`${d.name} chuyển trạng thái: ${statusLabel(old)} → ${statusLabel(d.status)}`);
    if(typeof pushLog==='function') pushLog('status', `${d.name}: ${statusLabel(old)} → ${statusLabel(d.status)}`);
    // re-render list highlight and brief if selected
    renderDriverList($('#search').value);
    if(selectedId===d.id) fillDriverDetails(d);
  }
}, 3000);

// ============ Tab fillers ============
function fillHistory(d){
  const wrap = $('#history');
  const places = ['Chợ An Đông','Bến Thành Market','Vạn Hạnh Mall','Bệnh viện Chợ Rẫy','Đầm Sen Park','Landmark 81','Bitexco','Hùng Vương Plaza','Nguyễn Trãi, Q5','Đại lộ Võ Văn Kiệt'];
  const rows = Array.from({length:8},(_,i)=>{
    const a = places[Math.floor(Math.random()*places.length)];
    let b = places[Math.floor(Math.random()*places.length)];
    if(b===a) b = places[(places.indexOf(a)+1)%places.length];
    const t = new Date(Date.now()- (i+1)*3600*1000).toLocaleString('vi-VN');
    const fare = (50 + Math.floor(Math.random()*70))*1000;
    const r = 4 + Math.floor(Math.random()*2);
    return {from:a,to:b,date:t,fare: fare.toLocaleString('vi-VN')+'đ', rating:r};
  });
  wrap.innerHTML = `<div class='card-title'>Lịch sử chuyến</div>` +
    rows.map(tr=>`<div class='passenger-card' style='grid-template-columns:1fr auto'>
      <div><strong>${tr.from}</strong> → <strong>${tr.to}</strong><div class='muted'>${tr.date}</div></div>
      <div style='text-align:right'><div>${tr.fare}</div><div class='stars'>${'★'.repeat(tr.rating)}</div></div>
    </div>`).join('');
}

// ================== Tables, Dispatch, Logs, Settings ==================
// Simple CSV export
function exportCSV(headers, rows, filename){
  const csv = [headers.join(','), ...rows.map(r=> headers.map(h=> JSON.stringify(r[h]??'')).join(','))].join('\n');
  const blob = new Blob([csv], {type:'text/csv'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href=url; a.download=filename; a.click(); URL.revokeObjectURL(url);
}

// Driver table with sort/pagination
// state moved to top to avoid TDZ
function renderDriverTable(){
  const table = document.getElementById('driver-table'); if(!table) return;
  const pager = document.getElementById('drv-pager');
  const q = (document.getElementById('drv-search')?.value||'').toLowerCase();
  const farea = document.getElementById('drv-area-filter')?.value||'all';
  const data = [...drivers]
    .filter(d=> d.name.toLowerCase().includes(q) || d.phone.includes(q))
    .filter(d=> farea==='all' ? true : d.area===farea)
    .sort((a,b)=>{
    const k=drvState.sortKey; const av=(a[k]??'').toString().toLowerCase(); const bv=(b[k]??'').toString().toLowerCase();
    return drvState.asc ? (av>bv?1:av<bv?-1:0) : (av<bv?1:av>bv?-1:0);
  });
  const start=(drvState.page-1)*drvState.per, end=start+drvState.per; const pageData=data.slice(start,end);
  table.innerHTML = `<thead><tr>
    <th data-k='name'>Tài xế</th>
    <th data-k='area'>Khu vực</th>
    <th data-k='status'>Trạng thái</th>
    <th data-k='rating'>Sao</th>
    <th data-k='rides'>Chuyến hoàn thành</th>
    <th>Hiệu suất</th>
    <th data-k='phone'>SĐT</th>
    <th>Chi tiết</th>
  </tr></thead><tbody>
  ${pageData.map(d=>{ const eff=calcEff(d); return `<tr>
    <td>${d.name}</td>
    <td>${d.area}</td>
    <td>${statusChip(d.status)}</td>
    <td>${d.rating}</td>
    <td>${d.rides}</td>
    <td>
     <div class="driver-eff-wrap">
      <div class="driver-eff-row">
       <span class="eff-label eff-zap"><i data-lucide="zap"></i>Hiệu suất</span>
       <span>${eff.rate}%</span>
      </div>
      <div class="driver-eff-bar"><span style="width:${eff.rate}%"></span></div>
      <div class="driver-eff-row">
       <span class="eff-label eff-clock"><i data-lucide="clock"></i>Đúng giờ</span>
       <span>${eff.ontime}%</span>
      </div>
      <div class="driver-eff-bar driver-ontime"><span style="width:${eff.ontime}%"></span></div>
     </div>
    </td>


    <td>${d.phone}</td>
    <td>
     <button class="btn btn-soft-indigo" data-view-driver="${d.id}">
      <i data-lucide="arrow-up-right"></i><span>Xem chi tiết</span>
     </button>
    </td>

  </tr>`}).join('')}
  </tbody>`;
  table.querySelectorAll('th').forEach(th=> th.onclick=()=>{ const k=th.dataset.k; if(!k) return; drvState.asc = drvState.sortKey===k ? !drvState.asc : true; drvState.sortKey=k; renderDriverTable(); });
  const pages = Math.ceil(data.length/drvState.per);
  pager.innerHTML = `<button ${drvState.page<=1?'disabled':''} id='drv-prev'>Trước</button><span>Trang ${drvState.page}/${pages}</span><button ${drvState.page>=pages?'disabled':''} id='drv-next'>Sau</button>`;
  document.getElementById('drv-prev').onclick=()=>{ if(drvState.page>1){ drvState.page--; renderDriverTable(); } };
  document.getElementById('drv-next').onclick=()=>{ if(drvState.page<pages){ drvState.page++; renderDriverTable(); } };
  document.getElementById('drv-export').onclick=()=>{
    exportCSV(['name','area','status','rating','rides','phone'], data.map(d=>({name:d.name, area:d.area, status:statusLabel(d.status), rating:d.rating, rides:d.rides, phone:d.phone})), 'drivers.csv');
  };
  // View detail
  table.querySelectorAll('[data-view-driver]').forEach(btn=>{
    btn.addEventListener('click', ()=> openDriverDetail(parseInt(btn.dataset.viewDriver,10)) );
  });
}

// Customers table
// state moved to top to avoid TDZ
function renderCustomerTable(){
  const table = document.getElementById('customer-table'); if(!table) return;
  const pager = document.getElementById('cus-pager');
  const q=(document.getElementById('cus-search')?.value||'').toLowerCase();
  const t=(document.getElementById('cus-type-filter')?.value||'all');
  const data = [...customers]
    .filter(c=> c.name.toLowerCase().includes(q) || c.phone.includes(q) || (c.email||'').toLowerCase().includes(q))
    .filter(c=> t==='all'? true : c.type===t)
    .sort((a,b)=>{ const k=cusState.sortKey; const av=(a[k]??'').toString().toLowerCase(); const bv=(b[k]??'').toString().toLowerCase(); return cusState.asc ? (av>bv?1:av<bv?-1:0) : (av<bv?1:av>bv?-1:0); });
  const start=(cusState.page-1)*cusState.per, end=start+cusState.per; const pageData=data.slice(start,end);
  table.innerHTML = `<thead><tr>
    <th data-k='name'>Khách hàng</th>
    <th data-k='phone'>SĐT</th>
    <th data-k='email'>Email</th>
    <th data-k='type'>Loại</th>
    <th data-k='orders'>Số đơn</th>
    <th data-k='rating'>Đánh giá</th>
    <th>Chi tiết</th>
  </tr></thead><tbody>
  ${pageData.map(c=>`<tr><td>${c.name}</td><td>${c.phone}</td><td>${c.email||''}</td><td>${c.type||'individual'}</td><td>${c.orders}</td><td>${c.rating}</td><td><button class='btn-reset' data-view-customer='${c.name}'>Chi tiết</button></td></tr>`).join('')}
  </tbody>`;
  if (window.lucide && lucide.createIcons) lucide.createIcons();
  table.querySelectorAll('th').forEach(th=> th.onclick=()=>{ const k=th.dataset.k; if(!k) return; cusState.asc = cusState.sortKey===k ? !cusState.asc : true; cusState.sortKey=k; renderCustomerTable(); });
  const pages=Math.ceil(data.length/cusState.per);
  pager.innerHTML = `<button ${cusState.page<=1?'disabled':''} id='cus-prev'>Trước</button><span>Trang ${cusState.page}/${pages}</span><button ${cusState.page>=pages?'disabled':''} id='cus-next'>Sau</button>`;
  document.getElementById('cus-prev').onclick=()=>{ if(cusState.page>1){ cusState.page--; renderCustomerTable(); } };
  document.getElementById('cus-next').onclick=()=>{ if(cusState.page<pages){ cusState.page++; renderCustomerTable(); } };
  document.getElementById('cus-export').onclick=()=>{
    exportCSV(['name','phone','orders','rating'], data, 'customers.csv');
  };
  table.querySelectorAll('[data-view-customer]').forEach(btn=>{
    btn.onclick = ()=> openCustomerDetail(btn.dataset.viewCustomer);
  });
}

// ===== Modals & detail renderers =====
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');
document.getElementById('modal-close')?.addEventListener('click', ()=> modal.classList.remove('show'));
function openModal(title, html){ modalTitle.textContent=title; modalBody.innerHTML=html; modal.classList.add('show'); }

function openDriverDetail(id){
  const d = drivers.find(x=>x.id===id); if(!d) return;
  const eff = calcEff(d);
  const mini = `<svg viewBox='0 0 300 60' preserveAspectRatio='none' style='width:100%'><rect width='300' height='60' fill='#f7f9fd'/><path d='M 0 40 L 60 30 L 120 35 L 180 25 L 240 28 L 300 20' stroke='#22c55e' stroke-width='2' fill='none'/></svg>`;
  const veh = d.vehicles?.[0]||{};
  openModal('Chi tiết tài xế', `
    <div class='rows'>
      <div class='item'><div class='label'>Họ tên</div><div class='value'>${d.name}</div></div>
      <div class='item'><div class='label'>CCCD</div><div class='value'>${d.cccd||'—'}</div></div>
      <div class='item'><div class='label'>SĐT</div><div class='value'>${d.phone}</div></div>
      <div class='item'><div class='label'>Email</div><div class='value'>${d.email||'—'}</div></div>
      <div class='item'><div class='label'>Địa chỉ</div><div class='value'>${d.address}</div></div>
      <div class='item'><div class='label'>Ngày vào làm</div><div class='value'>${d.join||'—'}</div></div>
    </div>
    <div class='card-title' style='margin-top:12px'>Phương tiện</div>
    <div class='rows'>
      <div class='item'><div class='label'>Biển số</div><div class='value'>${veh.plate||'—'}</div></div>
      <div class='item'><div class='label'>Loại xe</div><div class='value'>${veh.model||'—'}</div></div>
      <div class='item'><div class='label'>Màu</div><div class='value'>${veh.color||'—'}</div></div>
      <div class='item'><div class='label'>Tình trạng</div><div class='value'>${statusLabel(d.status)}</div></div>
    </div>
    <div class='card-title' style='margin-top:12px'>Hiệu suất</div>
    <div class='rows'>
      <div class='item'><div class='label'>Số chuyến</div><div class='value'>${d.stats?.total||d.rides}</div></div>
      <div class='item'><div class='label'>Hoàn thành</div><div class='value'>${d.rides}</div></div>
      <div class='item'><div class='label'>Tỉ lệ hoàn thành</div><div class='value'>${eff.rate}%</div></div>
      <div class='item'><div class='label'>Đúng giờ</div><div class='value'>${eff.ontime}%</div></div>
    </div>
    <div style='margin-top:10px'>${mini}</div>
    <div style='margin-top:12px'><button id='md-edit-driver' class='btn-reset' style='border:1px solid var(--line)'>Chỉnh sửa thông tin</button></div>
  `);
  document.getElementById('md-edit-driver').onclick = ()=>{
    fillProfile(d); // reuse profile form
    openModal('Chỉnh sửa thông tin', document.getElementById('profile').innerHTML);
  };
}

function openCustomerDetail(name){
  const c = customers.find(x=>x.name===name); if(!c) return;
  const orders = Array.from({length:5},(_,i)=>({id:'OD'+(1000+i), date:new Date(Date.now()-i*86400000).toLocaleDateString('vi-VN'), amount: (50+Math.floor(Math.random()*50))*1000, status: ['Hoàn thành','Đang giao','Đã hủy'][Math.floor(Math.random()*3)] }));
  openModal('Chi tiết khách hàng', `
    <div class='rows'>
      <div class='item'><div class='label'>Họ tên</div><div class='value'>${c.name}</div></div>
      <div class='item'><div class='label'>SĐT</div><div class='value'>${c.phone}</div></div>
      <div class='item'><div class='label'>Email</div><div class='value'>${c.email||'—'}</div></div>
      <div class='item'><div class='label'>Loại khách</div><div class='value'>${c.type||'individual'}</div></div>
    </div>
    <div class='card-title' style='margin-top:12px'>Lịch sử đơn hàng</div>
    <div class='table-wrap'><table>
      <thead><tr><th>Mã đơn</th><th>Ngày</th><th>Giá trị</th><th>Trạng thái</th></tr></thead>
      <tbody>${orders.map(o=>`<tr><td>${o.id}</td><td>${o.date}</td><td>${o.amount.toLocaleString('vi-VN')}đ</td><td>${o.status}</td></tr>`).join('')}</tbody>
    </table></div>
    <div class='card-title' style='margin-top:12px'>Phản hồi & Hỗ trợ</div>
    <div class='rows'>
      <div class='item'><div class='label'>Mã đơn</div><input id='sup-order' placeholder='Nhập mã đơn' style='width:100%;border:0;background:transparent;font-weight:700'></div>
      <div class='item'><div class='label'>Mức độ</div><select id='sup-level' style='width:100%'><option>Thấp</option><option>Trung</option><option>Cao</option></select></div>
      <div class='item' style='grid-column: span 2'><div class='label'>Nội dung</div><textarea id='sup-text' style='width:100%;min-height:80px;border:0;background:transparent'></textarea></div>
    </div>
    <div style='margin-top:10px'><button id='sup-save' class='btn-reset' style='border:1px solid var(--line)'>Ghi nhận</button></div>
  `);
  document.getElementById('sup-save').onclick = ()=>{
    pushNotif(`Tiếp nhận phản hồi từ ${c.name} cho đơn ${document.getElementById('sup-order').value||'—'}`);
    pushLog && pushLog('support', `Feedback ${c.name}`);
    modal.classList.remove('show');
  };
}




// ===== Helpers cho màu khu vực & badge =====
function tagClassByDistrict(d){
  const t = (d || '').toLowerCase();
  if (t.includes('quận 1'))  return 'tag--q1';
  if (t.includes('quận 5'))  return 'tag--q5';
  if (t.includes('quận 7'))  return 'tag--q7';
  if (t.includes('quận 10')) return 'tag--q10';
  return 'tag--q1';
}

function statusBadge(st){
  const s = (st || '').toLowerCase();
  if (s === 'assigned')
    return `<span class="badge badge--assigned"><i data-lucide="user-check"></i><span>assigned</span></span>`;
  if (s === 'pending')
    return `<span class="badge badge--pending"><i data-lucide="clock"></i><span>pending</span></span>`;
  return `<span class="badge badge--failed"><i data-lucide="alert-triangle"></i><span>failed</span></span>`;
}

// ===== Render danh sách đơn điều phối =====
function renderOrders(){
  const list = document.getElementById('dispatch-list');  // ✅ ID mới
  if (!list) return;

  // Render danh sách đơn với thẻ nhiều màu
  list.innerHTML = Orders.map(o => `
    <div class="order-card">
      <div>
        <div class="order-title">#${o.id} • ${o.from} → ${o.to}</div>
        <div class="order-meta">
          <span class="tag ${tagClassByDistrict(o.area || o.district)}">
            ${o.area || o.district || '—'}
          </span>
        </div>
      </div>
      <div>${statusBadge(o.status)}</div>
    </div>
  `).join('');

  // ✅ Đổ dữ liệu vào các select mới
  const selOrder = document.getElementById('sel-order');
  const selDriver = document.getElementById('sel-driver');

  if (selOrder){
    selOrder.innerHTML = Orders
     .filter(o => o.status === 'pending')
     .map(o => `<option value="${o.id}">#${o.id} (${o.area || o.district || ''})</option>`)
     .join('');

  }

  if (selDriver && Array.isArray(drivers)){
    selDriver.innerHTML = drivers
      .map(d => `<option value="${d.id}">${d.name} (${d.area})</option>`)
      .join('');
  }

  // Gọi lại Lucide để icon hiển thị
  if (window.lucide && lucide.createIcons) lucide.createIcons();
}

// ===== Sự kiện nút "Gán" =====
document.getElementById('btn-assign')?.addEventListener('click', ()=>{
  const id = document.getElementById('sel-order')?.value;       // ✅ ID mới
  const driverId = parseInt(document.getElementById('sel-driver')?.value, 10); // ✅ ID mới
  const area = document.getElementById('assign-area')?.value || '—';

  const o = Orders.find(x => x.id === id);
  const d = drivers.find(x => x.id === driverId);
  if (!o || !d) return;

  // cập nhật trạng thái
  o.status = 'assigned';

  // ghi log & thông báo (nếu có hàm này)
  pushNotif?.(`Đã gán đơn #${o.id} cho ${d.name} (${area})`);
  pushLog?.('assign', `Assign #${o.id} -> ${d.name} (${area})`);

  renderOrders(); // cập nhật lại danh sách
});

// Audit log
const logs = [];
function pushLog(type, message){ logs.unshift({time: new Date().toLocaleString('vi-VN'), type, message}); renderLogs(); }
function renderLogs(){
  const tbl = document.getElementById('log-table'); if(!tbl) return;
  tbl.innerHTML = `<thead><tr><th>Thời gian</th><th>Loại</th><th>Chi tiết</th></tr></thead>` +
    `<tbody>${logs.map(l=>`<tr><td>${l.time}</td><td>${l.type}</td><td>${l.message}</td></tr>`).join('')}</tbody>`;
}

// Settings
const settings = JSON.parse(localStorage.getItem('settings_3i')||'{}');
function loadSettings(){
  document.getElementById('set-notif') && (document.getElementById('set-notif').checked = settings.notif ?? true);
  document.getElementById('set-sla') && (document.getElementById('set-sla').value = settings.sla ?? 30);
  document.getElementById('set-areas') && (document.getElementById('set-areas').value = settings.areas ?? 'Quận 1, Quận 3, Quận 5');
}
function saveSettings(){
  const st = {
    notif: document.getElementById('set-notif').checked,
    sla: parseInt(document.getElementById('set-sla').value,10)||30,
    areas: document.getElementById('set-areas').value
  };
  localStorage.setItem('settings_3i', JSON.stringify(st));
  pushNotif('Đã lưu cài đặt'); pushLog('settings','Cập nhật cấu hình');
}
document.getElementById('btn-save-settings')?.addEventListener('click', saveSettings);
loadSettings();

// ================== Reports (Revenue/Performance/Stock) ==================
function setDefaultDates(){
  const to = new Date(); const from = new Date(Date.now()-6*86400000);
  const fmt = (d)=> d.toISOString().slice(0,10);
  document.getElementById('rep-date-from') && (document.getElementById('rep-date-from').value = fmt(from));
  document.getElementById('rep-date-to') && (document.getElementById('rep-date-to').value = fmt(to));
}
setDefaultDates();

function makeTable(el, headers, rows){
  if(!el) return; el.innerHTML = `<thead><tr>${headers.map(h=>`<th>${h}</th>`).join('')}</tr></thead>`+
    `<tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>`;
}

function buildRevenueReport(){
  const tbl = document.getElementById('rep-revenue-table'); if(!tbl) return;
  const from = new Date(document.getElementById('rep-date-from').value || Date.now()-6*86400000);
  const to = new Date(document.getElementById('rep-date-to').value || Date.now());
  const days = Math.max(1, Math.round((to - from)/86400000)+1);
  const rows = Array.from({length:days},(_,i)=>{
    const d = new Date(from.getTime()+i*86400000);
    const orders = 150 + Math.floor(Math.random()*120);
    const revenue = orders * (25_000 + Math.floor(Math.random()*10_000));
    const cost = Math.floor(revenue * (0.55 + Math.random()*0.1));
    const profit = revenue - cost;
    return [d.toLocaleDateString('vi-VN'), orders, revenue.toLocaleString('vi-VN'), cost.toLocaleString('vi-VN'), profit.toLocaleString('vi-VN')];
  });
  makeTable(tbl, ['Ngày','Đơn hàng','Doanh thu (đ)','Chi phí (đ)','Lợi nhuận (đ)'], rows);
}

function buildAreaReport(){
  const tbl = document.getElementById('rep-area-table'); if(!tbl) return;
  const groups = {};
  drivers.forEach(d=>{
    const g = groups[d.area] || (groups[d.area]={area:d.area, drivers:0, rides:0, star:0});
    g.drivers++; g.rides += d.rides; g.star += d.rating;
  });
  const rows = Object.values(groups).map(g=>[g.area, g.drivers, g.rides, (g.star/g.drivers).toFixed(2)]);
  makeTable(tbl, ['Khu vực','Số tài xế','Tổng chuyến','Sao TB'], rows);
}

function buildDriverReport(){
  const tbl = document.getElementById('rep-driver-table'); if(!tbl) return;
  const rows = drivers.map(d=>[d.name, d.area, statusLabel(d.status), d.rides, d.rating.toFixed(1), d.phone]);
  makeTable(tbl, ['Tài xế','Khu vực','Trạng thái','Chuyến','Sao','SĐT'], rows);
}

const stock = [
  {sku:'BOX-S', name:'Thùng carton S', stock:420, in:120, out:80},
  {sku:'BOX-M', name:'Thùng carton M', stock:300, in:60, out:110},
  {sku:'TAPE', name:'Băng keo 48mm', stock:520, in:200, out:160},
  {sku:'SEAL', name:'Niêm phong', stock:190, in:30, out:20}
];
function buildStockReport(){
  const tbl = document.getElementById('rep-stock-table'); if(!tbl) return;
  const rows = stock.map(i=>[i.sku, i.name, i.stock, i.in, i.out]);
  makeTable(tbl, ['SKU','Tên vật tư','Tồn kho','Nhập','Xuất'], rows);
}

function buildAllReports(){
  buildRevenueReport(); buildAreaReport(); buildDriverReport(); buildStockReport();
}

// Export helpers (Excel via HTML table, PDF via print)
function exportTableToExcel(tableId, filename){
  const table = document.getElementById(tableId); if(!table) return;
  const html = `<!DOCTYPE html><meta charset="utf-8"><table>${table.innerHTML}</table>`;
  const blob = new Blob([html], {type:'application/vnd.ms-excel'});
  const url = URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download=filename; a.click(); URL.revokeObjectURL(url);
  pushLog && pushLog('export', `Excel ${filename}`);
}
function exportTableToPDF(tableId, title){
  const table = document.getElementById(tableId); if(!table) return;
  const w = window.open('','_blank');
  w.document.write(`<!doctype html><html><head><meta charset='utf-8'><title>${title}</title><style>body{font-family:Segoe UI,Roboto,Arial;padding:24px} h1{font-size:18px;margin:0 0 12px} table{width:100%;border-collapse:collapse} th,td{border:1px solid #ddd;padding:8px;text-align:left} th{background:#f2f5fb}</style></head><body><h1>${title}</h1><table>${table.innerHTML}</table></body></html>`);
  w.document.close(); w.focus(); w.print();
  pushLog && pushLog('export', `PDF ${title}`);
}

// Wire buttons
document.getElementById('rep-rev-refresh')?.addEventListener('click', buildRevenueReport);
document.getElementById('rep-rev-xls')?.addEventListener('click', ()=>exportTableToExcel('rep-revenue-table','report_revenue.xls'));
document.getElementById('rep-rev-pdf')?.addEventListener('click', ()=>exportTableToPDF('rep-revenue-table','Báo cáo doanh thu & lợi nhuận'));
document.getElementById('rep-area-xls')?.addEventListener('click', ()=>exportTableToExcel('rep-area-table','report_area.xls'));
document.getElementById('rep-area-pdf')?.addEventListener('click', ()=>exportTableToPDF('rep-area-table','Hiệu suất theo khu vực'));
document.getElementById('rep-driver-xls')?.addEventListener('click', ()=>exportTableToExcel('rep-driver-table','report_driver.xls'));
document.getElementById('rep-driver-pdf')?.addEventListener('click', ()=>exportTableToPDF('rep-driver-table','Hiệu suất theo tài xế'));
document.getElementById('rep-stock-xls')?.addEventListener('click', ()=>exportTableToExcel('rep-stock-table','report_stock.xls'));
document.getElementById('rep-stock-pdf')?.addEventListener('click', ()=>exportTableToPDF('rep-stock-table','Báo cáo tồn kho'));

// ================== Finance ==================
function renderFinanceSummary(){
  const rev = 320; const cost = 180; const profit = rev - cost; // triệu
  const set = (id,val)=>{ const el=document.getElementById(id); if(el) el.textContent = Math.round(val) + ' triệu'; };
  set('fin-rev', rev); set('fin-cost', cost); set('fin-profit', profit);
}
function renderAreaRevenueChart(){ renderBarChart('#fin-area-chart', [80,70,60,40,35,30]); }
const payrollState = {page:1, per:6};
function renderPayroll(){
  const tbl = document.getElementById('fin-payroll'); if(!tbl) return;
  const rows = drivers.map(d=>{ const eff=calcEff(d); const unit=25_000; const revenue = d.rides*unit; const bonus = eff.ontime>95? Math.round(revenue*0.1):0; const penalty=0; const salary = revenue + bonus - penalty; return {name:d.name, trips:d.rides, revenue, bonus, penalty, salary}; });
  const start=(payrollState.page-1)*payrollState.per, end=start+payrollState.per; const page=rows.slice(start,end);
  tbl.innerHTML = `<thead><tr><th>Tài xế</th><th>Chuyến</th><th>Doanh thu</th><th>Thưởng</th><th>Phạt</th><th>Lương cuối</th></tr></thead>`+
    `<tbody>${page.map(r=>`<tr><td>${r.name}</td><td>${r.trips}</td><td>${r.revenue.toLocaleString('vi-VN')}đ</td><td>${r.bonus.toLocaleString('vi-VN')}đ</td><td>${r.penalty.toLocaleString('vi-VN')}đ</td><td>${r.salary.toLocaleString('vi-VN')}đ</td></tr>`).join('')}</tbody>`;
  const pager = document.getElementById('fin-payroll-pager'); const pages=Math.ceil(rows.length/payrollState.per); pager.innerHTML = `<button ${payrollState.page<=1?'disabled':''} id='fin-prev'>Trước</button><span>Trang ${payrollState.page}/${pages}</span><button ${payrollState.page>=pages?'disabled':''} id='fin-next'>Sau</button>`; document.getElementById('fin-prev').onclick=()=>{if(payrollState.page>1){payrollState.page--; renderPayroll();}}; document.getElementById('fin-next').onclick=()=>{if(payrollState.page<pages){payrollState.page++; renderPayroll();}};
  document.getElementById('fin-export-payroll').onclick=()=> exportTableToExcel('fin-payroll','payroll.xls');
}
const costItems=[];
function renderCosts(){
  const tbl = document.getElementById('fin-costs'); if(!tbl) return;
  tbl.innerHTML = `<thead><tr><th>Ngày</th><th>Loại</th><th>Số tiền</th><th>Ghi chú</th></tr></thead>` +
    `<tbody>${costItems.map(c=>`<tr><td>${c.date}</td><td>${c.type}</td><td>${c.amount.toLocaleString('vi-VN')}đ</td><td>${c.note||''}</td></tr>`).join('')}</tbody>`;
  renderCostPie();
}
function renderCostPie(){
  const svg = document.getElementById('fin-pie'); if(!svg) return; const types={}; costItems.forEach(c=> types[c.type]=(types[c.type]||0)+c.amount); const total=Object.values(types).reduce((a,b)=>a+b,0)||1; let acc=0; const cx=110,cy=110,r=90; svg.innerHTML=''; Object.entries(types).forEach(([k,v],i)=>{ const a1=acc/total*2*Math.PI; acc+=v; const a2=acc/total*2*Math.PI; const x1=cx+r*Math.cos(a1), y1=cy+r*Math.sin(a1); const x2=cx+r*Math.cos(a2), y2=cy+r*Math.sin(a2); const large= (a2-a1)>Math.PI?1:0; const path=`M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`; const color=['#60a5fa','#34d399','#fbbf24','#f87171'][i%4]; svg.innerHTML += `<path d='${path}' fill='${color}' opacity='0.9'><title>${k}: ${(v/total*100).toFixed(1)}%</title></path>`; }); }
document.getElementById('cost-add')?.addEventListener('click', ()=>{ const d=document.getElementById('cost-date').value||new Date().toISOString().slice(0,10); const t=document.getElementById('cost-type').value; const a=parseInt(document.getElementById('cost-amount').value,10)||0; const n=document.getElementById('cost-note').value; costItems.push({date:d,type:t,amount:a,note:n}); renderCosts(); pushLog && pushLog('finance','Thêm chi phí '+t); });

function wireFinanceTabs(){
  const tabs=$$('.tabs-fin .tab');
  const card=document.getElementById('fin-payroll-wrap').parentElement;
  const costs=document.getElementById('fin-costs-wrap');
  const txns=document.getElementById('fin-txn-wrap');
  const payWrap=document.getElementById('fin-payroll-wrap'); const payPager=document.getElementById('fin-payroll-pager');
  tabs.forEach(t=> t.onclick=()=>{
    tabs.forEach(x=>x.classList.remove('active')); t.classList.add('active');
    const which=t.dataset.fin;
    // hide all
    costs.classList.add('hidden'); txns.classList.add('hidden'); payWrap.classList.add('hidden'); payPager.classList.add('hidden');
    if(which==='costs'){ costs.classList.remove('hidden'); }
    else if(which==='txns'){ txns.classList.remove('hidden'); renderFinanceTransactions(); }
    else { payWrap.classList.remove('hidden'); payPager.classList.remove('hidden'); }
  });
}
function initFinance(){ renderFinanceSummary(); renderAreaRevenueChart(); renderPayroll(); renderCosts(); renderFinanceTransactions(); wireFinanceTabs(); }


function fillAnalytics(d){
  const wrap = $('#analytics');
  const stats = [
    {label:'Đơn đã giao', value:d.rides},
    {label:'Tỉ lệ hoàn thành', value: Math.round(92 + Math.random()*6) + '%'},
    {label:'Thu nhập tháng', value: (8 + Math.floor(Math.random()*12)) + ' triệu'},
    {label:'Đánh giá TB', value: d.rating.toFixed(1)}
  ];
  const points = Array.from({length:14},()=> 60 + Math.floor(Math.random()*60));
  const spark = `<svg viewBox='0 0 300 60' preserveAspectRatio='none' style='width:100%'><rect width='300' height='60' fill='#f7f9fd'/><path d='M ${points.map((v,i)=>`${(i*(300/13)).toFixed(1)} ${(60 - (v/120)*50 + 5).toFixed(1)}`).join(' L ')}' stroke='#2563eb' stroke-width='2' fill='none'/></svg>`;
  wrap.innerHTML = `<div class='card-title'>Hiệu suất</div>` +
    `<div class='rows'>` + stats.map(s=>`<div class='item'><div class='label'>${s.label}</div><div class='value'>${s.value}</div></div>`).join('') + `</div>` +
    `<div style='margin-top:12px'>${spark}</div>`;
}

/* ===== FINANCE <-> DASHBOARD SYNC (slow & logical) ===== */
// Lấy số từ Dashboard KPIs (đơn vị: triệu)
function fn_getDashNumbers(){
  // fallback an toàn nếu kpis chưa có
  const rev = (window.kpis && Number.isFinite(+kpis.revenue)) ? Math.round(kpis.revenue) : 320;
  const cost = (window.kpis && Number.isFinite(+kpis.cost)) ? Math.round(kpis.cost) : 180;
  return { rev, cost, profit: rev - cost };
}

// Hiển thị mượt: bước thay đổi tối đa 5 triệu/tick, có easing nhẹ
function fn_smoothStep(curr, target, maxStep = 5){
  const delta = target - curr;
  if (Math.abs(delta) <= 0.5) return target;
  const step = Math.sign(delta) * Math.min(maxStep, Math.max(1, Math.round(Math.abs(delta) * 0.25)));
  return curr + step;
}

function fn_fmtMil(v){ return `${Math.round(v).toLocaleString('vi-VN')} triệu`; }

// Cập nhật 3 KPI finance một cách mượt + hợp lý
function fn_renderFinanceFromDash(){
  const elRev  = document.getElementById('fin-rev');
  const elProf = document.getElementById('fin-profit');
  const elCost = document.getElementById('fin-cost');
  if (!elRev || !elProf || !elCost) return;

  const { rev, cost, profit } = fn_getDashNumbers();

  // Lấy giá trị hiện đang hiển thị (raw) để “trườn” tới mục tiêu
  const currRev  = Number(elRev.dataset.raw || 0)   || 0;
  const currCost = Number(elCost.dataset.raw || 0)  || 0;
  const currProf = Number(elProf.dataset.raw || 0)  || 0;

  const nextRev  = fn_smoothStep(currRev,  rev,  5);
  const nextCost = fn_smoothStep(currCost, cost, 5);
  const nextProf = fn_smoothStep(currProf, profit, 5);

  // Cập nhật text + lưu raw + hiệu ứng pop (đã có CSS)
  elRev.textContent  = fn_fmtMil(nextRev);
  elCost.textContent = fn_fmtMil(nextCost);
  elProf.textContent = fn_fmtMil(nextProf);

  elRev.dataset.raw  = String(nextRev);
  elCost.dataset.raw = String(nextCost);
  elProf.dataset.raw = String(nextProf);

  elRev.classList.add('pop');  setTimeout(()=>elRev.classList.remove('pop'), 300);
  elCost.classList.add('pop'); setTimeout(()=>elCost.classList.remove('pop'), 300);
  elProf.classList.add('pop'); setTimeout(()=>elProf.classList.remove('pop'), 300);
}

// Timer đồng bộ: chỉ chạy khi tab Finance đang mở, nhịp chậm 15–25s
let __finSyncTimer = null;
function startFinanceSync(){
  stopFinanceSync();            // clear cái cũ nếu có
  const run = () => {
    const finView = document.getElementById('view-finance');
    if (finView && !finView.classList.contains('hidden')) {
      fn_renderFinanceFromDash();
    }
    const next = 15000 + Math.floor(Math.random()*10000); // 15–25s
    __finSyncTimer = setTimeout(run, next);
  };
  run(); // chạy ngay 1 lần khi mở tab
}
function stopFinanceSync(){
  if (__finSyncTimer) { clearTimeout(__finSyncTimer); __finSyncTimer = null; }
}

// Khi tab bị ẩn/hiện (chuyển tab trình duyệt), tự dừng/chạy lại đồng bộ
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopFinanceSync();
  else {
    const finView = document.getElementById('view-finance');
    if (finView && !finView.classList.contains('hidden')) startFinanceSync();
  }
});


function fillProfile(d){
  const wrap = $('#profile');
  wrap.innerHTML = `<div class='card-title'>Chỉnh sửa hồ sơ</div>
    <div class='rows'>
      <div class='item'><div class='label'>Họ tên</div><input id='pf-name' value='${d.name}' style='width:100%;border:0;background:transparent;font-weight:700'></div>
      <div class='item'><div class='label'>SĐT</div><input id='pf-phone' value='${d.phone}' style='width:100%;border:0;background:transparent;font-weight:700'></div>
      <div class='item'><div class='label'>Địa chỉ</div><input id='pf-addr' value='${d.address}' style='width:100%;border:0;background:transparent;font-weight:700'></div>
      <div class='item'><div class='label'>Ngân hàng</div><input id='pf-bank' value='${d.bank?.name||''}' style='width:100%;border:0;background:transparent;font-weight:700'></div>
      <div class='item'><div class='label'>Số TK</div><input id='pf-acc' value='${d.bank?.number||''}' style='width:100%;border:0;background:transparent;font-weight:700'></div>
    </div>
    <div style='margin-top:10px;display:flex;gap:8px'><button id='pf-save' class='btn-reset' style='border:1px solid var(--line)'>Lưu</button></div>
    <div class='card-title' style='margin-top:14px'>Documents</div>
    <div class='docs'>
      <div class='doc-card'><div class='doc-title'>ID Card</div><img src='assets/doc-id.svg' alt='ID'/><div class='tl-meta'>Đã xác minh</div></div>
      <div class='doc-card'><div class='doc-title'>Driver License</div><img src='assets/doc-license.svg' alt='License'/><div class='tl-meta'>Còn hạn</div></div>
    </div>`;
  $('#pf-save').onclick = ()=>{
    d.name = $('#pf-name').value; d.phone = $('#pf-phone').value; d.address = $('#pf-addr').value; d.bank.name=$('#pf-bank').value; d.bank.number=$('#pf-acc').value;
    pushNotif(`Đã cập nhật hồ sơ của ${d.name}`);
    if(typeof pushLog==='function') pushLog('profile','Cập nhật hồ sơ '+d.name);
    renderDriverList($('#search').value);
    fillDriverDetails(d);
  };
}

function fillActivity(d){
  const wrap = $('#activity');
  const logs = [
    {t:'Nhận đơn #A129', time:'08:31'},
    {t:'Đến điểm nhận – Chợ An Đông', time:'08:45'},
    {t:'Bắt đầu di chuyển', time:'08:50'},
    {t:'Hoàn thành đơn #A129', time:'09:22'},
    {t:'Nghỉ giữa ca', time:'12:05'},
    {t:'Nhận đơn #B221', time:'13:40'},
    {t:'Đến điểm giao – Bệnh viện Chợ Rẫy', time:'14:05'}
  ];
  wrap.innerHTML = `<div class='card-title'>Nhật ký hoạt động</div>` +
    `<div class='timeline'>`+
    logs.map(l=>`<div class='tl-item'><div class='tl-dot'></div><div><strong>${l.t}</strong><div class='tl-meta'>${l.time}</div></div><div></div></div>`).join('')+
    `</div>`;
}

function fillVehicles(d){
  const wrap = $('#vehicles');
  wrap.innerHTML = `<div class='card-title'>Phương tiện</div>` +
    d.vehicles.map((v,idx)=>{
      const exp = new Date(Date.now()+ (120 + Math.floor(Math.random()*365))*24*3600*1000).toLocaleDateString('vi-VN');
      return `<div class='passenger-card' style='grid-template-columns:1fr auto'>
        <div><strong>${v.model}</strong> • ${v.color} • ${v.plate}<div class='muted'>Bảo hiểm đến: ${exp}</div></div>
        <button class='btn-reset' data-idx='${idx}'>Chọn</button>
      </div>`;
    }).join('');
  $$('#vehicles .btn-reset').forEach(btn=>{
    btn.onclick = ()=> { pushNotif(`${d.name} chọn xe #${btn.dataset.idx}`); if(typeof pushLog==='function') pushLog('vehicle', `${d.name} chọn xe #${btn.dataset.idx}`); };
  });
}

function setupChat(d){
  const wrap = $('#chat');
  wrap.innerHTML = `<div class='card-title'>Hỗ trợ nhanh</div>
    <div id='chat-log' style='border:1px solid var(--line);border-radius:12px;height:180px;overflow:auto;padding:8px;background:#f8fafc'>
      <div class='muted'>Bắt đầu trò chuyện với quản lý…</div>
    </div>
    <div style='display:flex;gap:8px;margin-top:8px'>
      <input id='chat-input' placeholder='Nhập tin nhắn' style='flex:1;height:36px;border-radius:10px;border:1px solid var(--line);padding:0 10px'>
      <button id='chat-send' class='btn-reset' style='border:1px solid var(--line)'>Gửi</button>
    </div>`;
  const log = $('#chat-log');
  function addMsg(text,who){
    const d = document.createElement('div');
    d.style.margin='6px 0';
    d.innerHTML = `<strong>${who}:</strong> ${text}`;
    log.appendChild(d); log.scrollTop = log.scrollHeight;
  }
  $('#chat-send').onclick = ()=>{
    const inp = $('#chat-input');
    const t = inp.value.trim(); if(!t) return; addMsg(t,'Bạn'); inp.value='';
    setTimeout(()=>addMsg('Đã nhận. Vui lòng cập nhật vị trí mỗi 5 phút.','Quản lý'), 700);
  };
}
// ================== Transactions (from Lichsugd.html) ==================
const transactions = [
  { id: "#322138483848", date: "15/10/2025", amount: 10000000, company: "Gemadept", method: "Chuyển khoản", status: "Paid" },
  { id: "#2458745233343", date: "15/10/2025", amount: 2500000, company: "Thái Bình Dương Logistics", method: "Thẻ VISA", status: "Pending" },
  { id: "#998877665544", date: "14/10/2025", amount: 4800000, company: "DHL", method: "Ví điện tử", status: "Paid" },
  { id: "#445566778899", date: "10/10/2025", amount: 10000000, company: "Gemadept", method: "Chuyển khoản", status: "Refunded" },
  { id: "#112233445566", date: "08/10/2025", amount: 7200000, company: "Transimex", method: "Thẻ VISA", status: "Paid" },
  { id: "#556677889900", date: "03/10/2025", amount: 3500000, company: "DHL", method: "Ví điện tử", status: "Paid" },
  { id: "#123450987654", date: "29/09/2025", amount: 15000000, company: "Gemadept", method: "Chuyển khoản", status: "Paid" },
  { id: "#777888999000", date: "18/09/2025", amount: 2000000, company: "Thái Bình Dương Logistics", method: "Thẻ VISA", status: "Refunded" },
  { id: "#333222111000", date: "02/09/2025", amount: 5600000, company: "Transimex", method: "Chuyển khoản", status: "Pending" },
  { id: "#111222333444", date: "25/08/2025", amount: 9900000, company: "DHL", method: "Ví điện tử", status: "Paid" },
  { id: "#222333444555", date: "10/08/2025", amount: 8700000, company: "Gemadept", method: "Thẻ VISA", status: "Paid" },
  { id: "#666555444333", date: "05/08/2025", amount: 4200000, company: "DHL", method: "Chuyển khoản", status: "Paid" },
];

function parseVNDate(s){ // dd/mm/yyyy -> Date
  const [d,m,y] = s.split('/').map(Number); return new Date(y, m-1, d);
}

const txnState = { page:1, per:8, sort:'date_desc' };
function renderFinanceTransactions(){
  const tbl = document.getElementById('fin-txn-table'); if(!tbl) return;
  const pager = document.getElementById('fin-txn-pager');
  const q = (document.getElementById('fin-txn-search')?.value||'').toLowerCase();
  const st = document.getElementById('fin-txn-status')?.value||'all';
  const df = document.getElementById('fin-txn-from')?.value; const dt = document.getElementById('fin-txn-to')?.value;
  const from = df ? new Date(df) : null; const to = dt ? new Date(dt) : null;
  let rows = transactions.filter(t=> t.id.toLowerCase().includes(q) || t.company.toLowerCase().includes(q));
  if(st!=='all') rows = rows.filter(t=> t.status===st);
  if(from) rows = rows.filter(t=> parseVNDate(t.date) >= from);
  if(to) rows = rows.filter(t=> parseVNDate(t.date) <= to);
  const sortSel = document.getElementById('fin-txn-sort');
  const sortVal = sortSel ? sortSel.value : 'date_desc';
  rows.sort((a,b)=>{
    const A = parseVNDate(a.date).getTime(); const B = parseVNDate(b.date).getTime();
    if(sortVal==='date_desc') return B-A; if(sortVal==='date_asc') return A-B;
    if(sortVal==='amount_desc') return b.amount - a.amount; if(sortVal==='amount_asc') return a.amount - b.amount; return 0;
  });
  const start=(txnState.page-1)*txnState.per, end=start+txnState.per; const page = rows.slice(start,end);
  tbl.innerHTML = `<thead><tr>
    <th>Mã đơn</th><th>Ngày</th><th>Phương thức</th><th>Số tiền</th><th>Trạng thái</th><th>Công ty</th>
  </tr></thead><tbody>`+
  page.map(t=>`<tr><td>${t.id}</td><td>${t.date}</td><td>${t.method}</td><td>${t.amount.toLocaleString('vi-VN')}đ</td><td>${t.status}</td><td>${t.company}</td></tr>`).join('')+
  `</tbody>`;
  const pages = Math.ceil(rows.length/txnState.per)||1; document.getElementById('fin-txn-pager').innerHTML = `<button ${txnState.page<=1?'disabled':''} id='fin-txn-prev'>Trước</button><span>Trang ${txnState.page}/${pages}</span><button ${txnState.page>=pages?'disabled':''} id='fin-txn-next'>Sau</button>`;
  document.getElementById('fin-txn-prev').onclick=()=>{ if(txnState.page>1){ txnState.page--; renderFinanceTransactions(); } };
  document.getElementById('fin-txn-next').onclick=()=>{ if(txnState.page<pages){ txnState.page++; renderFinanceTransactions(); } };
}

['fin-txn-search','fin-txn-status','fin-txn-from','fin-txn-to','fin-txn-sort'].forEach(id=>{
  document.getElementById(id)?.addEventListener(id==='fin-txn-sort'?'change':'input', ()=>{ txnState.sort = document.getElementById('fin-txn-sort')?.value||txnState.sort; txnState.page=1; renderFinanceTransactions(); });
});
document.getElementById('fin-txn-clear')?.addEventListener('click', ()=>{
  const s=(id)=>document.getElementById(id); s('fin-txn-search').value=''; s('fin-txn-status').value='all'; s('fin-txn-from').value=''; s('fin-txn-to').value=''; s('fin-txn-sort').value='date_desc'; txnState.sort='date_desc'; txnState.page=1; renderFinanceTransactions();
});
document.getElementById('fin-txn-export')?.addEventListener('click', ()=> exportTableToExcel('fin-txn-table','transactions.xls'));

/* ===================== CUSTOMERS MODULE ===================== */

/* ===================== CUSTOMERS MODULE (revised for new data) ===================== */

(function () {
  const ST = { page: 1, pageSize: 8, rowsFiltered: [] };

  const normalize = (v = '') =>
    (v + '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();

  const debounce = (fn, ms = 150) => {
    let t;
    return (...args) => {
      clearTimeout(t);
      t = setTimeout(() => fn(...args), ms);
    };
  };

  // --- Loại khách hàng ---
  function inferType(c) {
    if (c.type) return String(c.type).toLowerCase();
    if (c.company) return 'business';
    return 'individual';
  }

  // --- Dữ liệu mẫu (nếu chưa có) ---
  if (!Array.isArray(window.customers)) {
    window.customers = [
      { name: 'Michael Nguyen', phone: '0909 000 111', email: 'michael@example.com',avatar: 'https://raw.githubusercontent.com/Chamngo-create/-nh/main/nam_v%C4%83n_ph%C3%B2ng_2-removebg-preview.png', company: '', orders: 28, type: 'individual', feedback: 'Good trip and satisfied.' },
      { name: 'Phạm Phương Lan', phone: '0908 123 456', email: 'lan.pham@acme.vn', avatar: 'https://raw.githubusercontent.com/Chamngo-create/-nh/main/nam_v%C4%83n_ph%C3%B2ng_2-removebg-preview.png', company: 'ACME', orders: 14, type: 'business', feedback: 'Tài xế thân thiện.' },
      { name: 'Trần Văn Quang', phone: '0932 888 777', email: 'quang.tran@gmail.com', avatar: 'https://raw.githubusercontent.com/Chamngo-create/-nh/main/nam_v%C4%83n_ph%C3%B2ng_2-removebg-preview.png', company: '', orders: 9, type: 'individual', feedback: 'Giao đúng giờ.' },
      { name: 'Phương Võ', phone: '0912 333 444', email: 'phuong.vo@company.vn', avatar: 'https://raw.githubusercontent.com/Chamngo-create/-nh/main/nam_v%C4%83n_ph%C3%B2ng_2-removebg-preview.png', company: 'Company VN', orders: 21, type: 'business', feedback: 'Đóng gói cẩn thận.' },
      { name: 'Phạm Thu Giang', phone: '0907 555 666', email: 'giang.pham101@gmail.com', avatar: 'https://raw.githubusercontent.com/Chamngo-create/-nh/main/nam_v%C4%83n_ph%C3%B2ng_2-removebg-preview.png', company: '', orders: 8, type: 'individual', feedback: 'Phục vụ tốt.' },
      { name: 'Lê Văn Đoan', phone: '0868 327 915', email: 'doanle1206@company.vn', avatar: 'https://raw.githubusercontent.com/Chamngo-create/-nh/main/nam_v%C4%83n_ph%C3%B2ng_2-removebg-preview.png', company: 'Hello The World', orders: 40, type: 'business', feedback: 'Phục vụ tốt.' },
      { name: 'Nguyễn Thị Thu', phone: '0963 114 205', email: 'thunguyen110@gmail.com', avatar: 'https://raw.githubusercontent.com/Chamngo-create/-nh/main/nam_v%C4%83n_ph%C3%B2ng_2-removebg-preview.png', company: '', orders: 5, type: 'individual', feedback: 'Phục vụ tốt.' },
      { name: 'Ngô Đà Nguyệt', phone: '0847 553 666', email: 'nguyetngo111@gmail.com',avatar: 'https://raw.githubusercontent.com/Chamngo-create/-nh/main/nam_v%C4%83n_ph%C3%B2ng_2-removebg-preview.png', company: '', orders: 6, type: 'individual', feedback: 'Tài xế thân thiện.' },
      { name: 'Lê Trần Trà My', phone: '0907 327 666', email: 'myletran1511@gmail.com', avatar: 'https://raw.githubusercontent.com/Chamngo-create/-nh/main/nam_v%C4%83n_ph%C3%B2ng_2-removebg-preview.png', company: '', orders: 10, type: 'individual', feedback: 'Phục vụ tốt.' },
      { name: 'Ngọc Lan', phone: '0906 555 656', email: 'ngoclan345@gmail.com', avatar: 'https://raw.githubusercontent.com/Chamngo-create/-nh/main/nam_v%C4%83n_ph%C3%B2ng_2-removebg-preview.png', company: '', orders: 9, type: 'individual', feedback: 'Phục vụ tốt.' },
      { name: 'Lucy Huỳnh', phone: '0908 585 676', email: 'lucyhuynh111@company.vn', avatar: 'https://raw.githubusercontent.com/Chamngo-create/-nh/main/nam_v%C4%83n_ph%C3%B2ng_2-removebg-preview.png', company: 'SOLE', orders: 33, type: 'business', feedback: 'Phục vụ tốt.' },
      { name: 'Ngô Bích Châm', phone: '0867 525 696', email: 'chamngo123@gmail.com', avatar: 'https://raw.githubusercontent.com/Chamngo-create/-nh/main/nam_v%C4%83n_ph%C3%B2ng_2-removebg-preview.png', company: '', orders: 2, type: 'individual', feedback: 'lần này hơi chậm.' },
      { name: 'Kim Tuyền', phone: '0843 235 666', email: 'kimtuyen1206@gmail.com', avatar: 'https://raw.githubusercontent.com/Chamngo-create/-nh/main/nam_v%C4%83n_ph%C3%B2ng_2-removebg-preview.png', company: '', orders: 3, type: 'individual', feedback: 'Phục vụ ổn.' },
    ];
  }

  // --- Lọc dữ liệu theo từ khóa + loại ---
  function applyFilter() {
    const q = normalize($('#cus-search')?.value || '');
    const t = ($('#cus-type-filter')?.value || 'all').toLowerCase();

    ST.rowsFiltered = (window.customers || []).filter((c) => {
      const text = normalize(
        [c.name, c.phone, c.email, c.company].filter(Boolean).join(' ')
      );
      const okText = !q || text.includes(q);
      const typ = inferType(c);
      const okType = t === 'all' || typ === t;
      return okText && okType;
    });

    ST.page = 1;
  }
  
    // ===== CẢM XÚC / PHÂN LOẠI FEEDBACK =====
  function feedbackClass(s=''){
    const t = normalize(s);
    if (!t) return 'fb--neu';
    if (/(tốt|thân thiện|đúng giờ|cẩn thận|hài lòng|good|satisfied|ổn)/i.test(t)) return 'fb--pos';
    if (/(trễ|chậm|lỗi|không hài lòng|kém|bad)/i.test(t)) return 'fb--neg';
    return 'fb--neu';
  }

  // --- Vẽ bảng khách hàng ---
  function renderTable() {
    const tbl = document.getElementById('customer-table');
    const pager = document.getElementById('cus-pager');
    if (!tbl || !pager) return;

    const total = ST.rowsFiltered.length;
    const pages = Math.max(1, Math.ceil(total / ST.pageSize));
    ST.page = Math.min(Math.max(1, ST.page), pages);

    const from = (ST.page - 1) * ST.pageSize;
    const rows = ST.rowsFiltered.slice(from, from + ST.pageSize);

    tbl.innerHTML = `
      <thead>
        <tr>
          <th>#</th>
          <th>Tên khách hàng</th>
          <th>Loại</th>
          <th>Điện thoại</th>
          <th>Email</th>
          <th>Công ty</th>
          <th>Đơn hàng</th>
          <th>Phản hồi</th>
        </tr>
      </thead>
      <tbody>
        ${rows
          .map(
            (c, i) => `
            <tr>
              <td>${from + i + 1}</td>
              <td>${c.name}</td>
              <td>${inferType(c) === 'business' ? 'Doanh nghiệp' : 'Cá nhân'}</td>
              <td>${c.phone}</td>
              <td>${c.email}</td>
              <td>${c.company || '-'}</td>
              <td>${c.orders}</td>
              <td>${c.feedback || ''}</td>
            </tr>`
          )
          .join('')}
      </tbody>
    `;

    pager.innerHTML = `
      <button id="pg-first">&laquo;</button>
      <button id="pg-prev">&lsaquo;</button>
      <span>Trang ${ST.page} / ${pages}</span>
      <button id="pg-next">&rsaquo;</button>
      <button id="pg-last">&raquo;</button>
    `;

    // Gắn sự kiện phân trang
    document.getElementById('pg-first')?.addEventListener('click', () => {
      ST.page = 1;
      renderTable();
    });
    document.getElementById('pg-prev')?.addEventListener('click', () => {
      ST.page = Math.max(1, ST.page - 1);
      renderTable();
    });
    document.getElementById('pg-next')?.addEventListener('click', () => {
      ST.page = Math.min(pages, ST.page + 1);
      renderTable();
    });
    document.getElementById('pg-last')?.addEventListener('click', () => {
      ST.page = pages;
      renderTable();
    });
  }

  // --- Xuất CSV ---
  function exportCSV() {
    const rows = ST.rowsFiltered;
    if (!rows.length) return;

    const header = 'Tên,Loại,Điện thoại,Email,Công ty,Đơn hàng,Phản hồi\n';
    const csv = header + rows
      .map((c) =>
        [
          c.name,
          inferType(c),
          c.phone,
          c.email,
          c.company,
          c.orders,
          c.feedback,
        ]
          .map((v) => `"${String(v || '').replace(/"/g, '""')}"`)
          .join(',')
      )
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'customers.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  // --- Render phản hồi gần đây (ô bên phải) ---
  function renderFeedback() {
  const wrap = document.getElementById('customer-feedback');
  if (!wrap) return;

  const top = ST.rowsFiltered.filter((c) => c.feedback).slice(0, 6);

  wrap.innerHTML =
    top.map((c) => {
      const cls = feedbackClass(c.feedback);
      return `
        <div class="fb-card ${cls}">
          <strong>${c.name || ''}</strong>
          <div class="muted">${c.feedback || ''}</div>
        </div>`;
    }).join('') || '<div class="muted">Chưa có phản hồi.</div>';
}


  // --- Render danh sách thẻ khách hàng (ô lớn đầu tiên) ---
  function renderCards() {
  const wrap = document.getElementById('customer-list');
  if (!wrap) return;
  const subset = ST.rowsFiltered.slice(0, 8);

  wrap.innerHTML =
    subset.map((c) => {
      const isBiz = (c.type ? String(c.type) : (c.company ? 'business' : 'individual')).toLowerCase() === 'business';
      const cls = isBiz ? 'cust--biz' : 'cust--ind';
      const badgeText = isBiz ? 'Doanh nghiệp' : 'Cá nhân';
      return `
        <div class="driver-card ${cls}">
          <div class="avatar" style="width:48px;height:48px;border-radius:50%;overflow:hidden;background:#e6ecff">
           <img
            src="${toRawGithub(c.avatar) || c.avatar || 'assets/avatar-user.svg'}"
            alt="${c.name || ''}"
            style="width:100%;height:100%;object-fit:cover;display:block"
            onerror="this.src='assets/avatar-user.svg'">
          </div>

          <div>
            <div class="driver-name">${c.name || ''}</div>
            <div class="driver-meta">
              ${c.phone || ''} ${c.email ? '• ' + c.email : ''} ${c.company ? '• ' + c.company : ''}
            </div>
          </div>
          <div style="text-align:right">
            <span class="cust-badge">${badgeText}</span>
          </div>
        </div>`;
    }).join('') || '<div class="muted">Không có khách hàng nào.</div>';
}


  // --- Vẽ toàn bộ ---
  function renderAll() {
    applyFilter();
    renderCards();
    renderFeedback();
    renderTable();
  }

  // --- Khởi tạo ---
  document.addEventListener('DOMContentLoaded', () => {
    document
      .getElementById('cus-search')
      ?.addEventListener('input', debounce(renderAll, 150));
    document
      .getElementById('cus-type-filter')
      ?.addEventListener('change', renderAll);
    document
      .getElementById('cus-export')
      ?.addEventListener('click', exportCSV);
    renderAll();
  });
})();

/* ====== FINANCE KPI LOGIC ====== */
/* Bạn có thể đã có mảng dữ liệu cho Finance. Mình hỗ trợ linh hoạt:
   - Ưu tiên dùng window.finTxns: [{date, type:'revenue'|'cost', amount}, ...]
   - Nếu không có, thử window.orders (revenue) + window.costs (cost).
   - Nếu chưa có gì, code mock phía cuối sẽ chạy để bạn thấy hiệu ứng.
*/

function fn_isInCurrentMonth(d){
  const x = new Date(d), now = new Date();
  return x.getFullYear()===now.getFullYear() && x.getMonth()===now.getMonth();
}

function fn_getRevenueThisMonth(){
  if (Array.isArray(window.finTxns)) {
    return window.finTxns
      .filter(t => t.type==='revenue' && fn_isInCurrentMonth(t.date))
      .reduce((s,t)=>s+(+t.amount||0),0);
  }
  if (Array.isArray(window.orders)) {
    return window.orders
      .filter(o => fn_isInCurrentMonth(o.date) && (!o.status || o.status==='success'))
      .reduce((s,o)=>s+(+o.amount||0),0);
  }
  return 0;
}

function fn_getCostThisMonth(){
  if (Array.isArray(window.finTxns)) {
    return window.finTxns
      .filter(t => t.type==='cost' && fn_isInCurrentMonth(t.date))
      .reduce((s,t)=>s+(+t.amount||0),0);
  }
  if (Array.isArray(window.costs)) {
    return window.costs
      .filter(c => fn_isInCurrentMonth(c.date))
      .reduce((s,c)=>s+(+c.amount||0),0);
  }
  return 0;
}

function fn_formatMilVND(n){
  const mil = Math.round((n||0)/1e6);
  return mil.toLocaleString('vi-VN') + ' triệu';
}

function fn_animateNumber(el, toVal, fmt = v=>v){
  const from = Number(el.dataset.raw||'0') || 0;
  const to   = Number(toVal) || 0;
  const dur = 600, t0 = performance.now();
  function step(t){
    const k = Math.min(1,(t-t0)/dur);
    const v = from + (to-from)*k;
    el.textContent = fmt(v);
    if (k<1) requestAnimationFrame(step); else {
      el.dataset.raw = String(to);
      el.classList.add('pop'); setTimeout(()=>el.classList.remove('pop'), 350);
    }
  }
  requestAnimationFrame(step);
}

function renderFinanceKPIs(){
  const elRev   = document.getElementById('fin-rev');     // Doanh thu tháng
  const elProf  = document.getElementById('fin-profit');  // Lợi nhuận ròng
  const elCost  = document.getElementById('fin-cost');    // Chi phí vận hành
  if (!elRev || !elProf || !elCost) return;

  const rev  = fn_getRevenueThisMonth();
  const cost = fn_getCostThisMonth();
  const prof = rev - cost;

  fn_animateNumber(elRev,  rev,  fn_formatMilVND);
  fn_animateNumber(elCost, cost, fn_formatMilVND);
  fn_animateNumber(elProf, prof, fn_formatMilVND);
}

/* Gọi khi chuyển sang Finance */
const _switchView_orig = typeof switchView==='function' ? switchView : null;
window.switchView = function(key){
  if (_switchView_orig) _switchView_orig(key);
  if (key==='finance') renderFinanceKPIs();
};

/* Nếu đang ở Finance lúc tải xong DOM thì cũng render */
document.addEventListener('DOMContentLoaded', ()=>{
  const v = document.getElementById('view-finance');
  if (v && !v.classList.contains('hidden')) renderFinanceKPIs();
});

/* ===== (TÙY CHỌN) MOCK DATA nếu bạn chưa có dữ liệu thật ===== */
if (!Array.isArray(window.finTxns) && !Array.isArray(window.orders)) {
  const now = new Date(), y=now.getFullYear(), m=now.getMonth();
  const mk = (d, type, amt)=>({date:new Date(y,m,d).toISOString(), type, amount:amt});
  window.finTxns = [
    mk(1,'revenue',120e6), mk(3,'revenue',80e6), mk(7,'revenue',60e6),
    mk(12,'revenue',90e6), mk(18,'revenue',40e6),
    mk(2,'cost',40e6), mk(9,'cost',50e6), mk(16,'cost',30e6), mk(24,'cost',20e6)
  ];
}

function initHelp(){
  const root = document.getElementById('view-help');
  if (!root || root.dataset.inited === '1') return;
  root.dataset.inited = '1';

  root.addEventListener('click', (e)=>{
    const btn = e.target.closest('.faq-q');
    if (!btn) return;
    const item = btn.closest('.faq-item');
    root.querySelectorAll('.faq-item.open').forEach(x=>{ if(x!==item) x.classList.remove('open'); });
    item.classList.toggle('open');
  });

  const form = root.querySelector('#help-feedback-form');
  const txt  = root.querySelector('#help-feedback-text');
  const mail = root.querySelector('#help-email');
  const stat = root.querySelector('#help-feedback-status');

  form?.addEventListener('submit', (ev)=>{
    ev.preventDefault();
    const content = (txt?.value || '').trim();
    if (!content) return;
    stat.textContent = 'Thanks! Your feedback has been recorded.';
    stat.classList.add('show');
    setTimeout(()=> stat.classList.remove('show'), 3000);
    txt.value = ''; if (mail) mail.value = '';
  });
}

/* ==== HELP: safe patch (no layout change) ==== */
(function(){
  // 1) Init Help (accordion + feedback). Chạy đúng 1 lần
  function initHelp(){
    const root = document.getElementById('view-help');
    if (!root || root.dataset.inited === '1') return;
    root.dataset.inited = '1';

    // Accordion FAQ
    root.addEventListener('click', (e)=>{
      const btn = e.target.closest('.faq-q');
      if (!btn) return;
      const item = btn.closest('.faq-item');
      root.querySelectorAll('.faq-item.open').forEach(x => { if (x !== item) x.classList.remove('open'); });
      item.classList.toggle('open');
    });

    // Feedback submit (mock nội bộ)
    const form = root.querySelector('#help-feedback-form');
    const txt  = root.querySelector('#help-feedback-text');
    const mail = root.querySelector('#help-email');
    const stat = root.querySelector('#help-feedback-status');
    form?.addEventListener('submit', (ev)=>{
      ev.preventDefault();
      const content = (txt?.value || '').trim();
      if (!content) return;
      stat.textContent = 'Thanks! Your feedback has been recorded.';
      stat.classList.add('show');
      setTimeout(()=> stat.classList.remove('show'), 3000);
      txt.value = ''; if (mail) mail.value = '';
    });
  }

  // 2) Bọc switchView hiện có và bổ sung nhánh 'help'
  const __origSwitchView = window.switchView;
  window.switchView = function(key){
    if (typeof __origSwitchView === 'function') __origSwitchView(key);
    if (key === 'help') initHelp();     // <-- DÒNG BẠN THIẾU NÈ
  };

  // 3) Đảm bảo nút sidebar [data-view="help"] gọi switchView('help')
  document.addEventListener('DOMContentLoaded', () => {
    const btn = document.querySelector('.side-btn[data-view="help"]');
    if (btn && !btn.dataset.bound) {
      btn.dataset.bound = '1';
      btn.addEventListener('click', () => window.switchView && window.switchView('help'));
    }
  });
})();

/* ==== STAFF MANAGEMENT SYSTEM ==== */
// Database cho nhân sự
const staffDatabase = {
  drivers: [
    { id: 1, name: "Bùi Nhật Minh", phone: "0903 001 276", email: "minh.bn@3i.vn", status: "online", area: "Quận 5", rating: 4.6, experience: 3, joinDate: "2022-03-01", avatar: "https://raw.githubusercontent.com/Chamngo-create/-nh/main/cn1-removebg-preview.png" },
    { id: 2, name: "Cao Tuấn Khang", phone: "0868 327 915", email: "khang.ct@3i.vn", status: "busy", area: "Quận 10", rating: 4.8, experience: 2, joinDate: "2023-01-10", avatar: "https://raw.githubusercontent.com/Chamngo-create/-nh/main/cn2-removebg-preview.png" },
    { id: 3, name: "Trần Đăng Khoa", phone: "0903 002 176", email: "khoa.td@3i.vn", status: "offline", area: "Quận 1", rating: 4.5, experience: 4, joinDate: "2021-09-20", avatar: "https://raw.githubusercontent.com/Chamngo-create/-nh/main/cn3-removebg-preview.png" }
  ],
  employees: [
    { id: 1, name: "Nguyễn Thị Lan", phone: "0901 234 567", email: "lan.nt@3i.vn", position: "Quản lý", department: "Điều phối", status: "active", joinDate: "2021-01-15", avatar: "https://raw.githubusercontent.com/Chamngo-create/-nh/main/nam_văn_phòng_1-removebg-preview.png" },
    { id: 2, name: "Lê Văn Hùng", phone: "0902 345 678", email: "hung.lv@3i.vn", position: "Nhân viên", department: "Hỗ trợ", status: "active", joinDate: "2022-06-01", avatar: "https://raw.githubusercontent.com/Chamngo-create/-nh/main/nam_văn_phòng_1-removebg-preview.png" }
  ]
};

// State management
let currentTab = 'drivers';
let selectedStaff = null;
let filteredStaff = [];

// Initialize Staff Page
function initNewStaffPage() {
  updateStatistics();
  renderStaffList();
  setupEventListeners();
  updateTabCounts();
}

// Update Statistics
function updateStatistics() {
  const drivers = staffDatabase.drivers;
  const employees = staffDatabase.employees;
  const activeDrivers = drivers.filter(d => d.status === 'online' || d.status === 'busy').length;
  const totalDrivers = drivers.length;
  const totalEmployees = employees.length;
  const avgRating = drivers.reduce((sum, d) => sum + d.rating, 0) / drivers.length;

  document.getElementById('total-drivers').textContent = totalDrivers;
  document.getElementById('total-employees').textContent = totalEmployees;
  document.getElementById('active-staff').textContent = activeDrivers;
  document.getElementById('avg-rating').textContent = avgRating.toFixed(1);
}

// Update Tab Counts
function updateTabCounts() {
  document.getElementById('drivers-count').textContent = staffDatabase.drivers.length;
  document.getElementById('employees-count').textContent = staffDatabase.employees.length;
}

// Render Staff List
function renderStaffList() {
  const staffList = document.getElementById('staff-list');
  const currentStaff = currentTab === 'drivers' ? staffDatabase.drivers : staffDatabase.employees;
  
  if (!staffList) return;

  staffList.innerHTML = currentStaff.map(staff => {
    const statusClass = staff.status === 'online' ? 'online' : staff.status === 'busy' ? 'busy' : 'offline';
    const statusText = staff.status === 'online' ? 'Đang hoạt động' : staff.status === 'busy' ? 'Đang giao hàng' : 'Nghỉ';
    
    return `
      <div class="staff-item" data-id="${staff.id}" onclick="selectStaff(${staff.id})">
        <div class="staff-avatar">
          <img src="${staff.avatar}" alt="${staff.name}">
          <div class="status-indicator ${statusClass}"></div>
        </div>
        <div class="staff-info">
          <div class="staff-name">${staff.name}</div>
          <div class="staff-details">
            <span class="staff-phone">${staff.phone}</span>
            <span class="staff-status ${statusClass}">${statusText}</span>
          </div>
          ${currentTab === 'drivers' ? `
            <div class="staff-rating">
              <span class="rating-stars">${'★'.repeat(Math.floor(staff.rating))}${'☆'.repeat(5-Math.floor(staff.rating))}</span>
              <span class="rating-value">${staff.rating}</span>
            </div>
          ` : `
            <div class="staff-position">${staff.position} - ${staff.department}</div>
          `}
        </div>
        <div class="staff-actions">
          <button class="action-btn small" onclick="editStaff(${staff.id})" title="Chỉnh sửa">
            <i data-lucide="edit"></i>
          </button>
          <button class="action-btn small danger" onclick="deleteStaff(${staff.id})" title="Xóa">
            <i data-lucide="trash-2"></i>
          </button>
        </div>
      </div>
    `;
  }).join('');

  // Re-initialize Lucide icons
  if (window.lucide && window.lucide.createIcons) {
    window.lucide.createIcons();
  }
}

// Select Staff
function selectStaff(staffId) {
  selectedStaff = staffDatabase[currentTab].find(s => s.id === staffId);
  if (selectedStaff) {
    highlightSelectedStaff(staffId);
    renderStaffDetails(selectedStaff);
  }
}

// Highlight Selected Staff
function highlightSelectedStaff(staffId) {
  document.querySelectorAll('.staff-item').forEach(item => {
    item.classList.remove('selected');
  });
  const selectedItem = document.querySelector(`.staff-item[data-id="${staffId}"]`);
  if (selectedItem) {
    selectedItem.classList.add('selected');
  }
}

// Render Staff Details
function renderStaffDetails(staff) {
  const detailsContainer = document.getElementById('staff-details');
  
  if (currentTab === 'drivers') {
    detailsContainer.innerHTML = `
      <div class="staff-detail-header">
        <div class="detail-avatar">
          <img src="${staff.avatar}" alt="${staff.name}">
          <div class="status-indicator ${staff.status}"></div>
        </div>
        <div class="detail-info">
          <h3 class="detail-name">${staff.name}</h3>
          <p class="detail-role">Tài xế</p>
          <div class="detail-rating">
            <span class="rating-stars">${'★'.repeat(Math.floor(staff.rating))}${'☆'.repeat(5-Math.floor(staff.rating))}</span>
            <span class="rating-value">${staff.rating}/5</span>
          </div>
        </div>
      </div>
      
      <div class="detail-sections">
        <div class="detail-section">
          <h4>Thông tin liên hệ</h4>
          <div class="detail-item">
            <span class="detail-label">Số điện thoại:</span>
            <span class="detail-value">${staff.phone}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Email:</span>
            <span class="detail-value">${staff.email}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Khu vực:</span>
            <span class="detail-value">${staff.area}</span>
          </div>
        </div>
        
        <div class="detail-section">
          <h4>Thông tin nghề nghiệp</h4>
          <div class="detail-item">
            <span class="detail-label">Kinh nghiệm:</span>
            <span class="detail-value">${staff.experience} năm</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Ngày tham gia:</span>
            <span class="detail-value">${new Date(staff.joinDate).toLocaleDateString('vi-VN')}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Trạng thái:</span>
            <span class="detail-value status-${staff.status}">${staff.status === 'online' ? 'Đang hoạt động' : staff.status === 'busy' ? 'Đang giao hàng' : 'Nghỉ'}</span>
          </div>
        </div>
      </div>
      
      <div class="detail-actions">
        <button class="action-btn primary" onclick="editStaff(${staff.id})">
          <i data-lucide="edit"></i>
          Chỉnh sửa
        </button>
        <button class="action-btn secondary" onclick="viewStaffHistory(${staff.id})">
          <i data-lucide="history"></i>
          Lịch sử
        </button>
        <button class="action-btn danger" onclick="deleteStaff(${staff.id})">
          <i data-lucide="trash-2"></i>
          Xóa
        </button>
      </div>
    `;
  } else {
    detailsContainer.innerHTML = `
      <div class="staff-detail-header">
        <div class="detail-avatar">
          <img src="${staff.avatar}" alt="${staff.name}">
          <div class="status-indicator ${staff.status}"></div>
        </div>
        <div class="detail-info">
          <h3 class="detail-name">${staff.name}</h3>
          <p class="detail-role">${staff.position}</p>
          <div class="detail-department">${staff.department}</div>
        </div>
      </div>
      
      <div class="detail-sections">
        <div class="detail-section">
          <h4>Thông tin liên hệ</h4>
          <div class="detail-item">
            <span class="detail-label">Số điện thoại:</span>
            <span class="detail-value">${staff.phone}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Email:</span>
            <span class="detail-value">${staff.email}</span>
          </div>
        </div>
        
        <div class="detail-section">
          <h4>Thông tin công việc</h4>
          <div class="detail-item">
            <span class="detail-label">Chức vụ:</span>
            <span class="detail-value">${staff.position}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Phòng ban:</span>
            <span class="detail-value">${staff.department}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Ngày tham gia:</span>
            <span class="detail-value">${new Date(staff.joinDate).toLocaleDateString('vi-VN')}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Trạng thái:</span>
            <span class="detail-value status-${staff.status}">${staff.status === 'active' ? 'Đang làm việc' : 'Nghỉ việc'}</span>
          </div>
        </div>
      </div>
      
      <div class="detail-actions">
        <button class="action-btn primary" onclick="editStaff(${staff.id})">
          <i data-lucide="edit"></i>
          Chỉnh sửa
        </button>
        <button class="action-btn secondary" onclick="viewStaffHistory(${staff.id})">
          <i data-lucide="history"></i>
          Lịch sử
        </button>
        <button class="action-btn danger" onclick="deleteStaff(${staff.id})">
          <i data-lucide="trash-2"></i>
          Xóa
        </button>
      </div>
    `;
  }

  // Re-initialize Lucide icons
  if (window.lucide && window.lucide.createIcons) {
    window.lucide.createIcons();
  }
}

// Setup Event Listeners
function setupEventListeners() {
  // Tab switching
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      if (tab !== currentTab) {
        currentTab = tab;
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderStaffList();
        document.getElementById('staff-details').innerHTML = `
          <div class="no-selection">
            <div class="no-selection-icon">👆</div>
            <div class="no-selection-text">Chọn một ${tab === 'drivers' ? 'tài xế' : 'nhân viên'} để xem thông tin chi tiết</div>
          </div>
        `;
      }
    });
  });

  // Search functionality
  document.getElementById('staff-search').addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const currentStaff = currentTab === 'drivers' ? staffDatabase.drivers : staffDatabase.employees;
    filteredStaff = currentStaff.filter(staff => 
      staff.name.toLowerCase().includes(searchTerm) ||
      staff.phone.includes(searchTerm) ||
      staff.email.toLowerCase().includes(searchTerm)
    );
    renderFilteredStaff();
  });

  // Filter functionality
  document.getElementById('status-filter').addEventListener('change', applyFilters);
  document.getElementById('area-filter').addEventListener('change', applyFilters);
}

// Apply Filters
function applyFilters() {
  const statusFilter = document.getElementById('status-filter').value;
  const areaFilter = document.getElementById('area-filter').value;
  const searchTerm = document.getElementById('staff-search').value.toLowerCase();
  
  const currentStaff = currentTab === 'drivers' ? staffDatabase.drivers : staffDatabase.employees;
  
  filteredStaff = currentStaff.filter(staff => {
    const matchesStatus = statusFilter === 'all' || staff.status === statusFilter;
    const matchesArea = areaFilter === 'all' || staff.area?.toLowerCase().includes(areaFilter);
    const matchesSearch = searchTerm === '' || 
      staff.name.toLowerCase().includes(searchTerm) ||
      staff.phone.includes(searchTerm) ||
      staff.email.toLowerCase().includes(searchTerm);
    
    return matchesStatus && matchesArea && matchesSearch;
  });
  
  renderFilteredStaff();
}

// Render Filtered Staff
function renderFilteredStaff() {
  const staffList = document.getElementById('staff-list');
  
  staffList.innerHTML = filteredStaff.map(staff => {
    const statusClass = staff.status === 'online' ? 'online' : staff.status === 'busy' ? 'busy' : 'offline';
    const statusText = staff.status === 'online' ? 'Đang hoạt động' : staff.status === 'busy' ? 'Đang giao hàng' : 'Nghỉ';
    
    return `
      <div class="staff-item" data-id="${staff.id}" onclick="selectStaff(${staff.id})">
        <div class="staff-avatar">
          <img src="${staff.avatar}" alt="${staff.name}">
          <div class="status-indicator ${statusClass}"></div>
        </div>
        <div class="staff-info">
          <div class="staff-name">${staff.name}</div>
          <div class="staff-details">
            <span class="staff-phone">${staff.phone}</span>
            <span class="staff-status ${statusClass}">${statusText}</span>
          </div>
          ${currentTab === 'drivers' ? `
            <div class="staff-rating">
              <span class="rating-stars">${'★'.repeat(Math.floor(staff.rating))}${'☆'.repeat(5-Math.floor(staff.rating))}</span>
              <span class="rating-value">${staff.rating}</span>
            </div>
          ` : `
            <div class="staff-position">${staff.position} - ${staff.department}</div>
          `}
        </div>
        <div class="staff-actions">
          <button class="action-btn small" onclick="editStaff(${staff.id})" title="Chỉnh sửa">
            <i data-lucide="edit"></i>
          </button>
          <button class="action-btn small danger" onclick="deleteStaff(${staff.id})" title="Xóa">
            <i data-lucide="trash-2"></i>
          </button>
        </div>
      </div>
    `;
  }).join('');

  // Re-initialize Lucide icons
  if (window.lucide && window.lucide.createIcons) {
    window.lucide.createIcons();
  }
}

// Staff Actions
function editStaff(staffId) {
  alert(`Chỉnh sửa thông tin ${currentTab === 'drivers' ? 'tài xế' : 'nhân viên'} ID: ${staffId}`);
  // TODO: Implement edit modal
}

function deleteStaff(staffId) {
  if (confirm(`Bạn có chắc chắn muốn xóa ${currentTab === 'drivers' ? 'tài xế' : 'nhân viên'} này?`)) {
    const index = staffDatabase[currentTab].findIndex(s => s.id === staffId);
    if (index > -1) {
      staffDatabase[currentTab].splice(index, 1);
      renderStaffList();
      updateStatistics();
      updateTabCounts();
      document.getElementById('staff-details').innerHTML = `
        <div class="no-selection">
          <div class="no-selection-icon">👆</div>
          <div class="no-selection-text">Chọn một ${currentTab === 'drivers' ? 'tài xế' : 'nhân viên'} để xem thông tin chi tiết</div>
        </div>
      `;
    }
  }
}

function viewStaffHistory(staffId) {
  alert(`Xem lịch sử ${currentTab === 'drivers' ? 'tài xế' : 'nhân viên'} ID: ${staffId}`);
  // TODO: Implement history modal
}

// Initialize staff page when switching to staff view
const originalSwitchView = window.switchView;
window.switchView = function(view) {
  if (originalSwitchView) originalSwitchView(view);
  if (view === 'staff') {
    setTimeout(() => {
      initNewStaffPage();
    }, 100);
  }
};
