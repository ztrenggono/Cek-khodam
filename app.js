const khodamNames = [
  'Macan Putih',
  'Kucing Oren',
  'Burung Perkutut',
  'Odading Mang Oleh',
  'Kuntilanak Fashionista',
  'Monyet Sakti',
  'Buaya Siber',
  'Ayam Geprek Sakti'
];

const khodamDetails = {
  'Macan Putih': { emoji: '🐯', aura: 'Pelindung ganas dengan aura putih menyilaukan.' },
  'Kucing Oren': { emoji: '🧡🐱', aura: 'Si karismatik penuh akal dan kehangatan mendadak.' },
  'Burung Perkutut': { emoji: '🐦', aura: 'Penjaga harmoni dengan nyanyian penenang kalbu.' },
  'Odading Mang Oleh': { emoji: '🍩', aura: 'Khodam kuliner yang membawa rezeki dadakan berlimpah.' },
  'Kuntilanak Fashionista': { emoji: '🧛‍♀️✨', aura: 'Sosok glamor menebar wangi melati dan selera tinggi.' },
  'Monyet Sakti': { emoji: '🐒⚡', aura: 'Gesit dan cerdik—teman terbaik saat butuh ide liar.' },
  'Buaya Siber': { emoji: '🐊💻', aura: 'Ahli strategi digital, licin namun setia pada kawannya.' },
  'Ayam Geprek Sakti': { emoji: '🐔🔥', aura: 'Menghangatkan semangat dengan energi pedas tak tertandingi.' },
  'Naga Wifi': { emoji: '🐉📶', aura: 'Menghembuskan sinyal kuat di tempat paling terpencil.' } ,
  'Tuyul Investor': { emoji: '👶💰', aura: 'Pengganda cuan instan dengan strategi saham gaib.' },
  'Paus Santuy': { emoji: '🐋😎', aura: 'Tenang, damai, selalu ngasih aura chill ke sekitarnya.' },
  'Kelelawar Karaoke': { emoji: '🦇🎤', aura: 'Muncul malam hari dengan suara emas menggema.' },
  'Panda Ngopi': { emoji: '🐼☕', aura: 'Khodam pekerja malam yang bikin tetap fokus dan produktif.' },
  'Harimau Biru': { emoji: '🐅💙', aura: 'Pelindung gagah dengan energi keberanian tak terbatas.' },
  'Rusa Skateboard': { emoji: '🦌🛹', aura: 'Gesit, lincah, selalu selangkah lebih maju.' },
  'Kecoa Tangguh': { emoji: '🪳💪', aura: 'Simbol daya tahan, tetap hidup walau dunia runtuh.' },
  'Srigala Galaxy': { emoji: '🐺✨', aura: 'Pengembara kosmik yang menjaga rahasia bintang.' },
  'Cacing Tanah Sufi': { emoji: '🪱🕊️', aura: 'Rendah hati, penuh kebijaksanaan dari dasar bumi.' },
  'Bebek Ninja': { emoji: '🦆🥷', aura: 'Diam-diam mematikan, tak terduga di balik kepolosan.' },
  'Kodok Astronaut': { emoji: '🐸🚀', aura: 'Penjelajah luar angkasa dengan lompatan tak terbatas.' },
  'Ayam Kopi Tubruk': { emoji: '🐓☕', aura: 'Energi pedas bercampur semangat kafein membara.' },
  'Kura-kura Samurai': { emoji: '🐢⚔️', aura: 'Ketenangan bercampur disiplin prajurit sejati.' },
  'Hiu Senja': { emoji: '🦈🌅', aura: 'Berenang di samudra jingga, membawa kedamaian sore.' },
  'Kuda Meteor': { emoji: '🐎☄️', aura: 'Cepat dan membara, pembawa perubahan besar.' },
  'Kerbau Baja': { emoji: '🐃🛡️', aura: 'Kekuatan kokoh, tak tergoyahkan dalam badai.' },
  'Elang Digital': { emoji: '🦅💾', aura: 'Pengawas angkasa siber, tajam dan visioner.' },
  'Kucing Sate': { emoji: '🐱🍢', aura: 'Lucu menggemaskan, tapi selalu bikin lapar.' },
  'Semut Kolosal': { emoji: '🐜🏰', aura: 'Simbol kerja sama, membangun kerajaan besar.' },
  'Banteng Emas': { emoji: '🐂🥇', aura: 'Khodam kekuatan finansial dengan aura keberuntungan.' },
  'Gajah Pelangi': { emoji: '🐘🌈', aura: 'Bijak, penuh warna, membawa harmoni ke sekitarnya.' },
  'Biawak Sakti': { emoji: '🦎🔥', aura: 'Bergerak misterius, aura panas penuh intrik.' },
  'Kucing Keyboard': { emoji: '🐈🎹', aura: 'Musisi gaib dengan nada yang menghipnotis.' },
  'Lebah Samurai': { emoji: '🐝⚔️', aura: 'Kecil tapi mematikan, penuh loyalitas.' },
  'Cendrawasih Kristal': { emoji: '🕊️💎', aura: 'Indah dan suci, pancarkan cahaya penyembuhan.' },
  'Tikus Hacker': { emoji: '🐭💻', aura: 'Ahli infiltrasi, tak terdeteksi di dunia maya.' },
  'Kelinci Petir': { emoji: '🐇⚡', aura: 'Cepat, membawa energi kejutan tak terduga.' },
  'Ikan Cupang Gladiator': { emoji: '🐟🥊', aura: 'Kecil tapi penuh semangat juang dan warna.' },
  'Babi Cyberpunk': { emoji: '🐷🤖', aura: 'Unik, futuristik, penuh kreativitas liar.' },
  'Merpati Hitam': { emoji: '🕊️🖤', aura: 'Pesan gaib yang membawa rahasia tak terbuka.' },
  'Anjing Penjaga Dimensi': { emoji: '🐕🌌', aura: 'Pelindung pintu antar realitas, setia dan waspada.' },
  'Katak Sakura': { emoji: '🐸🌸', aura: 'Murni, indah, membawa keseimbangan alam.' },
  'Burung Hantu Neon': { emoji: '🦉💡', aura: 'Bijak, misterius, selalu bersinar di gelap malam.' },
};

