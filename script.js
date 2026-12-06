const f = document.createElement('link');
f.rel = 'stylesheet';
f.href = 'https://fonts.' + 'https://googleapis.com';
document.head.appendChild(f);
const urlParams = new URLSearchParams(window.location.search);
const guestParam = urlParams.get('to');
if (guestParam) {
  document.getElementById('guestDisplay').innerText = guestParam;
  document.getElementById('guestName').value = guestParam;
}

const bgMusic = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');
let isPlaying = false;

function startRainEffect() {
  const items = ['🦫', '🎈', '🎀', '🌸', '✨', '👑', '💖'];
  const colors = ['#FF9EBB', '#F4978E', '#FDE2E4', '#E6CCB2', '#FFD166'];
  setInterval(() => {
    if (document.hidden) return;
    const el = document.createElement('div');
    const isIcon = Math.random() > 0.35;
    el.style.position = 'fixed';
    el.style.left = Math.random() * 100 + 'vw';
    el.style.top = '-35px';
    el.style.zIndex = '999';
    el.style.pointerEvents = 'none';
    if (isIcon) {
      el.innerText = items[Math.floor(Math.random() * items.length)];
      el.style.fontSize = (Math.random() * 12 + 14) + 'px';
    } else {
      el.style.width = (Math.random() * 7 + 5) + 'px';
      el.style.height = (Math.random() * 7 + 5) + 'px';
      el.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      el.style.borderRadius = '50%';
    }
    const duration = Math.random() * 4 + 4.5;
    const sway = (Math.random() - 0.5) * 80;
    el.animate([
      { transform: 'translate(0, 0) rotate(0deg)', opacity: 0.9 },
      { transform: `translate(${sway}px, 105vh) rotate(${Math.random() * 360}deg)`, opacity: 0.15 }
    ], { duration: duration * 1000, easing: 'linear' });
    document.body.appendChild(el);
    setTimeout(() => el.remove(), duration * 1000);
  }, 450);
}

function openInvitation() {
  document.getElementById('cover').classList.add('hidden');
  musicBtn.style.display = 'flex';
  startRainEffect();
  bgMusic.play().then(() => {
    isPlaying = true;
    musicBtn.innerText = '🎵';
  }).catch(() => {
    isPlaying = false;
    musicBtn.innerText = '🔇';
  });
}

function toggleMusic() {
  if (isPlaying) {
    bgMusic.pause();
    musicBtn.innerText = '🔇';
    isPlaying = false;
  } else {
    bgMusic.play();
    musicBtn.innerText = '🎵';
    isPlaying = true;
  }
}

const targetDate = new Date("February 21, 2027 10:00:00").getTime();
setInterval(function () {
  const now = new Date().getTime();
  const distance = targetDate - now;
  if (distance < 0) return;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").innerText = String(days).padStart(2, '0');
  document.getElementById("hours").innerText = String(hours).padStart(2, '0');
  document.getElementById("minutes").innerText = String(minutes).padStart(2, '0');
  document.getElementById("seconds").innerText = String(seconds).padStart(2, '0');
}, 1000);

function sendRSVP(e) {
  e.preventDefault();
  const name = document.getElementById('guestName').value;
  const status = document.getElementById('guestStatus').value;
  const msg = document.getElementById('guestMessage').value;

  const wishList = document.getElementById('wishList');
  const item = document.createElement('div');
  item.className = 'wish-item';
  item.innerHTML = '<div><span class="wish-name">' + name + '</span><span class="wish-status">' + status + '</span></div><p class="wish-msg">' + msg + '</p>';
  wishList.prepend(item);

  const waNumber = "6281310128677";
  const waText = `Halo Bunda/Ayah Nay! 🎂%0A%0ASaya *${name}* konfirmasi kehadiran ulang tahun ke-3 *Nayra Sofia Mecca*:%0A• Kehadiran: *${status}*%0A• Doa & Ucapan: _"${msg}"_`;
  const waLink = "https://wa." + "me/" + waNumber + "?text=" + waText;
  window.open(waLink, '_blank');

  document.getElementById('rsvpForm').reset();
}
