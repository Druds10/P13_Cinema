// MONO Cinema — Simple Beginner-Friendly JavaScript (with Bootstrap 5)

// 1. CINEMA DATA (Edit dates, movies, or seat prices in one place) // list []   object{}
const DAYS = [
  { key: "2027-01-01", day: "Fri", short: "Jan 1", full: "Fri, Jan 1, 2027" },
  { key: "2027-01-02", day: "Sat", short: "Jan 2", full: "Sat, Jan 2, 2027" },
  { key: "2027-01-03", day: "Sun", short: "Jan 3", full: "Sun, Jan 3, 2027" },
  { key: "2027-01-04", day: "Mon", short: "Jan 4", full: "Mon, Jan 4, 2027" },
  { key: "2027-01-05", day: "Tue", short: "Jan 5", full: "Tue, Jan 5, 2027" },
  { key: "2027-01-06", day: "Wed", short: "Jan 6", full: "Wed, Jan 6, 2027" },
  { key: "2027-01-07", day: "Thu", short: "Jan 7", full: "Thu, Jan 7, 2027" },
];

// Each slot is [time, format, hall]   //list //const unchangable
const MOVIES = [
  {
    id: "the-odyssey", title: "The Odyssey", year: "2026", director: "Christopher Nolan",
    genre: "Action / Epic", duration: "2h 53m", rating: "PG-13", score: "IMDb 8.9",
    status: "now-showing", badge: "Now Showing", imax: true, poster: "images/theOdyssey.jpg",
    synopsis: "Homer's mythic sea voyage realized in sweeping IMAX format, following Odysseus home.",
    slots: [["11:45 AM", "Standard", "Hall 3"], ["1:20 PM", "IMAX", "Hall 1 — IMAX"], ["4:45 PM", "Dolby Atmos", "Hall 2 — Atmos"], ["8:15 PM", "IMAX", "Hall 1 — IMAX"], ["10:20 PM", "Dolby Atmos", "Hall 2 — Atmos"]],
  },
  {
    id: "dune-part-two", title: "Dune: Part Two", year: "2024", director: "Denis Villeneuve",
    genre: "Sci-Fi / Adventure", duration: "2h 46m", rating: "PG-13", score: "IMDb 8.5",
    status: "now-showing", badge: "Now Showing", imax: true, poster: "images/dune.webp",
    synopsis: "Paul Atreides unites with Chani and the Fremen on the desert world of Arrakis.",
    slots: [["11:45 AM", "IMAX", "Hall 1 — IMAX"], ["1:20 PM", "Standard", "Hall 4"], ["4:45 PM", "IMAX", "Hall 1 — IMAX"], ["8:15 PM", "Dolby Atmos", "Hall 2 — Atmos"], ["10:20 PM", "Standard", "Hall 4"]],
  },
  {
    id: "interstellar", title: "Interstellar", year: "IMAX Re-Release", director: "Christopher Nolan",
    genre: "Sci-Fi / Drama", duration: "2h 49m", rating: "PG-13", score: "IMDb 8.7",
    status: "now-showing", badge: "Now Showing", imax: true, poster: "images/Intersetaller.jpg",
    synopsis: "Return beyond the wormhole in a special 2027 large-format IMAX engagement.",
    slots: [["11:45 AM", "Dolby Atmos", "Hall 2 — Atmos"], ["1:20 PM", "IMAX", "Hall 1 — IMAX"], ["4:45 PM", "IMAX", "Hall 1 — IMAX"], ["8:15 PM", "IMAX", "Hall 1 — IMAX"]],
  },
  {
    id: "spider-man-brand-new-day", title: "Spider-Man: Brand New Day", year: "2026", director: "Marvel Studios",
    genre: "Action / Sci-Fi", duration: "2h 25m", rating: "PG-13", score: "IMDb 8.4",
    status: "now-showing", badge: "Now Showing", imax: true, poster: "images/spider-man.webp",
    synopsis: "Peter Parker enters a bold new chapter in New York as a rising threat tests everything.",
    slots: [["11:45 AM", "Standard", "Hall 3"], ["1:20 PM", "Dolby Atmos", "Hall 2 — Atmos"], ["4:45 PM", "Standard", "Hall 3"], ["8:15 PM", "IMAX", "Hall 1 — IMAX"], ["10:20 PM", "Dolby Atmos", "Hall 2 — Atmos"]],
  },
  {
    id: "obsession", title: "Obsession", year: "2026", director: "Focus Features",
    genre: "Horror / Thriller", duration: "1h 45m", rating: "R", score: "Critic 92%",
    status: "coming-soon", badge: "Coming Soon 2027", imax: false, poster: "images/Obsession.webp",
    synopsis: "An impulsive wish turns affection into relentless devotion. Advance screenings open now.",
    slots: [["4:45 PM", "Standard", "Hall 5 (Advance)"], ["8:15 PM", "Dolby Atmos", "Hall 2 — Atmos"], ["10:20 PM", "Standard", "Hall 5 (Advance)"]],
  },
];
// 7 rows 
const ROWS = [["A", "standard", 15], ["B", "standard", 15], ["C", "premium", 18], ["D", "premium", 18], ["E", "premium", 18], ["F", "vip", 24], ["G", "vip", 24]];
const $ = (id) => document.getElementById(id); //function
const money = (n) => "$" + n.toFixed(2); // reciev number and make it money look.  add 2 points in the end 18.00
const bookUrl = (m, d, t) => `booking.html?movie=${m}&day=${d}&time=${encodeURIComponent(t)}`;

