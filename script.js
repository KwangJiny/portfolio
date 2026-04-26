const menu = document.querySelector('#mobile-menu');
const menuLinks = document.querySelector('.nav-menu');

// 햄버거 버튼 클릭 시 메뉴 토글
menu.addEventListener('click', function() {
    menu.classList.toggle('is-active');
    menuLinks.classList.toggle('active');
});
