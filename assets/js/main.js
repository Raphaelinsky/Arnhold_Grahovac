/* ==========================================================================
   Wirtschaftskanzlei Arnhold Grahovac — Interactive Scripts
   - Native GKV Krankenkassenrechner 2026 (90 Kassen)
   - Interactive WhatsApp & E-Mail Termin-Assistent
   - Navigation, Mobile Menu & Scroll Reveal
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  if (menuToggle && mobileMenu) {
    const closeMenu = () => {
      mobileMenu.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };

    menuToggle.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
        closeMenu();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Active Navigation Link on Scroll & Reveal Animations
     ------------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll('.nav__link[href^="#"]'));
  const observedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if (observedSections.length && 'IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === id);
            });
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.01 }
    );

    observedSections.forEach((sec) => sectionObserver.observe(sec));
  }

  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -60px 0px', threshold: 0.08 }
      );
      revealEls.forEach((el) => revealObserver.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }
  }

  /* ------------------------------------------------------------------------
     3. Native Krankenkassenrechner 2026 (all 90 statutory insurers)
     ------------------------------------------------------------------------ */
  const GKV_KASSEN = [
    { name: 'EY BKK', rate: 1.04 },
    { name: 'KRONES BKK', rate: 1.4 },
    { name: 'BKK EWE', rate: 1.98 },
    { name: 'BKK PwC', rate: 2.08 },
    { name: 'BKK firmus', rate: 2.18 },
    { name: 'BKK Faber-Castell & Partner', rate: 2.18 },
    { name: 'BKK Public', rate: 2.3 },
    { name: 'Südzucker BKK', rate: 2.3 },
    { name: 'BKK Würth', rate: 2.39 },
    { name: 'BKK exklusiv', rate: 2.39 },
    { name: 'BKK SBH', rate: 2.44 },
    { name: 'AOK Rheinland-Pfalz/Saarland', rate: 2.47 },
    { name: 'Koenig & Bauer BKK', rate: 2.48 },
    { name: 'SKD BKK', rate: 2.48 },
    { name: 'AOK Bremen/Bremerhaven', rate: 2.49 },
    { name: 'AOK Hessen', rate: 2.49 },
    { name: 'BKK Freudenberg', rate: 2.49 },
    { name: 'BKK Technoform', rate: 2.49 },
    { name: 'AOK Sachsen-Anhalt', rate: 2.5 },
    { name: 'BKK EVM', rate: 2.5 },
    { name: 'BKK Groz-Beckert', rate: 2.5 },
    { name: 'TUI BKK', rate: 2.5 },
    { name: 'hkk Krankenkasse', rate: 2.59 },
    { name: 'Audi BKK', rate: 2.6 },
    { name: 'Bosch BKK', rate: 2.68 },
    { name: 'AOK Bayern', rate: 2.69 },
    { name: 'TK - Techniker Krankenkasse', rate: 2.69 },
    { name: 'AOK Niedersachsen', rate: 2.7 },
    { name: 'BKK PFAFF', rate: 2.78 },
    { name: 'AOK NordWest', rate: 2.79 },
    { name: 'BKK MTU', rate: 2.8 },
    { name: 'BKK Miele', rate: 2.8 },
    { name: 'WMF BKK', rate: 2.85 },
    { name: 'HEK - Hanseatische Krankenkasse', rate: 2.89 },
    { name: 'BMW BKK', rate: 2.9 },
    { name: 'KARL MAYER BKK', rate: 2.9 },
    { name: 'BERGISCHE KRANKENKASSE', rate: 2.95 },
    { name: 'BKK B. BRAUN | AESCULAP', rate: 2.95 },
    { name: 'AOK Baden-Württemberg', rate: 2.99 },
    { name: 'AOK Rheinland/Hamburg', rate: 2.99 },
    { name: 'BKK Linde', rate: 2.99 },
    { name: 'AOK PLUS', rate: 3.1 },
    { name: 'IKK Brandenburg und Berlin', rate: 3.1 },
    { name: 'BKK VDN', rate: 3.19 },
    { name: 'Bertelsmann BKK', rate: 3.2 },
    { name: 'DAK-Gesundheit', rate: 3.2 },
    { name: 'Mercedes-Benz BKK', rate: 3.2 },
    { name: 'Merck BKK', rate: 3.2 },
    { name: 'SECURVITA Krankenkasse', rate: 3.2 },
    { name: 'Debeka BKK', rate: 3.25 },
    { name: 'IKK Südwest', rate: 3.25 },
    { name: 'BARMER', rate: 3.29 },
    { name: 'Salus BKK', rate: 3.29 },
    { name: 'mhplus Betriebskrankenkasse', rate: 3.29 },
    { name: 'Continentale Betriebskrankenkasse', rate: 3.33 },
    { name: 'BKK Akzo Nobel Bayern', rate: 3.39 },
    { name: 'BKK Werra-Meissner', rate: 3.39 },
    { name: 'IKK gesund plus', rate: 3.39 },
    { name: 'BKK Deutsche Bank AG', rate: 3.4 },
    { name: 'BKK GILDEMEISTER SEIDENSTICKER', rate: 3.4 },
    { name: 'BKK Scheufelen', rate: 3.4 },
    { name: 'IKK classic', rate: 3.4 },
    { name: 'BKK Herkules', rate: 3.48 },
    { name: 'R+V Betriebskrankenkasse', rate: 3.49 },
    { name: 'AOK Nordost', rate: 3.5 },
    { name: 'BKK Salzgitter', rate: 3.5 },
    { name: 'bkk melitta hmr', rate: 3.5 },
    { name: 'mkk - meine krankenkasse', rate: 3.5 },
    { name: 'novitas bkk', rate: 3.6 },
    { name: 'BAHN-BKK', rate: 3.65 },
    { name: 'BIG direkt gesund', rate: 3.69 },
    { name: 'Pronova BKK', rate: 3.7 },
    { name: 'KKH Kaufmännische Krankenkasse', rate: 3.78 },
    { name: 'BKK ProVita', rate: 3.79 },
    { name: 'vivida bkk', rate: 3.79 },
    { name: 'BKK Diakonie', rate: 3.8 },
    { name: 'BKK Rieker.RICOSTA.Weisser', rate: 3.8 },
    { name: 'SBK', rate: 3.8 },
    { name: 'BKK VerbundPlus', rate: 3.89 },
    { name: 'Mobil Krankenkasse', rate: 3.89 },
    { name: 'BKK Pfalz', rate: 3.9 },
    { name: 'BKK Voralb HELLER*INDEX*LEUZE', rate: 3.9 },
    { name: 'Heimat Krankenkasse', rate: 3.9 },
    { name: 'energie-BKK', rate: 3.98 },
    { name: 'BKK Wirtschaft & Finanzen', rate: 3.99 },
    { name: 'VIACTIV Krankenkasse', rate: 4.19 },
    { name: 'BKK MAHLE', rate: 4.2 },
    { name: 'IKK - Die Innovationskasse', rate: 4.3 },
    { name: 'KNAPPSCHAFT', rate: 4.3 },
    { name: 'BKK24', rate: 4.39 }
  ];

  const kasseSelect = document.getElementById('gkvKasse');
  const kasseSearch = document.getElementById('gkvSearch');
  const incomeSlider = document.getElementById('gkvIncome');
  const incomeDisplay = document.getElementById('gkvIncomeDisplay');
  const incomeLabel = document.getElementById('gkvIncomeLabel');
  const resultBox = document.getElementById('gkvResultBox');
  const resultAmount = document.getElementById('gkvResultAmount');
  const resultSub = document.getElementById('gkvResultSub');
  const resultBadge = document.getElementById('gkvInfoBadge');
  const savingsBox = document.getElementById('gkvSavings');
  const statusButtons = Array.from(document.querySelectorAll('[data-gkv-status]'));
  const quickPills = Array.from(document.querySelectorAll('[data-kasse-preset]'));

  if (kasseSelect && incomeSlider && resultBox) {
    let currentStatus = 'angestellt';
    let selectedKasseName = 'AOK Baden-Württemberg';

    const formatRate = (r) => r.toFixed(2).replace('.', ',') + ' %';
    const formatEuro = (val) =>
      val.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
    const formatInt = (val) => val.toLocaleString('de-DE');

    const computeContribution = (status, income, zusatzbeitrag) => {
      const totalRate = (14.6 + zusatzbeitrag) / 100;
      const bbg = 5812.5;
      const minSelfEmployed = 1318.33;

      if (status === 'angestellt') {
        const halfRate = totalRate / 2;
        if (income <= 603) {
          return { amount: 0, badge: 'Minijob (beitragsfrei)' };
        }
        if (income <= 2000) {
          const reducedBase = 195.25 + ((2000 - 195.25) / (2000 - 603)) * (income - 603);
          return { amount: reducedBase * halfRate, badge: 'Übergangsbereich (reduziert)' };
        }
        if (income > bbg) {
          return { amount: bbg * halfRate, badge: 'Höchstbeitrag (BBG)' };
        }
        return { amount: income * halfRate, badge: '' };
      }

      // Selbstständig (voller Beitragssatz)
      if (income <= minSelfEmployed) {
        return { amount: minSelfEmployed * totalRate, badge: 'Mindestbemessungsgrundlage' };
      }
      if (income > bbg) {
        return { amount: bbg * totalRate, badge: 'Höchstbeitrag (BBG)' };
      }
      return { amount: income * totalRate, badge: '' };
    };

    const populateKassen = (filterText = '') => {
      const q = filterText.trim().toLowerCase();
      const filtered = q
        ? GKV_KASSEN.filter((k) => k.name.toLowerCase().includes(q))
        : GKV_KASSEN;

      kasseSelect.innerHTML = '';

      if (!filtered.length) {
        const emptyOpt = document.createElement('option');
        emptyOpt.value = '';
        emptyOpt.textContent = 'Keine passende Krankenkasse gefunden';
        kasseSelect.appendChild(emptyOpt);
        return;
      }

      filtered.forEach((k) => {
        const opt = document.createElement('option');
        opt.value = k.name;
        opt.dataset.rate = String(k.rate);
        opt.textContent = `${k.name} (${formatRate(k.rate)})`;
        if (k.name === selectedKasseName) {
          opt.selected = true;
        }
        kasseSelect.appendChild(opt);
      });

      if (!kasseSelect.value && filtered.length) {
        kasseSelect.selectedIndex = 0;
        selectedKasseName = filtered[0].name;
      }
    };

    const updateCalculator = () => {
      const income = Number(incomeSlider.value);
      incomeDisplay.textContent = `${formatInt(income)} €`;
      incomeLabel.textContent =
        currentStatus === 'angestellt'
          ? 'Monatliches Bruttoeinkommen'
          : 'Gewinn vor Steuern (mtl.)';

      const kasseObj =
        GKV_KASSEN.find((k) => k.name === kasseSelect.value) || GKV_KASSEN[0];
      selectedKasseName = kasseObj.name;

      const { amount, badge } = computeContribution(currentStatus, income, kasseObj.rate);
      const yearly = amount * 12;

      resultAmount.textContent = formatEuro(amount);
      resultSub.textContent = `${kasseObj.name} · Zusatzbeitrag ${formatRate(kasseObj.rate)} · ${formatEuro(yearly)} / Jahr`;
      resultBadge.textContent = badge;

      // Dynamic tier color matching original calculator thresholds
      let tier = 'green';
      if (kasseObj.rate >= 3.3) tier = 'red';
      else if (kasseObj.rate >= 3.0) tier = 'blue';
      resultBox.setAttribute('data-tier', tier);

      // Compare against BKK firmus (2.18%, Preis-Kategoriesieger)
      const benchmarkRate = 2.18;
      const benchmark = computeContribution(currentStatus, income, benchmarkRate).amount;
      const diffYearly = (amount - benchmark) * 12;

      if (diffYearly > 12) {
        savingsBox.innerHTML = `Mit unserem Preis-Sieger <strong>BKK firmus (2,18 %)</strong> sparen Sie bei diesem Einkommen rund <strong>${formatEuro(diffYearly)} pro Jahr</strong>.`;
        savingsBox.hidden = false;
      } else if (kasseObj.rate <= benchmarkRate) {
        savingsBox.innerHTML = `<strong>Top-Beitrag:</strong> Ihre gewählte Kasse gehört bereits zu den günstigsten am Markt. Prüfen Sie im Leistungsvergleich, ob auch die Leistungen passen.`;
        savingsBox.hidden = false;
      } else {
        savingsBox.hidden = true;
      }
    };

    statusButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentStatus = btn.dataset.gkvStatus;
        statusButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        updateCalculator();
      });
    });

    incomeSlider.addEventListener('input', updateCalculator);
    kasseSelect.addEventListener('change', () => {
      selectedKasseName = kasseSelect.value;
      updateCalculator();
    });

    if (kasseSearch) {
      kasseSearch.addEventListener('input', () => {
        populateKassen(kasseSearch.value);
        updateCalculator();
      });
    }

    quickPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const targetName = pill.dataset.kassePreset;
        if (kasseSearch) kasseSearch.value = '';
        selectedKasseName = targetName;
        populateKassen('');
        kasseSelect.value = targetName;
        updateCalculator();
      });
    });

    populateKassen('');
    updateCalculator();
  }

  /* ------------------------------------------------------------------------
     4. Interactive Booking / Contact Composer (WhatsApp & E-Mail)
     ------------------------------------------------------------------------ */
  const bookingOptions = Array.from(document.querySelectorAll('[data-booking-service]'));
  const bookingNote = document.getElementById('bookingNote');
  const waBtn = document.getElementById('bookingWhatsappBtn');
  const mailBtn = document.getElementById('bookingEmailBtn');
  const serviceTriggers = Array.from(document.querySelectorAll('[data-select-service]'));

  if (bookingOptions.length && waBtn && mailBtn) {
    let selectedService = bookingOptions[0].dataset.bookingService;

    const updateLinks = () => {
      const note = bookingNote ? bookingNote.value.trim() : '';
      const lines = [
        'Hallo Wirtschaftskanzlei Arnhold Grahovac,',
        `ich möchte gerne einen Termin anfragen für: ${selectedService}.`
      ];
      if (note) {
        lines.push(`Wunschtermin / Hinweis: ${note}`);
      }
      lines.push('Viele Grüße');

      const message = lines.join('\n');
      const subject = `Terminanfrage: ${selectedService}`;

      waBtn.href = `https://wa.me/4915129056634?text=${encodeURIComponent(message)}`;
      mailBtn.href = `mailto:info@arnhold-grahovac.de?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    };

    const selectServiceByName = (name) => {
      selectedService = name;
      bookingOptions.forEach((opt) => {
        const active = opt.dataset.bookingService === name;
        opt.classList.toggle('is-selected', active);
        opt.setAttribute('aria-pressed', String(active));
      });
      updateLinks();
    };

    bookingOptions.forEach((opt) => {
      opt.addEventListener('click', () => selectServiceByName(opt.dataset.bookingService));
    });

    serviceTriggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const targetService = trigger.dataset.selectService;
        if (targetService) {
          selectServiceByName(targetService);
        }
      });
    });

    if (bookingNote) {
      bookingNote.addEventListener('input', updateLinks);
    }

    updateLinks();
  }
})();