function getBookedSeats(seed) {
  let hash = 0;
  for (const ch of seed) hash = (hash * 31 + ch.charCodeAt(0)) % 9999;
  const all = ROWS.flatMap(([r]) => [1, 2, 3, 4, 5, 6, 7, 8].map((n) => r + n));
  return new Set(Array.from({ length: 12 }, (_, i) => all[(hash + i * 11 + i * i * 3) % all.length]));
}

function renderDays(box, activeKey, onSelect) {
  box.innerHTML = DAYS.map((d) => `
    <button type="button" class="btn btn-sm px-1 flex-fill ${d.key === activeKey ? "btn-dark" : "btn-outline-secondary bg-white text-dark"}" style="min-width:62px" data-day="${d.key}">
      <div class="text-uppercase" style="font-size:0.65rem;opacity:0.75">${d.day}</div><strong>${d.short}</strong>
    </button>`).join("");
  box.querySelectorAll("button").forEach((b) => b.onclick = () => onSelect(b.dataset.day));
}

// 2. SHARED BOOTSTRAP NAVBAR & FOOTER (Loaded on all 5 pages)
const page = location.pathname.split("/").pop() || "index.html";
const navLinks = [["index.html", "Home"], ["movies.html", "Movies"], ["showtimes.html", "Showtimes"], ["booking.html", "Book Seats"], ["contact.html", "Contact"]];

if ($("site-header")) {
  $("site-header").innerHTML = `
    <nav class="navbar navbar-expand-md bg-white border-bottom sticky-top py-2">
      <div class="container">
        <a class="navbar-brand d-flex align-items-center gap-2 fw-bold" href="index.html">
          <span class="bg-dark text-white rounded px-2 py-1 lh-1 small">M</span>MONO <span class="fw-normal text-secondary">Cinema</span>
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-label="Toggle menu">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="mainNav">
          <ul class="navbar-nav mx-auto my-2 my-md-0 bg-light border rounded-pill p-1 gap-1">
            ${navLinks.map(([h, t]) => `<li class="nav-item"><a class="nav-link rounded-pill px-3 py-1 small ${page === h ? "bg-white text-dark fw-semibold shadow-sm" : "text-secondary"}" href="${h}">${t}</a></li>`).join("")}
          </ul>
          <a class="btn btn-dark btn-sm rounded-pill px-3" href="booking.html">Book Tickets</a>
        </div>
      </div>
    </nav>`;
}

