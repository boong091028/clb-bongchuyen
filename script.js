// Xử lý menu điện thoại và kiểm tra biểu mẫu đăng ký
document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu");
  const nav = document.querySelector("nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const opened = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(opened));
      menuButton.setAttribute("aria-label", opened ? "Đóng menu" : "Mở menu");
    });
  }
  const form = document.querySelector("#joinForm");
  const status = document.querySelector("#formStatus");
  if (form && status) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      status.textContent = "Thông tin đã hợp lệ. Đây là bản demo nên dữ liệu chưa được gửi tới máy chủ.";
      form.reset();
    });
  }
});