const namaInput = document.getElementById('nama');
const cekButton = document.getElementById('cekButton');
const cobaLagiButton = document.getElementById('cobaLagi');
const tahunSpan = document.getElementById('tahun');

if (tahunSpan) {
  tahunSpan.textContent = new Date().getFullYear();
}

function setPortalBusy(isBusy) {
  const controls = [cekButton, cobaLagiButton, namaInput];
  controls.forEach((el) => {
    if (!el) return;
    el.toggleAttribute('disabled', isBusy && el !== cobaLagiButton);
  });
  if (cekButton) {
    cekButton.classList.toggle('animate__pulse', isBusy);
  }
}

function showLoadingState() {
  Swal.fire({
    title: 'Sedang memanggil khodam...',
    html: '<div class="animate__animated animate__pulse animate__infinite text-4xl">🔮</div>',
    allowOutsideClick: false,
    showConfirmButton: false,
    background: '#1b1333',
    color: '#ede9fe',
    didOpen: () => Swal.showLoading()
  });
}

function showResult(name, khodam) {
  const detail = khodamDetails[khodam] || { emoji: '✨', aura: '' };
  Swal.fire({
    title: `✨ ${name}, khodammu hadir! ✨`,
    html: `
      <div class="text-3xl font-semibold text-purple-100 animate__animated animate__fadeInDown">
        ${detail.emoji} ${khodam}
      </div>
      <p class="mt-4 text-base text-purple-200 animate__animated animate__fadeInUp animate__delay-1s">
        ${detail.aura}
      </p>
    `,
    background: '#241035',
    color: '#f5f3ff',
    confirmButtonText: 'Hormati khodamku',
    confirmButtonColor: '#8b5cf6',
    showClass: {
      popup: 'animate__animated animate__zoomIn faster'
    },
    hideClass: {
      popup: 'animate__animated animate__zoomOut faster'
    }
  });
}

function handlePortal() {
  const name = namaInput?.value.trim();
  if (!name) {
    Swal.fire({
      icon: 'info',
      title: 'Namanya mana nih? 😀',
      text: 'Tuliskan dulu namamu supaya portal bisa mengenalimu.',
      confirmButtonColor: '#a855f7'
    });
    return;
  }

  setPortalBusy(true);
  showLoadingState();

  window.setTimeout(() => {
    const randomIndex = Math.floor(Math.random() * khodamNames.length);
    const khodam = khodamNames[randomIndex];
    showResult(name, khodam);
    cobaLagiButton?.classList.remove('hidden');
    setPortalBusy(false);
  }, 2000);
}

cekButton?.addEventListener('click', handlePortal);

namaInput?.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    handlePortal();
  }
});

cobaLagiButton?.addEventListener('click', () => {
  namaInput.value = '';
  namaInput.focus();
  cobaLagiButton.classList.add('hidden');
});

window.addEventListener('DOMContentLoaded', () => {
  tsParticles.load('tsparticles', {
    fpsLimit: 60,
    background: { color: 'transparent' },
    particles: {
      number: {
        value: 60,
        density: { enable: true, area: 900 }
      },
      color: { value: ['#9f7aea', '#c084fc', '#f472b6'] },
      shape: { type: 'circle' },
      opacity: {
        value: 0.4,
        random: true,
        animation: { enable: true, speed: 0.6, minimumValue: 0.1, sync: false }
      },
      size: {
        value: { min: 2, max: 3.5 },
        animation: { enable: true, speed: 3, minimumValue: 0.8 }
      },
      move: {
        enable: true,
        speed: 1,
        direction: 'none',
        random: true,
        outModes: { default: 'out' }
      },
      links: {
        enable: true,
        distance: 140,
        color: '#b794f4',
        opacity: 0.25,
        width: 1
      }
    },
    interactivity: {
      events: {
        onHover: { enable: true, mode: 'repulse' },
        onClick: { enable: true, mode: 'push' },
        resize: true
      },
      modes: {
        repulse: { distance: 120, duration: 0.4 },
        push: { quantity: 2 }
      }
    },
    detectRetina: true
  });
});