if ($("site-footer")) {
  $("site-footer").innerHTML = `
    <div class="bg-light border-top py-5 mt-5 small text-secondary">
      <div class="container">
        <div class="row g-4 pb-4 border-bottom">
          <div class="col-lg-4">
            <a class="d-inline-flex align-items-center gap-2 fw-bold text-dark text-decoration-none fs-6 mb-2" href="index.html">
              <span class="bg-dark text-white rounded px-2 py-1 lh-1 small">M</span>MONO <span class="fw-normal text-secondary">Cinema</span>
            </a>
            <p class="mb-0">Minimalist movie house presenting IMAX, Dolby Atmos, and curated releases.</p>
          </div>
          <div class="col-6 col-lg-2"><h6 class="text-uppercase text-dark fw-bold small">Cinema</h6><div class="d-flex flex-column gap-1"><a class="text-secondary text-decoration-none" href="index.html">Home</a><a class="text-secondary text-decoration-none" href="movies.html">Movies</a><a class="text-secondary text-decoration-none" href="showtimes.html">Showtimes</a><a class="text-secondary text-decoration-none" href="booking.html">Book Seats</a></div></div>
          <div class="col-6 col-lg-2"><h6 class="text-uppercase text-dark fw-bold small">Info</h6><div class="d-flex flex-column gap-1"><a class="text-secondary text-decoration-none" href="contact.html#pricing">Ticket Pricing</a><a class="text-secondary text-decoration-none" href="contact.html#faq">FAQ</a><a class="text-secondary text-decoration-none" href="contact.html#contact">Contact Us</a></div></div>
          <div class="col-lg-4"><h6 class="text-uppercase text-dark fw-bold small">Location &amp; Hours</h6><p class="mb-0">240 Mercer St, Arts District<br>Daily: 10:30 AM – 11:30 PM<br>(555) 234-8910</p></div>
        </div>
        <p class="pt-3 mb-0">&copy; 2027 MONO Cinema (Project P13). Built with Bootstrap 5 &amp; Simple JS.</p>
      </div>
    </div>`;
}

// 3. HOME PAGE (Poster Showcase & Find Your Film Cards)
if ($("poster-strip")) {
  $("poster-strip").innerHTML = MOVIES.map((m) => `
    <div class="col">
      <a class="text-decoration-none text-dark d-block hover-lift rounded-3" href="${bookUrl(m.id, DAYS[0].key, m.slots[0][0])}">
        <img src="${m.poster}" alt="${m.title}" class="poster-img rounded-3 border mb-2" />
        <div class="fw-semibold small">${m.title}</div>
        <div class="text-secondary" style="font-size:0.75rem">${m.year} · ${m.duration} · ${m.rating}</div>
      </a>
    </div>`).join("");

  $("home-movies").innerHTML = MOVIES.map((m) => `
    <div class="col">
      <article class="card h-100 rounded-3 overflow-hidden hover-lift">
        <div class="position-relative">
          <img src="${m.poster}" alt="${m.title}" class="poster-img border-bottom" loading="lazy" />
          <span class="badge bg-white text-dark border position-absolute top-0 start-0 m-2">${m.score}</span>
        </div>
        <div class="card-body d-flex flex-column">
          <div class="d-flex flex-wrap gap-1 mb-2">
            <span class="badge rounded-pill ${m.status === "now-showing" ? "text-bg-dark" : "text-bg-light border"}">${m.badge}</span>
            ${m.imax ? '<span class="badge rounded-pill text-bg-light border">IMAX</span>' : ""}
            <span class="badge rounded-pill text-bg-light border">${m.rating}</span>
          </div>
          <h5 class="card-title fw-bold mb-1">${m.title}</h5>
          <p class="text-secondary small mb-2">${m.year} · Dir. ${m.director} · ${m.duration}</p>
          <p class="text-secondary small mb-3">${m.synopsis}</p>
          <div class="mt-auto d-flex gap-2">
            <a class="btn btn-dark btn-sm" href="${bookUrl(m.id, DAYS[0].key, m.slots[0][0])}">Book Seats</a>
            <a class="btn btn-outline-dark btn-sm" href="showtimes.html?movie=${m.id}">Showtimes</a>
          </div>
        </div>
      </article>
    </div>`).join("");
}

