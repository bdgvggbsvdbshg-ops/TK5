// 1. Lấy phần tử tiêu đề và nội dung từ DOM
const header = document.querySelector('.accordion-header');
const content = document.querySelector('.accordion-content');

// 2. Thêm sự kiện 'click' vào tiêu đề
header.addEventListener('click', function() {
    // Đổi màu nền cho tiêu đề khi mở (Tùy chọn)
    this.classList.toggle('active');

    // Bật/tắt class 'show' cho phần nội dung để tạo hiệu ứng trượt
    content.classList.toggle('show');
});