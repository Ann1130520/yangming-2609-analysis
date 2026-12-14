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
      });
      tab.classList.add('active', 'bg-blue-600', 'text-white');
      tab.classList.remove('text-slate-400');

      panels.forEach(p => {
        if (p.id === `tab-${target}`) {
          p.classList.remove('hidden');
        } else {
          p.classList.add('hidden');
        }
      });
    });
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
    });
  }

  // Persona Advisor Logic
  let latestPrice = 57.0;
  let currentPersona = 'balanced';

  const PERSONA_DATA = {
    conservative: {
      badge: '🛡️ 保守型投資人（安全邊際優先）',
      verdict: '建議：觀望等待，不急著進場',
      verdictColor: 'text-amber-300',
      targetRange: '47 ~ 50 元（歷史最低 0.47x ~ 0.50x 淨值比）',
      position: '單筆不超過總資金 10%',
      summary: '採用最嚴格的會計檢視標準：陽明 2023 年本業虧損（-17 億）、2025Q4 本業再現虧損，且近四季 ROIC 約 5.0%~5.3% 低於 8% 資金成本門檻、無長期定價權護城河。面對 2027 年新船運力增幅（約 9%）高於需求（6.3%）及蘇伊士復航壓力，現價缺乏足夠安全邊際。',
      actions: [
        '• <b>進場條件</b>：耐心等待市場極度恐慌、股價回測近四年最低淨值比區間（<b>47 ~ 50 元</b>）再考慮小額試單。',
        '• <b>為什麼不急</b>：同業長榮三年平均 ROIC（10.0%）與毛利率結構更優；若求穩健配息，勿在景氣收斂期重壓陽明。',
        '• <b>停損紅線</b>：跌破進場成本 8%，或連續兩季營業利益轉負即無條件退場。'
      ]
    },
    balanced: {
      badge: '⚖️ 穩健型投資人（紀律分批配置）',
      verdict: '建議：合理偏低區，採 1/3 × 3 分批布局',
      verdictColor: 'text-blue-400',
      targetRange: '54 ~ 56 元（近四年 P25 淨值比 0.565x 支撐）',
      position: '總倉位上限 20%，嚴格分三批進場',
      summary: '採用 Piotroski 現金流與 CAPM（股權成本 6.4%）均衡標準：陽明負債比僅 27.2%、流動比率高達 472%、營業現金流大於淨利（495.5 億 > 259.7 億），財務極度安全。現價對應 P/B 0.58x 貼近近四年 P25（56 元），ROE（8.4%）亦高於 6.4% 股權成本，具備下檔淨值保護。',
      actions: [
        '• <b>第一批（1/3）</b>：待股價回測 <b>54 ~ 56 元</b>（P25 支撐 / 年線附近）建立基本部位。',
        '• <b>第二批（1/3）</b>：等待外資連續轉買超，或 2027 年 3–4 月美線長約價確認優於預期且站回月線再加碼。',
        '• <b>第三批（1/3）</b>：保留現金作為極端防禦，若遇系統性大跌至 <b>47 ~ 50 元</b> 才動用。'
      ]
    },
    aggressive: {
      badge: '🚀 積極型投資人（波段與高彈性操作）',
      verdict: '建議：低基期估值修復，區間波段操作',
      verdictColor: 'text-emerald-400',
      targetRange: '55 ~ 58 元進場，上看 63 ~ 71 元（中位數至 P75）',
      position: '靈活波段操作，嚴設事件停損',
      summary: '著眼於市場過度悲觀定價與歐洲線高槓桿：陽明帳上現金與金融資產逾 2,260 億（淨現金每股約 46 元），現價等同市場只給本業約 11 元估值。且 2026Q3 單季 EPS 達 5.32 元，證明旺季或運價反彈時，陽明歐洲線現貨彈性為三雄最強。',
      actions: [
        '• <b>波段切入點</b>：<b>55 ~ 58 元</b> 區間分批承接，捕捉農曆年前備貨潮與 SCFI 反彈帶來的估值修復行情。',
        '• <b>獲利了結區</b>：股價反彈至近四年淨值比中位數 <b>63 元（0.64x PB）</b> 先減碼一半，觸及 <b>71 元（P75 / 0.72x PB）</b> 全數獲利了結。',
        '• <b>快速撤退訊號</b>：一旦蘇伊士運河全面復航確認且 SCFI 連續數週走跌，立即執行停損或獲利出清，不戀戰。'
      ]
    }
  };

  function renderPersona(type) {
    currentPersona = type || currentPersona;
    const p = PERSONA_DATA[currentPersona];
    const container = document.getElementById('persona-content');
    if (!container || !p) return;

    container.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div class="lg:col-span-5 bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-2.5">
          <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30 inline-block">${p.badge}</span>
          <div class="text-base font-black ${p.verdictColor}">${p.verdict}</div>
          <div class="space-y-1 pt-1 border-t border-slate-800/80 text-[11px]">
            <div><span class="text-slate-400">目前即時現價：</span><strong class="font-mono text-white">${latestPrice.toFixed(1)} 元</strong> (P/B ${(latestPrice / 99.05).toFixed(2)}x)</div>
            <div><span class="text-slate-400">建議操作區間：</span><strong class="font-mono text-amber-300">${p.targetRange}</strong></div>
            <div><span class="text-slate-400">資金控管建議：</span><strong class="text-cyan-300">${p.position}</strong></div>
          </div>
        </div>
        <div class="lg:col-span-7 bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-2.5">
          <h4 class="font-bold text-white text-xs">📊 專屬評估依據（綜合三版財報數據）</h4>
          <p class="text-slate-300 leading-relaxed">${p.summary}</p>
          <div class="pt-2 border-t border-slate-800/80 space-y-1 text-slate-300 leading-relaxed">
            ${p.actions.map(a => `<p>${a}</p>`).join('')}
          </div>
        </div>
      </div>
    `;
  }

  const personaBtns = document.querySelectorAll('.persona-btn');
  personaBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      personaBtns.forEach(b => {
        b.className = 'persona-btn px-3.5 py-2 rounded-xl text-xs font-bold border border-slate-700 text-slate-300 hover:border-blue-500 transition';
      });
      btn.className = 'persona-btn active px-3.5 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white border border-blue-500 transition';
      renderPersona(btn.getAttribute('data-persona'));
    });
  });

  renderPersona('balanced');

  // Fetch live Yang Ming (2609) quote from CNYES API (CORS enabled)
  async function fetchLiveYangMingQuote() {
    try {
      const res = await fetch('https://ws.api.cnyes.com/ws/api/v1/quote/quotes/TWS:2609:STOCK?column=G');
      const json = await res.json();
      const q = json?.data?.[0];
      if (!q || !q['6']) return;

      const price = parseFloat(q['6']);
      latestPrice = price;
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
      renderPersona(currentPersona);
    } catch (e) {
      console.warn('Live quote fetch failed, using fallback:', e);
    }
  }

  fetchLiveYangMingQuote();
  setInterval(fetchLiveYangMingQuote, 30000);
});