// 4. MOVIES PAGE (3D Flip Cards filtered by Pure CSS :checked Tabs)
if ($("flip-movies")) {
  $("flip-movies").innerHTML = MOVIES.map((m) => `
    <div class="col flip-col" data-status="${m.status}" data-imax="${m.imax}">
      <article class="flip-card" tabindex="0">
        <div class="flip-inner">
          <div class="flip-front card rounded-3 d-flex flex-column">
            <div class="position-relative flex-grow-1 overflow-hidden">
              <img src="${m.poster}" alt="${m.title}" class="w-100 h-100 object-fit-cover" />
              <span class="badge bg-white text-dark border position-absolute top-0 start-0 m-2">${m.score} · ${m.rating}</span>
            </div>
            <div class="p-3 bg-white border-top">
              <div class="d-flex gap-1 mb-1"><span class="badge rounded-pill ${m.status === "now-showing" ? "text-bg-dark" : "text-bg-light border"}">${m.badge}</span>${m.imax ? '<span class="badge rounded-pill text-bg-light border">IMAX</span>' : ""}</div>
              <h5 class="fw-bold mb-0">${m.title}</h5>
              <small class="text-secondary">Hover or tap to flip for details &rarr;</small>
            </div>
          </div>
          <div class="flip-back card border-dark rounded-3 bg-light p-4 d-flex flex-column justify-content-between">
            <div>
              <span class="badge rounded-pill text-bg-dark mb-2">${m.imax ? "IMAX · Dolby Atmos" : m.badge}</span>
              <h5 class="fw-bold">${m.title}</h5>
              <p class="text-secondary small">${m.synopsis}</p>
              <ul class="list-unstyled small text-secondary border-top pt-3 mt-3 d-grid gap-1">
                <li><strong class="text-dark">Release:</strong> ${m.year}</li>
                <li><strong class="text-dark">Director:</strong> ${m.director}</li>
                <li><strong class="text-dark">Genre:</strong> ${m.genre}</li>
                <li><strong class="text-dark">Runtime:</strong> ${m.duration} · ${m.rating}</li>
              </ul>
            </div>
            <div class="d-flex gap-2">
              <a class="btn btn-dark btn-sm" href="${bookUrl(m.id, DAYS[0].key, m.slots[0][0])}">Book Seats</a>
              <a class="btn btn-outline-dark btn-sm" href="showtimes.html?movie=${m.id}">Showtimes</a>
            </div>
          </div>
        </div>
      </article>
    </div>`).join("");

  // Allow tap-to-flip on mobile / iPhone touchscreens (without blocking links)
  $("flip-movies").querySelectorAll(".flip-card").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      const flipped = card.classList.toggle("is-flipped");
      if (!flipped) card.blur();
    });
  });
}

// 5. SHOWTIMES PAGE (Date, Format & Film Filter)
if ($("showtimes-grid")) {
  const urlMovie = new URLSearchParams(location.search).get("movie") || "all";
  const state = { day: DAYS[0].key, format: "All", movie: MOVIES.some((m) => m.id === urlMovie) ? urlMovie : "all" };
  const movieSelect = $("movie-filter");
  MOVIES.forEach((m) => movieSelect.add(new Option(m.title, m.id)));
  movieSelect.value = state.movie;

  function drawShowtimes() {
    renderDays($("day-filters"), state.day, (d) => { state.day = d; drawShowtimes(); });
    $("format-filters").innerHTML = ["All", "Standard", "IMAX", "Dolby Atmos"].map((f) =>
      `<button type="button" class="btn btn-sm rounded-pill ${f === state.format ? "btn-dark" : "btn-outline-secondary bg-white text-dark"}" data-fmt="${f}">${f === "All" ? "All Formats" : f}</button>`
    ).join("");
    $("format-filters").querySelectorAll("button").forEach((b) => b.onclick = () => { state.format = b.dataset.fmt; drawShowtimes(); });

    const dayObj = DAYS.find((d) => d.key === state.day);
    const list = MOVIES.filter((m) => state.movie === "all" || m.id === state.movie)
      .map((m) => ({ m, slots: m.slots.filter((s) => state.format === "All" || s[1] === state.format) }))
      .filter((x) => x.slots.length);

    const count = list.reduce((sum, x) => sum + x.slots.length, 0);
    $("showtimes-count").textContent = `Showing ${list.length} films · ${count} screenings for ${dayObj.full}`;
    $("showtimes-grid").innerHTML = list.length ? list.map(({ m, slots }) => `
      <div class="col">
        <article class="card h-100 p-3 rounded-3 hover-lift">
          <div class="d-flex flex-column flex-sm-row gap-3">
            <img src="${m.poster}" alt="${m.title}" class="poster-img rounded border flex-shrink-0" style="width:115px" />
            <div>
              <div class="d-flex flex-wrap gap-1 mb-2"><span class="badge rounded-pill ${m.status === "now-showing" ? "text-bg-dark" : "text-bg-light border"}">${m.badge}</span><span class="badge rounded-pill text-bg-light border">${m.rating}</span><span class="badge rounded-pill text-bg-light border">${m.duration}</span></div>
              <h5 class="fw-bold mb-1">${m.title}</h5>
              <p class="text-secondary small mb-2">${m.year} · ${m.director} · ${m.score}</p>
              <p class="text-secondary small mb-3">${m.synopsis}</p>
              <div class="d-flex flex-wrap gap-2">
                ${slots.map(([t, fmt]) => `<a class="btn btn-outline-dark btn-sm lh-sm py-1 px-2" href="${bookUrl(m.id, state.day, t)}"><strong class="d-block">${t}</strong><span style="font-size:0.68rem">${fmt}</span></a>`).join("")}
              </div>
            </div>
          </div>
        </article>
      </div>`).join("") : `<div class="col-12"><div class="card p-4 text-center"><h5>No matching screenings</h5><p class="text-secondary mb-0">Try another format or date.</p></div></div>`;
  }

  movieSelect.onchange = () => { state.movie = movieSelect.value; drawShowtimes(); };
  $("reset-filters").onclick = () => { state.day = DAYS[0].key; state.format = "All"; state.movie = movieSelect.value = "all"; drawShowtimes(); };
  drawShowtimes();
}

