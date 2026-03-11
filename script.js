function showPage(id) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const activePage = document.getElementById(id);
    activePage.classList.add('active');

    const animatedElements = activePage.querySelectorAll('[class*="reveal-"]');
    animatedElements.forEach(el => {
        el.style.animation = 'none';
        el.offsetHeight; 
        el.style.animation = '';
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
}

const text = "Explorăm trecutul prin cercetare științifică modernă.";
let i = 0;
function typeWriter() {
    const typing = document.querySelector(".typing");
    if (typing && i < text.length) {
        typing.innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
    }
}

document.querySelectorAll('.accordion-item').forEach(item => {
    item.addEventListener('click', () => {
        item.parentElement.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active'));
        item.classList.add('active');
    });
});

window.onload = () => { setTimeout(typeWriter, 1000); };
