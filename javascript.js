document.addEventListener('DOMContentLoaded', () => {
  // Counters on index
  document.querySelectorAll('.counter').forEach(counter => {
    const target = +counter.getAttribute('data-target');
    const suffix = counter.getAttribute('data-suffix') || '';
    let count = 0;
    const step = Math.max(1, Math.ceil(target / 40));
    const tick = () => {
      count += step;
      if (count < target) {
        counter.textContent = count + suffix;
        requestAnimationFrame(tick);
      } else {
        counter.textContent = target + suffix;
      }
    };
    tick();
  });

  // Activity filter on activities
  const filterBtns = document.querySelectorAll('.filter-btn');
  const activityCards = document.querySelectorAll('.activity-card');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      activityCards.forEach(card => {
        const match = filter === 'all' || card.getAttribute('data-category') === filter;
        card.style.display = match ? 'block' : 'none';
      });
    });
  });

  // Gallery lightbox on activities
  const lightbox = document.getElementById('lightbox');
  const closeLightbox = document.getElementById('closeLightbox');
  if (lightbox) {
    document.querySelectorAll('.gallery-item').forEach(item => {
      item.addEventListener('click', () => {
        document.getElementById('lightboxTitle').textContent = item.getAttribute('data-title');
        document.getElementById('lightboxDesc').textContent = item.getAttribute('data-desc');
        document.getElementById('lightboxPreview').className = 'lightbox-preview ' + item.getAttribute('data-bg');
        lightbox.classList.add('open');
      });
    });
    closeLightbox.addEventListener('click', () => lightbox.classList.remove('open'));
    lightbox.addEventListener('click', e => {
      if (e.target === lightbox) lightbox.classList.remove('open');
    });
  }

  // Cost estimator on visit
  const calcGuests = document.getElementById('calcGuests');
  const calcCottage = document.getElementById('calcCottage');
  const calcTotal = document.getElementById('calcTotal');
  if (calcGuests && calcCottage && calcTotal) {
    const updateTotal = () => {
      const guests = Math.max(1, parseInt(calcGuests.value, 10) || 1);
      const cottage = parseInt(calcCottage.value, 10) || 0;
      calcTotal.textContent = '₱' + (guests * 50 + cottage).toLocaleString();
    };
    calcGuests.addEventListener('input', updateTotal);
    calcCottage.addEventListener('change', updateTotal);
    updateTotal();
  }

  // Live inquiry summary on contact
  const bookForm = document.getElementById('bookForm');
  const liveSummary = document.getElementById('liveSummary');
  if (bookForm && liveSummary) {
    const nameEl = document.getElementById('name');
    const typeEl = document.getElementById('inquiryType');
    const dateEl = document.getElementById('date');
    const guestsEl = document.getElementById('guests');
    const thanksEl = document.getElementById('thanks');

    const renderSummary = () => {
      const guestName = nameEl.value.trim() || 'Guest';
      const typeLabel = typeEl.options[typeEl.selectedIndex].text;
      const dateVal = dateEl.value || 'Not selected';
      const guestsVal = guestsEl.value || 1;
      liveSummary.innerHTML =
        `<strong>Live Inquiry Preview (80% Build)</strong><br>` +
        `Name: ${guestName}<br>` +
        `Type: ${typeLabel}<br>` +
        `Date: ${dateVal}<br>` +
        `Guests: ${guestsVal}`;
    };

    [nameEl, typeEl, dateEl, guestsEl].forEach(el => {
      el.addEventListener('input', renderSummary);
      el.addEventListener('change', renderSummary);
    });
    renderSummary();

    bookForm.addEventListener('submit', e => {
      e.preventDefault();
      thanksEl.style.display = 'block';
      thanksEl.textContent = `Demo inquiry saved for ${nameEl.value} (${guestsEl.value} guest(s) on ${dateEl.value}).`;
      bookForm.reset();
      renderSummary();
    });
  }
});