document.addEventListener('DOMContentLoaded', () => {
    // STATE DATA
    const data = {
        name: '',
        role: 'Web Dev',
        theme: '#0066FF',
        email: '',
        jurusan: '',
        status: '',
        date: '',
        about: '',
        hobbies: '',
        avatar: null
    };

    // DOM ELEMENTS - PREVIEW
    const previewName = document.getElementById('previewName');
    const previewRole = document.getElementById('previewRole');
    const previewEmail = document.getElementById('previewEmail');
    const previewJurusan = document.getElementById('previewJurusan');
    const previewStatus = document.getElementById('previewStatus');
    const previewDate = document.getElementById('previewDate');
    const previewHobi = document.getElementById('previewHobi');
    const avatarPreview = document.getElementById('avatarPreview');
    const cardFrontSide = document.getElementById('cardFrontSide');
    const card = document.getElementById('card');
    const qrImage = document.getElementById('qrImage');

    // DOM ELEMENTS - INPUTS
    const inputName = document.getElementById('inputName');
    const inputEmail = document.getElementById('inputEmail');
    const inputJurusan = document.getElementById('inputJurusan');
    const inputStatus = document.getElementById('inputStatus');
    const inputDate = document.getElementById('inputDate');
    const inputAbout = document.getElementById('inputAbout');
    const inputHobi = document.getElementById('inputHobi');
    const inputAvatar = document.getElementById('inputAvatar');

    // TAB MANAGEMENT
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');
            
            // Toggle Buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Toggle Content
            tabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === tabId) content.classList.add('active');
            });
        });
    });

    // UPDATE LOGIC
    function updatePreview() {
        previewName.textContent = data.name || 'Nama Kamu';
        previewRole.textContent = data.role === 'Web Dev' ? 'Web Developer' : 'UI Designer';
        previewEmail.textContent = data.email || 'email@email.com';
        previewJurusan.textContent = data.jurusan || 'Jurusan Anda';
        
        // MENAMPILKAN DATA DARI SELECT
        previewStatus.textContent = data.status || 'Belum Pilih';
        
        // MENAMPILKAN DATA DARI DATE
        previewDate.textContent = data.date || 'YYYY-MM-DD';
        
        previewHobi.textContent = data.hobbies || 'Tambahkan hobi di tab Hobi...';

        // Update Avatar Initial if no image
        if (!data.avatar) {
            avatarPreview.innerHTML = data.name ? data.name.substring(0, 2).toUpperCase() : 'NK';
        }

        // Update Theme
        cardFrontSide.style.background = `linear-gradient(135deg, ${data.theme}22 0%, #000000dd 100%)`;
        document.querySelector('.glow').style.background = data.theme;

        // Update QR
        const qrData = encodeURIComponent(`Name:${data.name}|Status:${data.status}|Date:${data.date}`);
        qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=60x60&data=${qrData}`;
    }

    // INPUT LISTENERS
    inputName.addEventListener('input', (e) => { data.name = e.target.value; updatePreview(); });
    inputEmail.addEventListener('input', (e) => { data.email = e.target.value; updatePreview(); });
    inputJurusan.addEventListener('input', (e) => { data.jurusan = e.target.value; updatePreview(); });
    
    // SELECT LISTENERS
    inputStatus.addEventListener('change', (e) => { 
        data.status = e.target.value; 
        updatePreview(); 
    });

    // DATE LISTENERS
    inputDate.addEventListener('change', (e) => { 
        data.date = e.target.value; 
        updatePreview(); 
    });

    inputAbout.addEventListener('input', (e) => { data.about = e.target.value; updatePreview(); });
    inputHobi.addEventListener('input', (e) => { data.hobbies = e.target.value; updatePreview(); });

    // ROLE SELECTION
    document.querySelectorAll('.role-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.role-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            data.role = btn.getAttribute('data-role');
            updatePreview();
        });
    });

    // THEME SELECTION
    document.querySelectorAll('.color-dot').forEach(dot => {
        dot.addEventListener('click', () => {
            document.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
            dot.classList.add('active');
            data.theme = dot.getAttribute('data-color');
            updatePreview();
        });
    });

    // FILE UPLOAD
    inputAvatar.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                data.avatar = event.target.result;
                avatarPreview.innerHTML = `<img src="${data.avatar}" alt="Avatar">`;
            };
            reader.readAsDataURL(file);
        }
    });

    // CARD FLIP
    document.getElementById('cardContainer').addEventListener('click', () => {
        card.classList.toggle('is-flipped');
    });
});
