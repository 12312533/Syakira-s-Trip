// Fungsi membuat elemen cinta & hewan melayang
function createFloating() {
    const container = document.getElementById('floating-container');
    const el = document.createElement('div');
    el.className = 'floating';
    
    // Daftar ikon lucu
    const icons = ['❤️', '💖', '🐼', '🐱', '🐾', '🌸', '✨'];
    el.innerText = icons[Math.floor(Math.random() * icons.length)];
    
    // Posisi acak
    el.style.left = Math.random() * 100 + 'vw';
    el.style.top = '100vh';
    el.style.fontSize = Math.random() * 20 + 20 + 'px';
    
    container.appendChild(el);
    
    // Hapus setelah animasi selesai
    setTimeout(() => {
        el.remove();
    }, 4000);
}

// Jalankan animasi setiap 600ms
setInterval(createFloating, 600);

// Checklist Interaktif
const checkboxes = document.querySelectorAll('input[type="checkbox"]');
checkboxes.forEach(box => {
    box.addEventListener('change', function() {
        if(this.checked) {
            this.parentElement.style.textDecoration = "line-through";
            this.parentElement.style.opacity = "0.5";
        } else {
            this.parentElement.style.textDecoration = "none";
            this.parentElement.style.opacity = "1";
        }
    });
});