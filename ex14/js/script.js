const danhSachKyQuan = [
    {
        ten: "Vịnh Hạ Long",
        moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
        hinhAnh: "images/1-vinh-ha-long.jpg",
        alt: "Vịnh Hạ Long"
    },
    {
        ten: "Hang Sơn Đoòng",
        moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
        hinhAnh: "images/2-son-doong.jpg",
        alt: "Hang Sơn Đoòng"
    },
    {
        ten: "Thác Bản Giốc",
        moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
        hinhAnh: "images/3-thac-ban-gioc.jpg",
        alt: "Thác Bản Giốc"
    },
    {
        ten: "Fansipan",
        moTa: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
        hinhAnh: "images/4-fansipan.jpg",
        alt: "Fansipan"
    },
    {
        ten: "Đồng bằng sông Cửu Long",
        moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
        hinhAnh: "images/5-mekong.jpg",
        alt: "Đồng bằng sông Cửu Long"
    },
    {
        ten: "Động Phong Nha",
        moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
        hinhAnh: "images/6-phongnha.jpg",
        alt: "Động Phong Nha"
    }
];

const luoiKyQuan = document.getElementById("luoi-ky-quan");

danhSachKyQuan.forEach(function(kyQuan, index) {
    const the = document.createElement("article");
    the.className = "the";

    the.innerHTML = `
        <img src="${kyQuan.hinhAnh}" alt="${kyQuan.alt}">
        <div class="noi-dung-the">
            <h2>${index + 1}. ${kyQuan.ten}</h2>
            <p>${kyQuan.moTa}</p>
        </div>
    `;

    luoiKyQuan.appendChild(the);
});
