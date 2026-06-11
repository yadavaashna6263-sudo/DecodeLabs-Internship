
var products = {
  rose: {
    img:   'img-card1.jpeg',
    alt:   'Rose Oud perfume bottle with warm floral background',
    eye:   'Warm & Sensual',
    name:  'Rose Oud',
    price: '₹999',
    desc:  'A rose so rare it blooms only at dawn. An oud so deep it echoes through centuries. Rose Oud is the fragrance of quiet power — worn by those who need no introduction.',
    top:   'Bergamot, Pink Pepper, Raspberry',
    heart: 'Damask Rose, Turkish Rose, Oud',
    base:  'Sandalwood, Amber, Patchouli',
   long:  '8 - 10 hours'
  },
  lavender: {
    img:   'img-card2.jpeg',
    alt:   'Lavender Mist perfume bottle with soft purple flowers',
    eye:   'Fresh & Serene',
    name:  'Lavender Mist',
    price: '₹1299',
    desc: 'Like walking barefoot through a lavender field at golden hour. Lavender Mist wraps you in calm and leaves a trail so divine, the world turns to look.',
    top:   'Lavender, Bergamot, Fresh Greens',
    heart: 'Iris, Violet, White Flowers',
    base:  'White Musk, Cedarwood, Soft Amber',
    long: '6 - 8 hours'
  },
  iris: {
    img:   'img-card3.jpeg',
    alt:   'Velvet Iris perfume bottle with deep purple iris flowers',
    eye:   'Elegant & Mysterious',
    name:  'Velvet Iris',
    price: '₹3,199',
    desc:  'Powdery iris petals with a heart of violet leaf — elegant, mysterious, and timeless. A fragrance for those who carry their sophistication quietly and confidently.',
    top:   'Peach Blossom, Citrus, Green Leaf',
    heart: 'Iris, Violet, Orris Root',
    base:  'Musk, Vanilla, Vetiver',
    long: '7 - 9 hours'
  }
};


function openModal(key) {
  var p = products[key];
  if (!p) return;

  document.getElementById('modalImg').src        = p.img;
  document.getElementById('modalImg').alt        = p.alt;
  document.getElementById('modalEyebrow').textContent = p.eye;
  document.getElementById('modalTitle').textContent   = p.name;
  document.getElementById('modalPrice').textContent   = p.price;
  document.getElementById('modalDesc').textContent    = p.desc;
  document.getElementById('modalTop').textContent     = p.top;
  document.getElementById('modalHeart').textContent   = p.heart;
  document.getElementById('modalBase').textContent    = p.base;
  document.getElementById('modalLong').textContent    = p.long;

  document.getElementById('productModal').classList.add('modal--open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('productModal').classList.remove('modal--open');
  document.body.style.overflow = '';
}


document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeModal();
});

function saveEmail() {
  var name  = document.getElementById('sub-name').value.trim();
  var email = document.getElementById('sub-email').value.trim();
  var msg   = document.getElementById('subscribeMsg');

  if (!name) {
    msg.textContent = 'Please enter your name.';
    msg.style.color = '#c0392b';
    return;
  }
  if (!email || !email.includes('@')) {
    msg.textContent = 'Please enter a valid email address.';
    msg.style.color = '#c0392b';
    return;
  }

  
  var list = JSON.parse(localStorage.getItem('aurabloom_subscribers') || '[]');

 
  var exists = list.some(function(s) { return s.email === email; });
  if (exists) {
    msg.textContent = 'You are already subscribed! Thank you.';
    msg.style.color = 'var(--clr-primary)';
    return;
  }

  
  list.push({ name: name, email: email, date: new Date().toISOString() });
  localStorage.setItem('aurabloom_subscribers', JSON.stringify(list));

  msg.textContent = 'Welcome, ' + name + '! You are now part of Aura Bloom. ✦';
  msg.style.color = 'var(--clr-primary)';
  document.getElementById('sub-name').value  = '';
  document.getElementById('sub-email').value = '';
}

function saveFooterEmail() {
  var email = document.getElementById('footer-email').value.trim();
  var msg   = document.getElementById('footerMsg');

  if (!email || !email.includes('@')) {
    msg.textContent = 'Please enter a valid email.';
    msg.style.color = '#c0392b';
    return;
  }

  var list = JSON.parse(localStorage.getItem('aurabloom_subscribers') || '[]');
  var exists = list.some(function(s) { return s.email === email; });

  if (exists) {
    msg.textContent = 'Already subscribed. Thank you!';
    return;
  }

  list.push({ name: 'Subscriber', email: email, date: new Date().toISOString() });
  localStorage.setItem('aurabloom_subscribers', JSON.stringify(list));

  msg.textContent = 'Subscribed successfully! ✦';
  document.getElementById('footer-email').value = '';
}
