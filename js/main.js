// main.js — Frontend interactions for ExploreNow (no backend)
// Data (demo)
const DATA = {
  destinations: [
    { id:'d1', title:'Goa Beaches', region:'Beach', city:'Goa', img:'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=60&auto=format&fit=crop' },
    { id:'d2', title:'Himalayan Trek', region:'Mountain', city:'Manali', img:'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&q=60&auto=format&fit=crop' },
    { id:'d3', title:'Jaipur Heritage', region:'Heritage', city:'Jaipur', img:'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?w=1200&q=60&auto=format&fit=crop' },
    { id:'d4', title:'Kerala Backwaters', region:'Beach', city:'Alleppey', img:'https://images.unsplash.com/photo-1501785888041-7f9b1a6f2e2b?w=1200&q=60&auto=format&fit=crop' },
    { id:'d5', title:'Goa Nightlife', region:'City', city:'Goa', img:'https://images.unsplash.com/photo-1493558103817-58b2924bce98?w=1200&q=60&auto=format&fit=crop' },
    { id:'d6', title:'Coorg Plantations', region:'Mountain', city:'Coorg', img:'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=60&auto=format&fit=crop' }
  ],
  packages: [
    { id:'p1', title:'Sunset Goa — 4 Days', category:'beach', price:12000, nights:3, img:'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=60&auto=format&fit=crop' },
    { id:'p2', title:'Himalaya Trek — 7 Days', category:'adventure', price:24000, nights:6, img:'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&q=60&auto=format&fit=crop' },
    { id:'p3', title:'Heritage Jaipur — 3 Days', category:'heritage', price:9000, nights:2, img:'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?w=1200&q=60&auto=format&fit=crop' }
  ],
  gallery: [
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=60&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&q=60&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?w=1200&q=60&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1493558103817-58b2924bce98?w=1200&q=60&auto=format&fit=crop'
  ]
};

// Utilities
const qs = s => document.querySelector(s);
const qsa = s => document.querySelectorAll(s);

// Populate featured destinations on index
function renderFeatured(){
  const f = qs('#featuredList');
  if(!f) return;
  const items = DATA.destinations.slice(0,4).map(d => `
    <div class="col-md-3">
      <div class="card h-100 shadow-sm">
        <img src="${d.img}" class="card-img-top" style="height:160px;object-fit:cover;border-top-left-radius:12px;border-top-right-radius:12px">
        <div class="card-body">
          <h6 class="card-title mb-1">${d.title}</h6>
          <div class="small text-muted">${d.region} • ${d.city}</div>
        </div>
      </div>
    </div>
  `).join('');
  f.innerHTML = items;
}