// 6. BOOKING PAGE (Seat Map, Removable Chips, Live Total & Digital Ticket)
if ($("seat-map")) {
  const p = new URLSearchParams(location.search);
  const startMovie = MOVIES.find((m) => m.id === p.get("movie")) || MOVIES[0];
  const state = {
    movieId: startMovie.id,
    day: (DAYS.find((d) => d.key === p.get("day")) || DAYS[0]).key,
    slotIdx: Math.max(0, startMovie.slots.findIndex((s) => s[0] === p.get("time"))),
    seats: new Map(), addon: 0,
  };
  const movieSelect = $("booking-movie");
  MOVIES.forEach((m) => movieSelect.add(new Option(`${m.title} (${m.year})`, m.id)));
  movieSelect.value = state.movieId;

  const getMovie = () => MOVIES.find((m) => m.id === state.movieId);
  const getSlot = () => getMovie().slots[state.slotIdx] || getMovie().slots[0];

  function updateSummary() {
    const m = getMovie(), [time, fmt, hall] = getSlot(), dayObj = DAYS.find((d) => d.key === state.day);
    const list = [...state.seats.values()].sort((a, b) => a.id.localeCompare(b.id));
    const sub = list.reduce((s, x) => s + x.price, 0), fee = list.length * 1.5;
    const addon = list.length ? state.addon : 0, total = sub + fee + addon;

    $("seat-chips").innerHTML = list.length ? list.map((s) => `
      <span class="badge rounded-pill text-bg-light border d-inline-flex align-items-center gap-2 py-2 px-3">
        Row ${s.row} · Seat ${s.num} · $${s.price}
        <button type="button" class="btn-close" style="font-size:0.55rem" data-rm="${s.id}" aria-label="Remove"></button>
      </span>`).join("") : `<small class="text-secondary">Click any seat on the map to add tickets.</small>`;
    $("seat-chips").querySelectorAll("button").forEach((b) => b.onclick = () => toggleSeat(b.dataset.rm));

    $("sum-sub").textContent = money(sub); $("sum-fee").textContent = money(fee);
    $("sum-addon").textContent = money(addon); $("sum-total").textContent = money(total);
    $("t-movie").textContent = m.title; $("t-format").textContent = `${fmt} · ${m.rating} · ${m.duration}`;
    $("t-date").textContent = dayObj.full; $("t-time").textContent = time; $("t-hall").textContent = hall;
    $("t-seats").textContent = list.length ? list.map((s) => s.id).join(", ") : "Select seats";
    $("t-guest").textContent = $("guest-name").value.trim() || "Guest Attendee";
    $("t-total").textContent = money(total);
  }

  function toggleSeat(id, info) {
    $("seat-msg").textContent = "";
    if (state.seats.has(id)) state.seats.delete(id);
    else if (state.seats.size >= 8) { $("seat-msg").textContent = "Maximum 8 seats per reservation."; return; }
    else if (info) state.seats.set(id, info);
    const btn = $("seat-map").querySelector(`[data-seat="${id}"]`);
    if (btn) btn.classList.toggle("selected", state.seats.has(id));
    updateSummary();
  }

  function renderBooking() {
    state.seats.clear();
    $("t-status").textContent = "PREVIEW"; $("t-ref").textContent = "REF: MONO-PENDING";
    $("print-btn").disabled = true; $("booking-alert").className = "alert d-none mb-0";

    const m = getMovie(), [time] = getSlot();
    renderDays($("booking-days"), state.day, (d) => { state.day = d; renderBooking(); });
    $("b-poster").src = m.poster; $("b-title").textContent = m.title;
    $("b-meta").textContent = `${m.year} · ${m.duration} · ${m.rating} · ${m.genre}`;
    $("b-badges").innerHTML = `<span class="badge rounded-pill text-bg-dark">${m.score}</span><span class="badge rounded-pill text-bg-light border">Dir. ${m.director}</span>`;

    $("booking-slots").innerHTML = m.slots.map(([t, fmt], i) =>
      `<button type="button" class="btn btn-sm lh-sm py-1 px-2 ${i === state.slotIdx ? "btn-dark" : "btn-outline-dark"}" data-i="${i}"><strong class="d-block">${t}</strong><span style="font-size:0.68rem">${fmt}</span></button>`
    ).join("");
    $("booking-slots").querySelectorAll("button").forEach((b) => b.onclick = () => { state.slotIdx = Number(b.dataset.i); renderBooking(); });

    const booked = getBookedSeats(`${m.id}|${state.day}|${time}`);
    $("seat-map").innerHTML = ROWS.map(([r, tier, price]) => {
      let rowHtml = `<span class="text-center text-secondary small fw-bold font-monospace">${r}</span>`;
      for (let n = 1; n <= 8; n++) {
        if (n === 5) rowHtml += `<span></span>`;
        const id = r + n, taken = booked.has(id);
        rowHtml += `<button type="button" class="seat" data-seat="${id}" data-row="${r}" data-num="${n}" data-tier="${tier}" data-price="${price}" ${taken ? "disabled" : ""}>${taken ? "×" : id}</button>`;
      }
      return rowHtml + `<span class="text-center text-secondary small fw-bold font-monospace">${r}</span>`;
    }).join("");

    $("seat-map").querySelectorAll(".seat:not(:disabled)").forEach((b) => b.onclick = () =>
      toggleSeat(b.dataset.seat, { id: b.dataset.seat, row: b.dataset.row, num: b.dataset.num.padStart(2, "0"), price: Number(b.dataset.price) })
    );
    updateSummary();
  }

  movieSelect.onchange = () => { state.movieId = movieSelect.value; state.slotIdx = 0; renderBooking(); };
  $("clear-seats").onclick = renderBooking;
  $("guest-name").oninput = updateSummary;
  $("concession").onchange = (e) => { state.addon = Number(e.target.value); updateSummary(); };
  $("print-btn").onclick = () => window.print();

  $("booking-form").onsubmit = (e) => {
    e.preventDefault();
    const name = $("guest-name").value.trim(), email = $("guest-email").value.trim(), phone = $("guest-phone").value.replace(/\D/g, ""), box = $("booking-alert");
    if (!state.seats.size) { box.className = "alert alert-danger mb-0"; box.textContent = "Please select at least one seat first."; return; }
    if (name.length < 2 || !email.includes("@") || phone.length < 7 || !$("terms").checked) {
      box.className = "alert alert-danger mb-0"; box.textContent = "Please enter valid name, email, phone, and accept the policy."; return;
    }
    const code = "MONO-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    $("t-status").textContent = "CONFIRMED"; $("t-ref").textContent = "REF: " + code; $("print-btn").disabled = false;
    box.className = "alert alert-dark mb-0"; box.textContent = `Booking confirmed (${code}) for ${name}! Your digital ticket is ready.`;
  };
  renderBooking();
}

// 7. CONTACT PAGE (Live Character Counter & Validation)
if ($("contact-form")) {
  const msg = $("contact-message");
  msg.oninput = () => { $("char-count").textContent = `${msg.value.length} / 600`; };
  $("contact-form").onsubmit = (e) => {
    e.preventDefault();
    const name = $("contact-name").value.trim(), email = $("contact-email").value.trim(), topic = $("contact-topic").value, box = $("contact-alert");
    if (name.length < 2 || !email.includes("@") || !topic || msg.value.trim().length < 10) {
      box.className = "alert alert-danger mb-0"; box.textContent = "Please fill all fields (message must be at least 10 characters)."; return;
    }
    box.className = "alert alert-dark mb-0"; box.textContent = `Thank you, ${name}! Your message has been sent to MONO Cinema.`;
    e.target.reset(); $("char-count").textContent = "0 / 600";
  };
}
