document.addEventListener('DOMContentLoaded', () => {
  // Tab switching
  const tabs = document.querySelectorAll('.nav-tab');
  const panels = document.querySelectorAll('.tab-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-tab');
      tabs.forEach(t => {
        t.classList.remove('active', 'bg-blue-600', 'text-white');
        t.classList.add('text-slate-400');
        // Fetch live Yang Ming (2609) quote from CNYES API (CORS enabled)
  async function fetchLiveYangMingQuote() {
    try {
      const res = await fetch('https://ws.api.cnyes.com/ws/api/v1/quote/quotes/TWS:2609:STOCK?column=G');
      const json = await res.json();
      const q = json?.data?.[0];
      if (!q || !q['6']) return;

      const price = parseFloat(q['6']);
      const prevClose = parseFloat(q['21'] || price);
      const changePct = prevClose ? (((price - prevClose) / prevClose) * 100).toFixed(2) : '0.00';
      const isUp = price >= prevClose;
      const sign = isUp ? '+' : '';

      const priceEl = document.getElementById('ym-live-price');
      const timeEl = document.getElementById('ym-live-time');
      if (priceEl) {
        priceEl.className = `text-base font-black font-mono ${isUp ? 'text-rose-400' : 'text-emerald-400'}`;
        priceEl.innerHTML = `NT$ ${price.toFixed(1)} <span class="text-[11px] font-normal">(${sign}${changePct}%)</span>`;
      }
      if (timeEl) {
        const now = new Date();
        timeEl.textContent = `(${now.toTimeString().slice(0, 5)} 連線)`;
      }
      document.querySelectorAll('.ym-inline-price').forEach(el => {
        el.textContent = price.toFixed(1);
      });
    } catch (e) {
      console.warn('Live quote fetch failed, using fallback:', e);
    }
  }

  fetchLiveYangMingQuote();
  setInterval(fetchLiveYangMingQuote, 30000);
});
      tab.classList.add('active', 'bg-blue-600', 'text-white');
      tab.classList.remove('text-slate-400');

      panels.forEach(p => {
        if (p.id === `tab-${target}`) {
          p.classList.remove('hidden');
        } else {
          p.classList.add('hidden');
        }
        // Fetch live Yang Ming (2609) quote from CNYES API (CORS enabled)
  async function fetchLiveYangMingQuote() {
    try {
      const res = await fetch('https://ws.api.cnyes.com/ws/api/v1/quote/quotes/TWS:2609:STOCK?column=G');
      const json = await res.json();
      const q = json?.data?.[0];
      if (!q || !q['6']) return;

      const price = parseFloat(q['6']);
      const prevClose = parseFloat(q['21'] || price);
      const changePct = prevClose ? (((price - prevClose) / prevClose) * 100).toFixed(2) : '0.00';
      const isUp = price >= prevClose;
      const sign = isUp ? '+' : '';

      const priceEl = document.getElementById('ym-live-price');
      const timeEl = document.getElementById('ym-live-time');
      if (priceEl) {
        priceEl.className = `text-base font-black font-mono ${isUp ? 'text-rose-400' : 'text-emerald-400'}`;
        priceEl.innerHTML = `NT$ ${price.toFixed(1)} <span class="text-[11px] font-normal">(${sign}${changePct}%)</span>`;
      }
      if (timeEl) {
        const now = new Date();
        timeEl.textContent = `(${now.toTimeString().slice(0, 5)} 連線)`;
      }
      document.querySelectorAll('.ym-inline-price').forEach(el => {
        el.textContent = price.toFixed(1);
      });
    } catch (e) {
      console.warn('Live quote fetch failed, using fallback:', e);
    }
  }

  fetchLiveYangMingQuote();
  setInterval(fetchLiveYangMingQuote, 30000);
});
      // Fetch live Yang Ming (2609) quote from CNYES API (CORS enabled)
  async function fetchLiveYangMingQuote() {
    try {
      const res = await fetch('https://ws.api.cnyes.com/ws/api/v1/quote/quotes/TWS:2609:STOCK?column=G');
      const json = await res.json();
      const q = json?.data?.[0];
      if (!q || !q['6']) return;

      const price = parseFloat(q['6']);
      const prevClose = parseFloat(q['21'] || price);
      const changePct = prevClose ? (((price - prevClose) / prevClose) * 100).toFixed(2) : '0.00';
      const isUp = price >= prevClose;
      const sign = isUp ? '+' : '';

      const priceEl = document.getElementById('ym-live-price');
      const timeEl = document.getElementById('ym-live-time');
      if (priceEl) {
        priceEl.className = `text-base font-black font-mono ${isUp ? 'text-rose-400' : 'text-emerald-400'}`;
        priceEl.innerHTML = `NT$ ${price.toFixed(1)} <span class="text-[11px] font-normal">(${sign}${changePct}%)</span>`;
      }
      if (timeEl) {
        const now = new Date();
        timeEl.textContent = `(${now.toTimeString().slice(0, 5)} 連線)`;
      }
      document.querySelectorAll('.ym-inline-price').forEach(el => {
        el.textContent = price.toFixed(1);
      });
    } catch (e) {
      console.warn('Live quote fetch failed, using fallback:', e);
    }
  }

  fetchLiveYangMingQuote();
  setInterval(fetchLiveYangMingQuote, 30000);
});
    // Fetch live Yang Ming (2609) quote from CNYES API (CORS enabled)
  async function fetchLiveYangMingQuote() {
    try {
      const res = await fetch('https://ws.api.cnyes.com/ws/api/v1/quote/quotes/TWS:2609:STOCK?column=G');
      const json = await res.json();
      const q = json?.data?.[0];
      if (!q || !q['6']) return;

      const price = parseFloat(q['6']);
      const prevClose = parseFloat(q['21'] || price);
      const changePct = prevClose ? (((price - prevClose) / prevClose) * 100).toFixed(2) : '0.00';
      const isUp = price >= prevClose;
      const sign = isUp ? '+' : '';

      const priceEl = document.getElementById('ym-live-price');
      const timeEl = document.getElementById('ym-live-time');
      if (priceEl) {
        priceEl.className = `text-base font-black font-mono ${isUp ? 'text-rose-400' : 'text-emerald-400'}`;
        priceEl.innerHTML = `NT$ ${price.toFixed(1)} <span class="text-[11px] font-normal">(${sign}${changePct}%)</span>`;
      }
      if (timeEl) {
        const now = new Date();
        timeEl.textContent = `(${now.toTimeString().slice(0, 5)} 連線)`;
      }
      document.querySelectorAll('.ym-inline-price').forEach(el => {
        el.textContent = price.toFixed(1);
      });
    } catch (e) {
      console.warn('Live quote fetch failed, using fallback:', e);
    }
  }

  fetchLiveYangMingQuote();
  setInterval(fetchLiveYangMingQuote, 30000);
});

  // Render Yang Ming Revenue Structure Chart
  const ctx = document.getElementById('ymRevenueChart');
  if (ctx && window.Chart) {
    new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['歐洲線 (約 36%)', '美洲線 (約 34%)', '亞洲近洋/其他 (約 30%)'],
        datasets: [{
          data: [36, 34, 30],
          backgroundColor: ['#3b82f6', '#10b981', '#a855f7'],
          borderColor: '#ffffff',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { color: '#334155', font: { size: 11 } }
          }
        }
      }
      // Fetch live Yang Ming (2609) quote from CNYES API (CORS enabled)
  async function fetchLiveYangMingQuote() {
    try {
      const res = await fetch('https://ws.api.cnyes.com/ws/api/v1/quote/quotes/TWS:2609:STOCK?column=G');
      const json = await res.json();
      const q = json?.data?.[0];
      if (!q || !q['6']) return;

      const price = parseFloat(q['6']);
      const prevClose = parseFloat(q['21'] || price);
      const changePct = prevClose ? (((price - prevClose) / prevClose) * 100).toFixed(2) : '0.00';
      const isUp = price >= prevClose;
      const sign = isUp ? '+' : '';

      const priceEl = document.getElementById('ym-live-price');
      const timeEl = document.getElementById('ym-live-time');
      if (priceEl) {
        priceEl.className = `text-base font-black font-mono ${isUp ? 'text-rose-400' : 'text-emerald-400'}`;
        priceEl.innerHTML = `NT$ ${price.toFixed(1)} <span class="text-[11px] font-normal">(${sign}${changePct}%)</span>`;
      }
      if (timeEl) {
        const now = new Date();
        timeEl.textContent = `(${now.toTimeString().slice(0, 5)} 連線)`;
      }
      document.querySelectorAll('.ym-inline-price').forEach(el => {
        el.textContent = price.toFixed(1);
      });
    } catch (e) {
      console.warn('Live quote fetch failed, using fallback:', e);
    }
  }

  fetchLiveYangMingQuote();
  setInterval(fetchLiveYangMingQuote, 30000);
});
  }
  // Fetch live Yang Ming (2609) quote from CNYES API (CORS enabled)
  async function fetchLiveYangMingQuote() {
    try {
      const res = await fetch('https://ws.api.cnyes.com/ws/api/v1/quote/quotes/TWS:2609:STOCK?column=G');
      const json = await res.json();
      const q = json?.data?.[0];
      if (!q || !q['6']) return;

      const price = parseFloat(q['6']);
      const prevClose = parseFloat(q['21'] || price);
      const changePct = prevClose ? (((price - prevClose) / prevClose) * 100).toFixed(2) : '0.00';
      const isUp = price >= prevClose;
      const sign = isUp ? '+' : '';

      const priceEl = document.getElementById('ym-live-price');
      const timeEl = document.getElementById('ym-live-time');
      if (priceEl) {
        priceEl.className = `text-base font-black font-mono ${isUp ? 'text-rose-400' : 'text-emerald-400'}`;
        priceEl.innerHTML = `NT$ ${price.toFixed(1)} <span class="text-[11px] font-normal">(${sign}${changePct}%)</span>`;
      }
      if (timeEl) {
        const now = new Date();
        timeEl.textContent = `(${now.toTimeString().slice(0, 5)} 連線)`;
      }
      document.querySelectorAll('.ym-inline-price').forEach(el => {
        el.textContent = price.toFixed(1);
      });
    } catch (e) {
      console.warn('Live quote fetch failed, using fallback:', e);
    }
  }

  fetchLiveYangMingQuote();
  setInterval(fetchLiveYangMingQuote, 30000);
});