// Populate package preview on index
function renderPackagePreview(){
  const el = qs('#packagePreview');
  if(!el) return;
  el.innerHTML = DATA.packages.slice(0,3).map(p => `
    <div class="col-md-4">
      <div class="card h-100 shadow-sm">
        <img src="${p.img}" class="card-img-top" style="height:180px;object-fit:cover">
        <div class="card-body d-flex flex-column">
          <h6 class="mb-1">${p.title}</h6>
          <div class="small text-muted mb-2">${p.nights} nights • ${p.category}</div>
          <div class="mt-auto d-flex justify-content-between align-items-center">
            <div class="fw-bold">₹${p.price}</div>
            <a href="packages.html" class="btn btn-sm btn-primary">Book</a>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

// Destinations page grid + filter
function renderDestinations(){
  const grid = qs('#destGrid');
  if(!grid) return;
  grid.innerHTML = DATA.destinations.map(d => `
    <div class="col-md-4">
      <div class="card h-100 shadow-sm">
        <img src="${d.img}" class="card-img-top" style="height:200px;object-fit:cover">
        <div class="card-body">
          <h5>${d.title}</h5>
          <div class="small text-muted">${d.region} • ${d.city}</div>
          <p class="mt-2">Short description about ${d.title} — attractions, best time to visit and highlights.</p>
          <a class="btn btn-sm btn-outline-primary" href="packages.html">View Packages</a>
        </div>
      </div>
    </div>
  `).join('');
  // filter events
  const filter = qs('#filterRegion');
  const search = qs('#searchDest');
  if(filter){
    filter.addEventListener('change', ()=> {
      const val = filter.value;
      const filtered = DATA.destinations.filter(d => !val || d.region === val);
      grid.innerHTML = filtered.map(d => `
        <div class="col-md-4">
          <div class="card h-100 shadow-sm">
            <img src="${d.img}" class="card-img-top" style="height:200px;object-fit:cover">
            <div class="card-body">
              <h5>${d.title}</h5>
              <div class="small text-muted">${d.region} • ${d.city}</div>
              <p class="mt-2">Short description about ${d.title} — attractions, best time to visit and highlights.</p>
              <a class="btn btn-sm btn-outline-primary" href="packages.html">View Packages</a>
            </div>
          </div>
        </div>
      `).join('');
    });
  }
  if(search){
    search.addEventListener('input', ()=> {
      const q = search.value.trim().toLowerCase();
      const filtered = DATA.destinations.filter(d => d.title.toLowerCase().includes(q) || d.city.toLowerCase().includes(q));
      grid.innerHTML = filtered.map(d => `
        <div class="col-md-4">
          <div class="card h-100 shadow-sm">
            <img src="${d.img}" class="card-img-top" style="height:200px;object-fit:cover">
            <div class="card-body">
              <h5>${d.title}</h5>
              <div class="small text-muted">${d.region} • ${d.city}</div>
              <p class="mt-2">Short description about ${d.title} — attractions, best time to visit and highlights.</p>
              <a class="btn btn-sm btn-outline-primary" href="packages.html">View Packages</a>
            </div>
          </div>
        </div>
      `).join('');
    });
  }
}

// Packages page render + booking logic
function renderPackages(){
  const grid = qs('#packagesGrid');
  if(!grid) return;
  grid.innerHTML = DATA.packages.map(p => `
    <div class="col-md-4">
      <div class="card h-100 shadow-sm">
        <img src="${p.img}" class="card-img-top" style="height:180px;object-fit:cover">
        <div class="card-body d-flex flex-column">
          <h5>${p.title}</h5>
          <div class="small text-muted mb-2">${p.nights} nights • ${p.category}</div>
          <p class="flex-grow-1 small text-muted">Brief package description — itinerary highlights and inclusions.</p>
          <div class="d-flex justify-content-between align-items-center mt-3">
            <div class="fw-bold">₹${p.price}</div>
            <button class="btn btn-primary btn-sm bookNow" data-id="${p.id}">Book Now</button>
          </div>
        </div>
      </div>
    </div>
  `).join('');
  qsa('.bookNow').forEach(b => b.addEventListener('click', openBookModal));

  // booking submission
  const bookForm = qs('#bookForm');
  if(bookForm){
    bookForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const id = qs('#pkgId').value;
      const name = qs('#bkName').value.trim();
      const phone = qs('#bkPhone').value.trim();
      const travelers = Number(qs('#bkCount').value);
      const date = qs('#bkDate').value;
      if(!name || !phone || !date) {
        qs('#bookMsg').innerHTML = <div class="alert alert-warning">Please fill required fields.</div>;
        return;
      }
      const bookings = JSON.parse(localStorage.getItem('en_bookings') || '[]');
      bookings.push({ id:'bk_'+Math.random().toString(36).slice(2,8), pkgId:id, name, phone, travelers, date, createdAt:new Date().toISOString() });
      localStorage.setItem('en_bookings', JSON.stringify(bookings));
      qs('#bookMsg').innerHTML = <div class="alert alert-success">Booking confirmed — ID saved locally.</div>;
      setTimeout(()=> {
        const modal = bootstrap.Modal.getInstance(qs('#bookModal'));
        modal.hide();
        qs('#bookForm').reset();
        qs('#bookMsg').innerHTML = '';
      }, 1200);
    });
  }
}
function openBookModal(e){
  const id = e.target.dataset.id;
  qs('#pkgId').value = id;
  const pkg = DATA.packages.find(p=>p.id===id);
  if(pkg) qs('#bookModal .modal-title').innerText = Book: ${pkg.title};
  const modal = new bootstrap.Modal(qs('#bookModal'));
  modal.show();
}

// Gallery render + lightbox
function renderGallery(){
  const g = qs('#galleryGrid');
  if(!g) return;
  g.innerHTML = DATA.gallery.map(src => `
    <div class="col-sm-6 col-md-3">
      <div class="card overflow-hidden">
        <img src="${src}" class="img-fluid gallery-thumb" style="height:180px;object-fit:cover;cursor:pointer">
      </div>
    </div>
  `).join('');
  qsa('.gallery-thumb').forEach(img => img.addEventListener('click', (ev) => {
    const src = ev.target.src;
    qs('#lightboxImg').src = src;
    const modal = new bootstrap.Modal(qs('#lightbox'));
    modal.show();
  }));
}

// Contact form local save
function setupContact(){
  const form = qs('#contactForm');
  if(!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = qs('#c_name').value.trim();
    const email = qs('#c_email').value.trim();
    const msg = qs('#c_msg').value.trim();
    if(!name || !email || !msg) {
      qs('#contactMsg').innerHTML = <div class="alert alert-warning">Please fill all fields.</div>;
      return;
    }
    const messages = JSON.parse(localStorage.getItem('en_messages') || '[]');
    messages.push({ id:'m_'+Math.random().toString(36).slice(2,8), name, email, msg, createdAt:new Date().toISOString() });
    localStorage.setItem('en_messages', JSON.stringify(messages));
    qs('#contactMsg').innerHTML = <div class="alert alert-success">Thanks — message saved locally.</div>;
    form.reset();
    setTimeout(()=> qs('#contactMsg').innerHTML = '', 2000);
  });
}
// Smooth scroll for internal anchors (if any)
function setupSmoothScroll(){
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const id = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if(target) target.scrollIntoView({ behavior:'smooth' });
    });
  });
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  renderFeatured();
  renderPackagePreview();
  renderDestinations();
  renderPackages();
  renderGallery();
  setupContact();
  setupSmoothScroll();
});