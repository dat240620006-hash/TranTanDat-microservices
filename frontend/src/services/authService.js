// Lab 05 (Câu D.3): Mock Authentication tập trung phục vụ phát triển và kiểm thử nghiệp vụ
// Sẽ được thay thế bằng Auth Service + Spring Security + JWT ở các Lab tiếp theo.

export const MOCK_USERS = {
  admin: {
    id: 1,
    username: "admin",
    fullName: "Quản trị viên",
    email: "admin@shoponline.vn",
    phone: "0909000111",
    address: "Văn phòng ShopOnline, TP.HCM",
    role: "Admin",
  },
  customer: {
    id: 2,
    username: "tandat",
    fullName: "Trần Tấn Đạt",
    email: "tandat@example.com",
    phone: "0987654321",
    address: "123 Nguyễn Văn Cừ, Quận 5, TP.HCM",
    role: "Customer",
  },
};

const STORAGE_KEY = "shoponline_mock_user";

export const getCurrentUser = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && MOCK_USERS[saved]) {
      return MOCK_USERS[saved];
    }
  } catch {
    // ignore storage errors
  }
  return MOCK_USERS.customer;
};

export const switchMockUser = (userKey) => {
  if (MOCK_USERS[userKey]) {
    try {
      localStorage.setItem(STORAGE_KEY, userKey);
    } catch {
      // ignore storage errors
    }
    return MOCK_USERS[userKey];
  }
  return getCurrentUser();
};
