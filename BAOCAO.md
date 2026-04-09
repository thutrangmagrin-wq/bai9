# Báo Cáo: Context API vs AsyncStorage trong React Native

## 1. Context API và AsyncStorage khác nhau như thế nào?

### Context API
- **Lưu trữ**: Dữ liệu lưu trong bộ nhớ RAM của ứng dụng (in-memory)
- **Thời gian sống**: Chỉ tồn tại khi ứng dụng đang chạy
- **Tốc độ**: Rất nhanh, truy cập tức thì
- **Dung lượng**: Không giới hạn (phụ thuộc RAM)
- **Mục đích**: Quản lý state toàn cục trong phiên làm việc hiện tại
- **Ví dụ**: Lưu thông tin user đang đăng nhập, theme app, ngôn ngữ

### AsyncStorage
- **Lưu trữ**: Dữ liệu lưu trên ổ cứng thiết bị (persistent storage)
- **Thời gian sống**: Tồn tại ngay cả khi tắt ứng dụng
- **Tốc độ**: Chậm hơn (I/O operation)
- **Dung lượng**: Giới hạn ~10MB trên Android, ~5MB trên iOS
- **Mục đích**: Lưu dữ liệu offline, cài đặt người dùng
- **Ví dụ**: Lưu token đăng nhập, thông tin hồ sơ, cache dữ liệu

### Bảng so sánh

| Tiêu chí | Context API | AsyncStorage |
|---------|-----------|--------------|
| Lưu trữ | RAM | Ổ cứng |
| Tốc độ | Rất nhanh | Chậm |
| Persistent | Không | Có |
| Dung lượng | Không giới hạn | ~10MB |
| Async | Không | Có |
| Mục đích | State quản lý | Lưu trữ offline |

---

## 2. Khi nào nên dùng Context API?

**Sử dụng Context API khi:**

1. **Quản lý state toàn cục trong phiên làm việc**
   - Thông tin user đang đăng nhập
   - Theme (sáng/tối)
   - Ngôn ngữ ứng dụng
   - Cài đặt tạm thời

2. **Cần truy cập nhanh**
   - Dữ liệu thay đổi thường xuyên
   - Cần cập nhật UI ngay lập tức
   - Không cần lưu trữ lâu dài

3. **Dữ liệu nhạy cảm**
   - Thông tin phiên làm việc
   - Token tạm thời
   - Dữ liệu không cần lưu sau khi tắt app

**Ví dụ trong ứng dụng:**
```javascript
// Lưu user hiện tại đang đăng nhập
const { user, isLoggedIn } = useAuth();

// Lưu theme hiện tại
const { theme, toggleTheme } = useTheme();
```

---

## 3. Khi nào cần AsyncStorage?

**Sử dụng AsyncStorage khi:**

1. **Cần lưu trữ offline**
   - Token đăng nhập (để tự động đăng nhập lần sau)
   - Thông tin hồ sơ người dùng
   - Dữ liệu cache
   - Cài đặt người dùng

2. **Dữ liệu cần tồn tại sau khi tắt app**
   - Lịch sử tìm kiếm
   - Danh sách yêu thích
   - Giỏ hàng
   - Bản nháp

3. **Dữ liệu không thay đổi thường xuyên**
   - Thông tin cá nhân
   - Cài đặt ứng dụng
   - Dữ liệu tham chiếu

**Ví dụ trong ứng dụng:**
```javascript
// Lưu token đăng nhập
await AsyncStorage.setItem('authToken', token);

// Lưu thông tin user
await AsyncStorage.setItem('userData', JSON.stringify(user));

// Lưu cài đặt
await AsyncStorage.setItem('theme', 'dark');
```

---

## 4. Có thể kết hợp 2 cách không? Nếu có, giải thích cách làm.

### Có thể kết hợp - Đây là cách tốt nhất!

**Chiến lược Hybrid (Kết hợp):**

1. **Sử dụng AsyncStorage để lưu trữ**
   - Lưu token, user data, cài đặt
   - Dữ liệu persistent

2. **Sử dụng Context API để quản lý state**
   - Lưu dữ liệu đã load từ AsyncStorage
   - Cung cấp truy cập nhanh
   - Cập nhật UI tức thì

### Cách thực hiện:

```javascript
// 1. Khởi động app - Load từ AsyncStorage
useEffect(() => {
  const loadData = async () => {
    const token = await AsyncStorage.getItem('authToken');
    const userData = await AsyncStorage.getItem('userData');
    
    // Lưu vào Context
    setAuthToken(token);
    setUser(userData);
  };
  loadData();
}, []);

// 2. Khi user đăng nhập
const handleSignIn = async (email, password) => {
  // Lưu vào AsyncStorage (persistent)
  await AsyncStorage.setItem('authToken', token);
  await AsyncStorage.setItem('userData', JSON.stringify(user));
  
  // Cập nhật Context (nhanh)
  setAuthToken(token);
  setUser(user);
};

// 3. Khi user đăng xuất
const handleSignOut = async () => {
  // Xóa từ AsyncStorage
  await AsyncStorage.removeItem('authToken');
  await AsyncStorage.removeItem('userData');
  
  // Xóa từ Context
  setAuthToken(null);
  setUser(null);
};
```

### Lợi ích của cách kết hợp:

| Lợi ích | Giải thích |
|--------|-----------|
| **Tốc độ** | Context API cung cấp truy cập nhanh |
| **Persistent** | AsyncStorage lưu dữ liệu offline |
| **Auto-login** | Tự động đăng nhập khi mở lại app |
| **Offline-first** | App hoạt động ngay cả khi offline |
| **Hiệu suất** | Không cần load từ storage mỗi lần |

---

## Kết luận

**Ứng dụng Food Delivery sử dụng cách kết hợp:**

- **AsyncStorage**: Lưu token, user data, cài đặt
- **Context API**: Quản lý state hiện tại, cung cấp truy cập nhanh

Khi app khởi động:
1. Load dữ liệu từ AsyncStorage
2. Lưu vào Context
3. Hiển thị UI dựa trên Context
4. Khi user thay đổi dữ liệu → cập nhật cả Context và AsyncStorage

Đây là cách tốt nhất để xây dựng ứng dụng React Native hiệu suất cao với khả năng offline.
