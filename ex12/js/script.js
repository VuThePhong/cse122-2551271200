const form = document.getElementById("formlich");

const oNgay = document.getElementById("ngay");
const oThang = document.getElementById("thang");
const oNam = document.getElementById("nam");
const oThu = document.getElementById("thu");
const loiChao = document.getElementById("loi-chao");

const nhapNgay = document.getElementById("ngay-nhap");
const nhapThang = document.getElementById("thang-nhap");
const nhapNam = document.getElementById("nam-nhap");

function hienThiLoiChao() {
    const gioHienTai = new Date().getHours();

    if (gioHienTai < 12) {
        loiChao.textContent = "Chào buổi sáng!";
    } else if (gioHienTai < 18) {
        loiChao.textContent = "Chào buổi chiều!";
    } else {
        loiChao.textContent = "Chào buổi tối!";
    }
}

function capNhatLich(ngay, thang, nam) {
    const ngayCanXem = new Date(nam, thang - 1, ngay);

    if (
        ngayCanXem.getFullYear() !== nam ||
        ngayCanXem.getMonth() !== thang - 1 ||
        ngayCanXem.getDate() !== ngay
    ) {
        alert("Ngày, tháng hoặc năm không hợp lệ!");
        return;
    }

    let thuTrongTuan = new Intl.DateTimeFormat("vi-VN", {
        weekday: "long"
    }).format(ngayCanXem);

    thuTrongTuan = thuTrongTuan.charAt(0).toUpperCase() + thuTrongTuan.slice(1);

    oNam.textContent = nam;
    oThang.textContent = "Tháng " + thang;
    oNgay.textContent = ngay;
    oThu.textContent = thuTrongTuan;
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const ngay = Number(nhapNgay.value);
    const thang = Number(nhapThang.value);
    const nam = Number(nhapNam.value);

    capNhatLich(ngay, thang, nam);
});

const homNay = new Date();

nhapNgay.value = homNay.getDate();
nhapThang.value = homNay.getMonth() + 1;
nhapNam.value = homNay.getFullYear();

capNhatLich(
    homNay.getDate(),
    homNay.getMonth() + 1,
    homNay.getFullYear()
);

hienThiLoiChao();
