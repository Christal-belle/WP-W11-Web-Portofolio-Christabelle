// animasi progress bar
window.addEventListener('load', function () {
  var bars = document.querySelectorAll('.progress-bar[data-width]');
  bars.forEach(function (bar) {
    bar.style.width = '0%';
  });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var lebar = entry.target.getAttribute('data-width');
        entry.target.style.width = lebar + '%';
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(function (bar) {
    observer.observe(bar);
  });
});

// validasi form contact
document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var nama  = document.getElementById('nama');
      var email = document.getElementById('email');
      var pesan = document.getElementById('pesan');
      var ok    = document.getElementById('alertOk');
      var err   = document.getElementById('alertErr');

      // reset
      ok.style.display  = 'none';
      err.style.display = 'none';
      nama.classList.remove('error-field');
      email.classList.remove('error-field');
      pesan.classList.remove('error-field');

      var valid = true;

      if (nama.value.trim().length < 2) {
        nama.classList.add('error-field');
        valid = false;
      }
      if (!email.value.includes('@') || email.value.trim() === '') {
        email.classList.add('error-field');
        valid = false;
      }
      if (pesan.value.trim() === '') {
        pesan.classList.add('error-field');
        valid = false;
      }

      if (valid) {
        ok.style.display = 'block';
        form.reset();
      } else {
        err.style.display = 'block';
      }
    });
  }

  // gallery lightbox
  document.querySelectorAll('.gallery-item').forEach(function (item) {
    item.addEventListener('click', function () {
      var modalEl = document.getElementById('galleryModal');
      if (!modalEl) return;
      var img     = item.querySelector('img');
      var caption = item.getAttribute('data-caption') || '';
      if (img) document.getElementById('modalImg').src = img.src;
      document.getElementById('modalCaption').textContent = caption;
      new bootstrap.Modal(modalEl).show();
    });
  });
});
