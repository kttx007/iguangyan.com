/* ==========================================================================
   GUANGYAN J14 Official Product Page Controller
   - Unified EN / 中文 switcher (syncs 7 screens + embedded Fusion V3 widget)
   - 12-SKU Variant Configurator (J14-D / J14-Y / J14-YS × 60/80/100/120 m)
   - Bidirectional sync across S1 Hero CTA, S6 SKU Matrix, and S7 Inline RFQ
   ========================================================================== */
(function () {
  'use strict';

  const SERIES = {
    D: {
      codePrefix: 'J14-D',
      codeSuffix: 'A',
      enPower: '3 × AAA dry cells',
      zhPower: '3 节 AAA 干电池',
      enWifi: 'No Wi-Fi',
      zhWifi: '无 Wi-Fi',
      enDesc: '3 × AAA dry cells · Electronic Tilt · IP54 · −9 to +9 mm Self-Cal',
      zhDesc: '3×AAA 干电池 · 电子倾角 · IP54 · ±9 mm 自校准'
    },
    Y: {
      codePrefix: 'J14-Y',
      codeSuffix: 'A',
      enPower: '1100 mAh Type-C Li-ion',
      zhPower: '1100 mAh Type-C 锂电',
      enWifi: 'No Wi-Fi',
      zhWifi: '无 Wi-Fi',
      enDesc: '1100 mAh Type-C Li-ion (UN38.3/MSDS) · Electronic Tilt · IP54',
      zhDesc: '1100 mAh Type-C 锂电 (UN38.3/MSDS) · 电子倾角 · IP54'
    },
    YS: {
      codePrefix: 'J14-Y',
      codeSuffix: 'AS',
      enPower: '1100 mAh Type-C Li-ion',
      zhPower: '1100 mAh Type-C 锂电',
      enWifi: 'Direct Wi-Fi (KT-J14 / GY-mfdmt)',
      zhWifi: 'Wi-Fi 直连 (KT-J14 / GY-mfdmt)',
      enDesc: '1100 mAh Type-C Li-ion · Electronic Tilt · Direct Wi-Fi App (GY-mfdmt)',
      zhDesc: '1100 mAh Type-C 锂电 · 电子倾角 · Wi-Fi 直连手机 APP (GY-mfdmt)'
    }
  };

  const state = {
    lang: 'en',
    series: 'YS',
    range: '120'
  };

  const $ = (id) => document.getElementById(id);

  function computeSku() {
    const s = SERIES[state.series];
    return `${s.codePrefix}${state.range}${s.codeSuffix}`;
  }

  function renderSkuState() {
    const sku = computeSku();
    const s = SERIES[state.series];
    const isZh = state.lang === 'zh';
    const summaryText = `${state.range} m · ${isZh ? s.zhDesc : s.enDesc}`;

    // 1. S1 Configurator buttons
    document.querySelectorAll('[data-sku-series]').forEach((btn) => {
      const active = btn.dataset.skuSeries === state.series;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    document.querySelectorAll('[data-sku-range]').forEach((btn) => {
      const active = btn.dataset.skuRange === state.range;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    // 2. S1 Live SKU display & Primary CTA text
    if ($('skuActiveCode')) $('skuActiveCode').textContent = sku;
    if ($('skuActiveDesc')) $('skuActiveDesc').textContent = summaryText;
    if ($('heroPrimaryCta')) {
      $('heroPrimaryCta').textContent = isZh
        ? `获取报价 / 拿样 (${sku})`
        : `Request Quote / Sample (${sku})`;
    }

    // 3. S6 Matrix active row highlight
    document.querySelectorAll('.sku-table tbody tr[data-series-row]').forEach((tr) => {
      tr.classList.toggle('active-row', tr.dataset.seriesRow === state.series);
    });

    // 4. S7 Inline RFQ sync
    if ($('rfqSelectedSku')) $('rfqSelectedSku').textContent = sku;
    if ($('rfqSelectedSpec')) $('rfqSelectedSpec').textContent = summaryText;
    if ($('rfqSeries') && $('rfqSeries').value !== state.series) $('rfqSeries').value = state.series;
    if ($('rfqRange') && $('rfqRange').value !== state.range) $('rfqRange').value = state.range;
  }

  function applyPageLanguage(lang) {
    state.lang = lang === 'zh' ? 'zh' : 'en';
    const isZh = state.lang === 'zh';
    document.documentElement.lang = isZh ? 'zh-CN' : 'en';

    document.querySelectorAll('[data-en][data-zh]').forEach((el) => {
      el.textContent = isZh ? el.dataset.zh : el.dataset.en;
    });
    document.querySelectorAll('[data-ph-en][data-ph-zh]').forEach((el) => {
      el.setAttribute('placeholder', isZh ? el.dataset.phZh : el.dataset.phEn);
    });

    const langBtn = $('siteLangToggle');
    if (langBtn) {
      langBtn.textContent = isZh ? 'EN' : '中文';
      langBtn.setAttribute('aria-label', isZh ? 'Switch to English' : '切换为中文');
    }

    renderSkuState();

    // Sync embedded Fusion V3 interactive workbench language
    if (window.__J14_FUSION_API__ && typeof window.__J14_FUSION_API__.setLang === 'function') {
      window.__J14_FUSION_API__.setLang(state.lang);
    }
  }

  function bindSkuControls() {
    document.querySelectorAll('[data-sku-series]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.series = btn.dataset.skuSeries;
        renderSkuState();
      });
    });

    document.querySelectorAll('[data-sku-range]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.range = btn.dataset.skuRange;
        renderSkuState();
      });
    });

    document.querySelectorAll('.sku-table tbody tr[data-series-row]').forEach((tr) => {
      tr.addEventListener('click', () => {
        state.series = tr.dataset.seriesRow;
        renderSkuState();
      });
    });

    if ($('rfqSeries')) {
      $('rfqSeries').addEventListener('change', (e) => {
        state.series = e.target.value;
        renderSkuState();
      });
    }

    if ($('rfqRange')) {
      $('rfqRange').addEventListener('change', (e) => {
        state.range = e.target.value;
        renderSkuState();
      });
    }
  }

  function bindRfqForm() {
    const form = $('rfqForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const sku = computeSku();
      const s = SERIES[state.series];
      const orderTier = $('rfqOrderTier').value;
      const country = ($('rfqCountry').value || 'Not specified').trim();
      const contact = ($('rfqContact').value || 'Not specified').trim();
      const notes = ($('rfqNotes').value || 'Standard inquiry').trim();

      const summary = [
        'GUANGYAN J14 Direct Factory RFQ',
        `Target SKU: ${sku} (${state.range} m · ${s.enPower} · ${s.enWifi})`,
        `Order Tier: ${orderTier}`,
        `Destination Country: ${country}`,
        `Buyer Contact: ${contact}`,
        `OEM / Notes: ${notes}`,
        'Source Page: https://www.iguangyan.com/products/laser-rangefinder/j14-laser-rangefinder'
      ].join('\n');

      $('rfqSummaryPre').textContent = summary;
      const mailSubject = encodeURIComponent(`RFQ: GUANGYAN ${sku} (${orderTier})`);
      const mailBody = encodeURIComponent(summary);
      $('rfqMailto').href = `mailto:liaoanping8@gmail.com?subject=${mailSubject}&body=${mailBody}`;
      $('rfqWhatsapp').href = `https://wa.me/8618922841050?text=${mailBody}`;
      $('rfqOutput').classList.add('show');
    });

    if ($('rfqCopyBtn')) {
      $('rfqCopyBtn').addEventListener('click', () => {
        const text = $('rfqSummaryPre').textContent;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => {
            $('rfqCopyBtn').textContent = state.lang === 'zh' ? '已复制询盘内容' : 'Copied RFQ Summary';
          }).catch(() => {});
        }
      });
    }
  }

  function init() {
    bindSkuControls();
    bindRfqForm();

    const langBtn = $('siteLangToggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        applyPageLanguage(state.lang === 'en' ? 'zh' : 'en');
      });
    }

    applyPageLanguage('en');
  }

  window.__J14_PRODUCT_API__ = {
    getState: () => ({ ...state, sku: computeSku() }),
    setSku: (series, range) => {
      if (SERIES[series]) state.series = series;
      if (['60', '80', '100', '120'].includes(String(range))) state.range = String(range);
      renderSkuState();
    },
    setLang: applyPageLanguage
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
