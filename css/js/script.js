 const cardsPerSlide = 3;
  const raw = Array.from(document.querySelectorAll('#raw-testimonials .testimonial-item'));

  function createCardHtml(item) {
    const img = item.querySelector('img')?.src || 'https://via.placeholder.com/56';
    const name = item.querySelector('h6')?.textContent || '';
    const role = item.querySelector('small')?.textContent || '';
document.querySelector('testimonial-p').forEach(p => p.style.fontSize = '13px');


    return `
      <div class="col-md-4 d-flex">
        <div class="testimonial-card w-100">
          <div class="d-flex align-items-center mb-2">
            <img src="${img}" class="testimonial-img me-3" alt="">
            <div>
              <h6 class="mb-0">${name}</h6>
              <small class="text-muted">${role}</small>
            </div>
          </div>
          <p class="testimonial-p mt-2 mb-2">"${text}"</p>
          <div class="star-rating">★★★★★</div>
        </div>
      </div>
    `;
  }

  const carouselInner = document.getElementById('carouselInner');
  for (let i = 0; i < raw.length; i += cardsPerSlide) {
    const chunk = raw.slice(i, i + cardsPerSlide);

    // Eksik kart varsa baştan tamamla
    if (chunk.length < cardsPerSlide) {
      const need = cardsPerSlide - chunk.length;
      for (let j = 0; j < need; j++) {
        chunk.push(raw[j % raw.length]);
      }
    }

    const slide = document.createElement('div');
    slide.className = 'carousel-item';
    slide.innerHTML = `
      <div class="row justify-content-center g-3">
        ${chunk.map(c => createCardHtml(c)).join('')}
      </div>
    `;
    carouselInner.appendChild(slide);
  }

  // İlk slaytı aktif yap
  const first = carouselInner.querySelector('.carousel-item');
  if (first) first.classList.add('active');