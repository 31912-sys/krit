// ===== main.js : ใช้ร่วมกันทุกหน้า =====
(function () {
  // รูปสำรอง กรณีลิงก์รูปโหลดไม่ขึ้น (ป้องกันรูปแตก)
  var PLACEHOLDER =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">' +
        '<rect width="800" height="600" fill="#e2e8f0"/>' +
        '<text x="50%" y="50%" fill="#64748b" font-size="28" font-family="sans-serif" text-anchor="middle">รูปภาพตัวอย่าง</text></svg>'
    );

  function fixImg(img) {
    if (img.dataset.fb) return;
    img.dataset.fb = '1';
    img.src = PLACEHOLDER;
  }
  document.addEventListener('error', function (e) {
    if (e.target && e.target.tagName === 'IMG') fixImg(e.target);
  }, true);
  document.querySelectorAll('img').forEach(function (img) {
    if (img.complete && img.naturalWidth === 0) fixImg(img);
  });

  // เมนูมือถือ
  var btn = document.getElementById('menu-btn');
  var menu = document.getElementById('menu');
  if (btn && menu) btn.addEventListener('click', function () { menu.classList.toggle('hidden'); });

  // Lightbox (ใช้กับรูปที่มี data-lightbox)
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lightbox-img');
  var lbCap = document.getElementById('lightbox-cap');
  if (lb) {
    document.querySelectorAll('[data-lightbox]').forEach(function (el) {
      el.addEventListener('click', function () {
        var img = el.tagName === 'IMG' ? el : el.querySelector('img');
        lbImg.src = img.src.replace(/w=\d+/, 'w=1600');
        lbCap.textContent = img.alt || '';
        lb.classList.remove('hidden'); lb.classList.add('flex');
      });
    });
    var closeLb = function () { lb.classList.add('hidden'); lb.classList.remove('flex'); };
    lb.addEventListener('click', function (e) { if (e.target !== lbImg) closeLb(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLb(); });
  }

  // กรองผลงาน
  var filters = document.querySelectorAll('[data-filter]');
  var cards = document.querySelectorAll('[data-category]');
  filters.forEach(function (f) {
    f.addEventListener('click', function () {
      var cat = f.dataset.filter;
      filters.forEach(function (b) {
        b.classList.remove('bg-blue-900', 'text-white');
        b.classList.add('bg-white', 'text-blue-900');
      });
      f.classList.add('bg-blue-900', 'text-white');
      f.classList.remove('bg-white', 'text-blue-900');
      cards.forEach(function (c) {
        c.classList.toggle('hidden', cat !== 'all' && c.dataset.category !== cat);
      });
    });
  });

  // Modal รายละเอียดผลงาน
  var modal = document.getElementById('modal');
  if (modal) {
    var mImg = document.getElementById('modal-img');
    var mTitle = document.getElementById('modal-title');
    var mTag = document.getElementById('modal-tag');
    var mDesc = document.getElementById('modal-desc');
    document.querySelectorAll('[data-modal]').forEach(function (b) {
      b.addEventListener('click', function () {
        var card = b.closest('[data-category]');
        var img = card.querySelector('img');
        mImg.src = img.src.replace(/w=\d+/, 'w=1400');
        mImg.alt = img.alt;
        mTitle.textContent = card.dataset.title;
        mTag.textContent = card.dataset.tag;
        mDesc.textContent = card.dataset.desc;
        modal.classList.remove('hidden'); modal.classList.add('flex');
      });
    });
    var closeModal = function () { modal.classList.add('hidden'); modal.classList.remove('flex'); };
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
    document.querySelectorAll('[data-close]').forEach(function (b) { b.addEventListener('click', closeModal); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });
  }

  // ฟอร์มติดต่อ (ตัวอย่าง: แสดงข้อความสำเร็จ — ต่อ Formspree/Google Forms ภายหลังได้)
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      document.getElementById('form-ok').classList.remove('hidden');
      form.reset();
    });
  }
})();
