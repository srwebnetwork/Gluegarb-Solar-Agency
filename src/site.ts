import heroSolarHouseImg from './assets/images/hero_solar_house_1796410008410.jpg';
import serviceResidentialSolarImg from './assets/images/service_residential_solar_1796410008794.jpg';
import serviceCommercialSolarImg from './assets/images/service_commercial_solar_1796410007971.jpg';
import serviceSolarEpcImg from './assets/images/service_solar_epc_1796410008373.jpg';
import serviceSolarBatteryImg from './assets/images/service_solar_battery_1796410009194.jpg';
import aboutSolarFieldImg from './assets/images/about_solar_field_1796410008934.jpg';

interface ProjectDetail {
  id: string;
  title: string;
  category: string;
  location: string;
  year: string;
  capacity: string;
  annualYield: string;
  summary: string;
  equipment: string;
  savingsNote: string;
}

const PROJECT_DETAILS: Record<string, ProjectDetail> = {
  'patia-villa-5kw': {
    id: 'patia-villa-5kw',
    title: 'Patia Courtyard Residence',
    category: 'Residential Solar',
    location: 'Patia, Bhubaneswar, Odisha',
    year: '2025',
    capacity: '5.5 kW On-Grid Rooftop',
    annualYield: '7,920 kWh / year',
    summary:
      'Elevated hot-dip galvanized solar pergola installed above an occupied residential terrace, keeping the roof shaded while exporting surplus daytime units under TPCODL net metering.',
    equipment: '10 × 550Wp Mono-PERC Half-Cut Bifacial Modules · 6 kW String Inverter · IP65 AC/DC Surge Protection',
    savingsNote: 'Reduced monthly TPCODL electricity bill from ₹6,800 to ₹420 fixed meter charge.'
  },
  'mancheswar-factory-120kw': {
    id: 'mancheswar-factory-120kw',
    title: 'Mancheswar Industrial Packaging Unit',
    category: 'Commercial Solar',
    location: 'Mancheswar Industrial Estate, Bhubaneswar',
    year: '2025',
    capacity: '120 kW Shed-Mounted',
    annualYield: '175,200 kWh / year',
    summary:
      'Non-penetrating standing-seam solar array engineered for coastal Odisha cyclone wind loads up to 180 km/h across a 14,000 sq ft manufacturing shed.',
    equipment: '218 × 550Wp Tier-1 Modules · Dual 60 kW 3-Phase Inverters · Automated SCADA Yield Telemetry',
    savingsNote: 'Delivers ₹14.8 Lakh annual daytime energy offset with 3.4-year payback.'
  },
  'khordha-solar-epc-500kw': {
    id: 'khordha-solar-epc-500kw',
    title: 'Khordha Agro-Cold Storage Park',
    category: 'Solar EPC',
    location: 'Khordha, Odisha',
    year: '2024',
    capacity: '500 kW Ground-Mount + Rooftop EPC',
    annualYield: '745,000 kWh / year',
    summary:
      'Turnkey engineering, procurement, and commissioning (EPC) including soil pull-out testing, transformer synchronization, and CEIG electrical inspection clearance.',
    equipment: '908 × 550Wp Bifacial Modules · Central Inverter Skid · Lightning Arrestor & Earthing Grid',
    savingsNote: 'Powers 78% of daytime cold-chain compressor load cleanly.'
  },
  'saheed-nagar-hybrid-10kw': {
    id: 'saheed-nagar-hybrid-10kw',
    title: 'Saheed Nagar Clinic & Diagnostics',
    category: 'Battery Solutions',
    location: 'Saheed Nagar, Bhubaneswar, Odisha',
    year: '2025',
    capacity: '10 kW Solar + 20.4 kWh LFP Battery',
    annualYield: '14,400 kWh / year',
    summary:
      'Zero-transfer-time hybrid solar + Lithium Iron Phosphate (LFP) storage installation ensuring uninterrupted diagnostic imaging and vaccine cold storage during grid outages.',
    equipment: '18 × 555Wp N-Type TOPCon Modules · 10 kW Hybrid Inverter · 4 × 5.1 kWh LiFePO4 Racks',
    savingsNote: 'Eliminated diesel generator fuel spend (~₹19,500/month saved).'
  },
  'puri-resort-45kw': {
    id: 'puri-resort-45kw',
    title: 'Marine Drive Eco-Resort',
    category: 'Commercial Solar',
    location: 'Puri, Odisha',
    year: '2024',
    capacity: '45 kW Marine-Grade Array',
    annualYield: '66,400 kWh / year',
    summary:
      'Salt-mist certified solar installation with marine-anodized aluminum mounting rails and corrosion-resistant stainless fasteners tailored for coastal Puri.',
    equipment: '82 × 550Wp Salt-Mist Certified Modules · 50 kW Inverter · Marine Grade SS316 Hardware',
    savingsNote: 'Offsets 68% of daytime HVAC and hot-water heat pump consumption.'
  },
  'cuttack-residence-3kw': {
    id: 'cuttack-residence-3kw',
    title: 'CDA Sector-9 Family Home',
    category: 'Residential Solar',
    location: 'Cuttack, Odisha',
    year: '2025',
    capacity: '3.3 kW PM Surya Ghar Array',
    annualYield: '4,750 kWh / year',
    summary:
      'Compact 3 kW residential system registered under PM Surya Ghar: Muft Bijli Yojana with direct central subsidy credit and TPCODL bi-directional smart meter.',
    equipment: '6 × 550Wp DCR Approved Modules · 3.3 kW Single-Phase Smart Inverter',
    savingsNote: 'Availed ₹78,000 central subsidy with zero electricity bill for 10 months/year.'
  }
};

interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  location: string;
  initials: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      '“Excellent service and great support! Our TPCODL electricity bill in Patia dropped from ₹6,500 to under ₹450 right from the first billing cycle.”',
    name: 'Rajesh Mohanty',
    role: 'Homeowner · 5.5 kW Rooftop',
    location: 'Bhubaneswar',
    initials: 'RM'
  },
  {
    quote:
      '“Professional team and smooth installation process. Gluegarb Infotech handled every subsidy paper and net-metering approval without any follow-up hassle.”',
    name: 'Priya Panda',
    role: 'Boutique Hotel Owner · 30 kW',
    location: 'Puri',
    initials: 'PP'
  },
  {
    quote:
      '“Switching our Rasulgarh warehouse to Gluegarb solar was the best capital decision we made. Clean wiring, cyclone-safe structure, and real-time app tracking.”',
    name: 'Amitabh Patnaik',
    role: 'Managing Director · 65 kW',
    location: 'Rasulgarh, Bhubaneswar',
    initials: 'AP'
  },
  {
    quote:
      '“Our clinic needed silent backup during summer outages. Their hybrid LFP battery setup switches over seamlessly with zero flicker on lab equipment.”',
    name: 'Dr. Subhashree Das',
    role: 'Diagnostics Director · 10 kW Hybrid',
    location: 'Saheed Nagar',
    initials: 'SD'
  },
  {
    quote:
      '“From structural inspection to commissioning in just 12 days. The PM Surya Ghar ₹78,000 subsidy was credited smoothly into our account.”',
    name: 'Bikram Swain',
    role: 'Homeowner · 3 kW DCR System',
    location: 'Cuttack',
    initials: 'BS'
  },
  {
    quote:
      '“Their EPC engineering team designed our 120 kW shed array with zero roof leaks and detailed SCADA monitoring for daily generation audits.”',
    name: 'Neha Agarwal',
    role: 'Plant Operations Head · 120 kW',
    location: 'Mancheswar',
    initials: 'NA'
  }
];

function initSolarPreloader(): void {
  const preloader = document.querySelector<HTMLElement>('[data-solar-preloader]');
  const replayBtns = document.querySelectorAll<HTMLButtonElement>('[data-replay-preloader]');
  const skipBtn = document.querySelector<HTMLButtonElement>('[data-preloader-skip]');

  if (!preloader) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    preloader.classList.add('is-done');
    return;
  }

  let openTimer: number | undefined;
  let doneTimer: number | undefined;

  const finishPreloader = () => {
    window.clearTimeout(openTimer);
    window.clearTimeout(doneTimer);
    preloader.classList.add('is-opening');
    doneTimer = window.setTimeout(() => {
      preloader.classList.add('is-done');
      document.body.classList.remove('overflow-hidden');
    }, 620);
  };

  const runSequence = () => {
    window.clearTimeout(openTimer);
    window.clearTimeout(doneTimer);
    preloader.style.animation = 'none';
    preloader.classList.remove('is-done', 'is-opening');
    document.body.classList.add('overflow-hidden');

    openTimer = window.setTimeout(() => {
      preloader.classList.add('is-opening');
    }, 850);

    doneTimer = window.setTimeout(() => {
      preloader.classList.add('is-done');
      document.body.classList.remove('overflow-hidden');
    }, 1550);
  };

  runSequence();

  skipBtn?.addEventListener('click', finishPreloader);
  replayBtns.forEach((btn) => btn.addEventListener('click', runSequence));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !preloader.classList.contains('is-done')) {
      finishPreloader();
    }
  });
}

function initMobileMenu(): void {
  const toggleBtn = document.querySelector<HTMLButtonElement>('[data-mobile-menu-toggle]');
  const mobileMenu = document.querySelector<HTMLElement>('[data-mobile-menu]');
  if (!toggleBtn || !mobileMenu) return;

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', String(!isExpanded));
    mobileMenu.classList.toggle('hidden', isExpanded);
  });
}

interface WalkthroughStage {
  step: string;
  title: string;
  subtitle: string;
  highlight: string;
  badge: string;
  image: string;
  metricLabel: string;
  metricValue: string;
}

const WALKTHROUGH_STAGES: WalkthroughStage[] = [
  {
    step: 'STEP 01 / 05',
    title: 'Free Site Visit & 3D Shadow Audit',
    subtitle: 'Our Rasulgarh engineers inspect roof strength, tilt angle, and shading using digital sun-path mapping.',
    highlight: 'Same-Day Layout & Generation Report',
    badge: 'DAY 1 · ZERO SURVEY COST',
    image: heroSolarHouseImg,
    metricLabel: 'Peak Odisha Irradiance',
    metricValue: '5.4 kWh/m²'
  },
  {
    step: 'STEP 02 / 05',
    title: '180 km/h Cyclone-Safe Mounting',
    subtitle: 'Hot-dip galvanized elevated structures anchored with waterproof chemical fasteners & SS316 bolts.',
    highlight: 'Wind-Tunnel Tested for Coastal Odisha',
    badge: 'DAY 2 · STRUCTURAL ERECTION',
    image: serviceResidentialSolarImg,
    metricLabel: 'Wind Load Rating',
    metricValue: '180 km/h'
  },
  {
    step: 'STEP 03 / 05',
    title: 'Bifacial Panels, Inverter & Earthing',
    subtitle: 'Tier-1 Mono-PERC/TOPCon arrays wired through IP65 AC/DC surge protection, smart inverter & 3-pit earthing.',
    highlight: 'Zero Roof Leakage · Clean Conduit Routing',
    badge: 'DAY 3 · PRECISION WIRING',
    image: serviceSolarBatteryImg,
    metricLabel: 'Inverter Efficiency',
    metricValue: '98.6% MPPT'
  },
  {
    step: 'STEP 04 / 05',
    title: 'TPCODL Net Metering & Safety Check',
    subtitle: 'We coordinate complete DISCOM inspection, CEIG clearance, and bi-directional net-meter commissioning.',
    highlight: 'Surplus Units Exported Back to Grid',
    badge: 'DAY 4–5 · DISCOM APPROVAL',
    image: serviceSolarEpcImg,
    metricLabel: 'Grid Export Credit',
    metricValue: '1:1 Unit Offset'
  },
  {
    step: 'STEP 05 / 05',
    title: '₹78,000 Subsidy & 25-Year Savings',
    subtitle: 'PM Surya Ghar central subsidy credited directly to your bank account while monthly bills drop up to 90%.',
    highlight: '24/7 App Telemetry · Gluegarb Care (+91 6370566678)',
    badge: 'GO LIVE · CLEAN ENERGY',
    image: aboutSolarFieldImg,
    metricLabel: 'PM Surya Ghar Grant',
    metricValue: 'Up to ₹78,000'
  }
];

function initOverviewModal(): void {
  const trigger = document.querySelector<HTMLButtonElement>('[data-video-modal-open]');
  const modal = document.querySelector<HTMLElement>('[data-video-modal]');
  const closeBtns = document.querySelectorAll<HTMLButtonElement>('[data-video-modal-close]');
  const canvas = document.querySelector<HTMLCanvasElement>('[data-walkthrough-canvas]');
  const playToggle = document.querySelector<HTMLButtonElement>('[data-video-play-toggle]');
  const playIcon = document.querySelector<HTMLElement>('[data-video-play-icon]');
  const playLabel = document.querySelector<HTMLElement>('[data-video-play-label]');
  const centerPlay = document.querySelector<HTMLButtonElement>('[data-video-center-play]');
  const scrubber = document.querySelector<HTMLInputElement>('[data-video-scrubber]');
  const timeEl = document.querySelector<HTMLElement>('[data-video-time]');
  const restartBtn = document.querySelector<HTMLButtonElement>('[data-video-restart]');
  const chapterBtns = document.querySelectorAll<HTMLButtonElement>('[data-video-chapter]');
  const toQuoteBtn = document.querySelector<HTMLButtonElement>('[data-video-to-quote]');

  if (!trigger || !modal) return;

  const TOTAL_DURATION = 35;
  const STAGE_DURATION = TOTAL_DURATION / WALKTHROUGH_STAGES.length;

  let currentTime = 0;
  let isPlaying = false;
  let rafId: number | undefined;
  let lastTimestamp = 0;

  let stageImages: HTMLImageElement[] = [];

  const ensureStageImages = () => {
    if (stageImages.length > 0) return;
    stageImages = WALKTHROUGH_STAGES.map((stage) => {
      const img = new Image();
      img.referrerPolicy = 'no-referrer';
      img.src = stage.image;
      return img;
    });
  };

  const formatTime = (sec: number): string => {
    const clamped = Math.max(0, Math.min(TOTAL_DURATION, Math.floor(sec)));
    const mins = String(Math.floor(clamped / 60)).padStart(2, '0');
    const rem = String(clamped % 60).padStart(2, '0');
    return `${mins}:${rem}`;
  };

  const drawRoundedRect = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    r: number
  ) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  };

  const wrapCanvasText = (
    ctx: CanvasRenderingContext2D,
    text: string,
    x: number,
    y: number,
    maxWidth: number,
    lineHeight: number
  ) => {
    const words = text.split(' ');
    let line = '';
    let offsetY = y;
    for (let i = 0; i < words.length; i += 1) {
      const testLine = `${line}${words[i]} `;
      if (ctx.measureText(testLine).width > maxWidth && i > 0) {
        ctx.fillText(line.trim(), x, offsetY);
        line = `${words[i]} `;
        offsetY += lineHeight;
      } else {
        line = testLine;
      }
    }
    if (line.trim()) {
      ctx.fillText(line.trim(), x, offsetY);
    }
  };

  const updateControlsUI = () => {
    const stageIdx = Math.min(WALKTHROUGH_STAGES.length - 1, Math.floor(currentTime / STAGE_DURATION));

    if (scrubber) scrubber.value = currentTime.toFixed(1);
    if (timeEl) timeEl.textContent = `${formatTime(currentTime)} / ${formatTime(TOTAL_DURATION)}`;

    if (playIcon) playIcon.innerHTML = isPlaying ? '&#10074;&#10074;' : '&#9654;';
    if (playLabel) playLabel.textContent = isPlaying ? 'Pause' : 'Play';
    if (centerPlay) centerPlay.classList.toggle('hidden', isPlaying);

    chapterBtns.forEach((btn, idx) => {
      const active = idx === stageIdx;
      btn.classList.toggle('border-solar-blue', active);
      btn.classList.toggle('bg-ice', active);
      btn.classList.toggle('border-border-soft', !active);
      btn.classList.toggle('bg-canvas', !active);
    });
  };

  const renderFrame = () => {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;
    const stageIdx = Math.min(WALKTHROUGH_STAGES.length - 1, Math.floor(currentTime / STAGE_DURATION));
    const stageProgress = (currentTime % STAGE_DURATION) / STAGE_DURATION;
    const stage = WALKTHROUGH_STAGES[stageIdx];
    const img = stageImages[stageIdx];

    ctx.clearRect(0, 0, W, H);

    // Background Gradient Base
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, '#061D45');
    bgGrad.addColorStop(1, '#0D3B86');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Ken Burns Slow Zoom Photo Layer
    if (img && img.complete && img.naturalWidth > 0) {
      const zoom = 1 + stageProgress * 0.09;
      const aspectCanvas = W / H;
      const aspectImg = img.naturalWidth / img.naturalHeight;
      let drawW = W * zoom;
      let drawH = H * zoom;
      if (aspectImg > aspectCanvas) {
        drawW = drawH * aspectImg;
      } else {
        drawH = drawW / aspectImg;
      }
      const dx = (W - drawW) / 2 - stageProgress * 18;
      const dy = (H - drawH) / 2;
      ctx.save();
      ctx.globalAlpha = 0.72;
      ctx.drawImage(img, dx, dy, drawW, drawH);
      ctx.restore();
    }

    // Left & Bottom Cinematic Navy Gradient Mask
    const overlayGrad = ctx.createLinearGradient(0, 0, W, 0);
    overlayGrad.addColorStop(0, 'rgba(6, 29, 69, 0.94)');
    overlayGrad.addColorStop(0.55, 'rgba(6, 29, 69, 0.74)');
    overlayGrad.addColorStop(1, 'rgba(6, 29, 69, 0.22)');
    ctx.fillStyle = overlayGrad;
    ctx.fillRect(0, 0, W, H);

    // Animated Sunburst & Energy Particles (Right Side)
    const pulse = 0.75 + Math.sin(currentTime * 3) * 0.25;
    const sunGrad = ctx.createRadialGradient(W - 110, 95, 10, W - 110, 95, 145);
    sunGrad.addColorStop(0, `rgba(253, 224, 71, ${0.55 * pulse})`);
    sunGrad.addColorStop(1, 'rgba(253, 224, 71, 0)');
    ctx.fillStyle = sunGrad;
    ctx.fillRect(W - 260, 0, 260, 260);

    // Animated Flowing Energy Nodes
    for (let i = 0; i < 6; i += 1) {
      const flowT = ((currentTime * 0.65 + i * 0.16) % 1);
      const px = 540 + flowT * 360;
      const py = 365 - Math.sin(flowT * Math.PI) * 55;
      ctx.beginPath();
      ctx.arc(px, py, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 === 0 ? '#FACC15' : '#4ADE80';
      ctx.fill();
    }

    // Top Brand Header Bar
    const brandLabel = `●  GLUEGARB INFOTECH · ${stage.step}`;
    ctx.font = '700 13px "IBM Plex Mono", monospace';
    const brandPillW = Math.ceil(ctx.measureText(brandLabel).width) + 32;
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    drawRoundedRect(ctx, 42, 32, brandPillW, 32, 16);
    ctx.fill();
    ctx.fillStyle = '#FACC15';
    ctx.fillText(brandLabel, 58, 53);

    // Stage Badge Pill
    ctx.font = '700 12px "IBM Plex Mono", monospace';
    const badgeW = Math.ceil(ctx.measureText(stage.badge).width) + 28;
    ctx.fillStyle = 'rgba(46, 139, 34, 0.92)';
    drawRoundedRect(ctx, 42, 92, badgeW, 30, 8);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(stage.badge, 56, 112);

    // Main Scene Title
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 38px "Plus Jakarta Sans", sans-serif';
    wrapCanvasText(ctx, stage.title, 42, 174, 490, 46);

    // Subtitle Description
    ctx.fillStyle = 'rgba(226, 238, 255, 0.94)';
    ctx.font = '500 19px "DM Sans", sans-serif';
    wrapCanvasText(ctx, stage.subtitle, 42, 286, 480, 28);

    // Highlight Banner Chip
    const highlightLabel = `✓  ${stage.highlight}`;
    ctx.font = '700 15px "DM Sans", sans-serif';
    const highlightW = Math.min(540, Math.ceil(ctx.measureText(highlightLabel).width) + 34);
    ctx.fillStyle = 'rgba(250, 204, 21, 0.16)';
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.7)';
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, 42, 368, highlightW, 42, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FDE047';
    ctx.fillText(highlightLabel, 58, 395);

    // Right Telemetry Metric Card
    ctx.fillStyle = 'rgba(6, 29, 69, 0.84)';
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, W - 265, H - 154, 223, 98, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#93C5FD';
    ctx.font = '600 12px "IBM Plex Mono", monospace';
    ctx.fillText(stage.metricLabel.toUpperCase(), W - 245, H - 122);

    ctx.fillStyle = '#4ADE80';
    ctx.font = '800 28px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(stage.metricValue, W - 245, H - 82);

    // Animated Scene Progress Segment Bar along bottom
    for (let s = 0; s < WALKTHROUGH_STAGES.length; s += 1) {
      const segW = (W - 84 - (WALKTHROUGH_STAGES.length - 1) * 8) / WALKTHROUGH_STAGES.length;
      const sx = 42 + s * (segW + 8);
      const sy = H - 28;
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      drawRoundedRect(ctx, sx, sy, segW, 5, 2.5);
      ctx.fill();

      let fillRatio = 0;
      if (s < stageIdx) fillRatio = 1;
      else if (s === stageIdx) fillRatio = stageProgress;

      if (fillRatio > 0) {
        ctx.fillStyle = '#FACC15';
        drawRoundedRect(ctx, sx, sy, segW * fillRatio, 5, 2.5);
        ctx.fill();
      }
    }
  };

  const tick = (timestamp: number) => {
    if (!isPlaying) return;
    if (!lastTimestamp) lastTimestamp = timestamp;
    const delta = (timestamp - lastTimestamp) / 1000;
    lastTimestamp = timestamp;
    currentTime += delta;
    if (currentTime >= TOTAL_DURATION) {
      currentTime = 0;
    }
    renderFrame();
    updateControlsUI();
    rafId = window.requestAnimationFrame(tick);
  };

  const startPlayback = () => {
    if (isPlaying) return;
    isPlaying = true;
    lastTimestamp = 0;
    updateControlsUI();
    rafId = window.requestAnimationFrame(tick);
  };

  const pausePlayback = () => {
    isPlaying = false;
    if (rafId) window.cancelAnimationFrame(rafId);
    renderFrame();
    updateControlsUI();
  };

  const closeModal = () => {
    pausePlayback();
    modal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
  };

  trigger.addEventListener('click', () => {
    ensureStageImages();
    modal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
    currentTime = 0;
    renderFrame();
    startPlayback();
  });

  playToggle?.addEventListener('click', () => {
    if (isPlaying) pausePlayback();
    else startPlayback();
  });

  centerPlay?.addEventListener('click', startPlayback);
  canvas?.addEventListener('click', () => {
    if (isPlaying) pausePlayback();
    else startPlayback();
  });

  restartBtn?.addEventListener('click', () => {
    currentTime = 0;
    renderFrame();
    startPlayback();
  });

  scrubber?.addEventListener('input', () => {
    currentTime = Number(scrubber.value);
    renderFrame();
    updateControlsUI();
  });

  chapterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.videoChapter ?? '0');
      currentTime = idx * STAGE_DURATION + 0.05;
      renderFrame();
      updateControlsUI();
      startPlayback();
    });
  });

  toQuoteBtn?.addEventListener('click', () => {
    closeModal();
    const quoteTrigger = document.querySelector<HTMLElement>('[data-open-quote-modal]');
    quoteTrigger?.click();
  });

  closeBtns.forEach((btn) => btn.addEventListener('click', closeModal));
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeModal();
    }
  });
}

function initTestimonials(): void {
  const container = document.querySelector<HTMLElement>('[data-testimonial-grid]');
  const prevBtn = document.querySelector<HTMLButtonElement>('[data-testimonial-prev]');
  const nextBtn = document.querySelector<HTMLButtonElement>('[data-testimonial-next]');
  if (!container || !prevBtn || !nextBtn) return;

  let offset = 0;

  const render = () => {
    const cards: string[] = [];
    for (let i = 0; i < 3; i += 1) {
      const item = TESTIMONIALS[(offset + i) % TESTIMONIALS.length];
      cards.push(`
        <article class="bg-surface border border-border-soft rounded-xl p-6 shadow-xs flex flex-col justify-between gap-5">
          <div class="flex items-start gap-4">
            <div class="w-12 h-12 rounded-full bg-navy text-white font-display font-semibold text-sm flex items-center justify-center shrink-0">
              ${item.initials}
            </div>
            <p class="text-sm leading-relaxed text-ink italic">${item.quote}</p>
          </div>
          <div class="pl-16">
            <p class="text-sm font-semibold text-ink">— ${item.name}</p>
            <p class="text-xs text-solar-blue mt-0.5">${item.role} · ${item.location}</p>
          </div>
        </article>
      `);
    }
    container.innerHTML = cards.join('');
  };

  prevBtn.addEventListener('click', () => {
    offset = (offset - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
    render();
  });

  nextBtn.addEventListener('click', () => {
    offset = (offset + 1) % TESTIMONIALS.length;
    render();
  });

  render();
}

function initSolarCalculator(): void {
  const billInput = document.querySelector<HTMLInputElement>('[data-calc-bill]');
  const billValueLabel = document.querySelector<HTMLElement>('[data-calc-bill-display]');
  const typeInputs = document.querySelectorAll<HTMLInputElement>('input[name="calc-type"]');
  const kwOut = document.querySelector<HTMLElement>('[data-calc-kw]');
  const savingsOut = document.querySelector<HTMLElement>('[data-calc-savings]');
  const areaOut = document.querySelector<HTMLElement>('[data-calc-area]');
  const subsidyOut = document.querySelector<HTMLElement>('[data-calc-subsidy]');

  if (!billInput || !kwOut || !savingsOut || !areaOut || !subsidyOut) return;

  const recalculate = () => {
    const monthlyBill = Number(billInput.value || 4500);
    const selectedType =
      Array.from(typeInputs).find((input) => input.checked)?.value ?? 'residential';

    if (billValueLabel) {
      billValueLabel.textContent = `₹${monthlyBill.toLocaleString('en-IN')}`;
    }

    // Average Odisha tariff estimate: ~₹6.2/unit residential, ~₹8.0/unit commercial
    const tariff = selectedType === 'commercial' ? 8.0 : 6.2;
    const monthlyUnits = monthlyBill / tariff;
    // 1 kW produces ~120 units/month in Bhubaneswar irradiance
    const rawKw = Math.max(1, Math.ceil(monthlyUnits / 120));
    const recommendedKw = selectedType === 'commercial' ? Math.max(5, rawKw) : Math.min(10, rawKw);

    const annualSavings = Math.round(recommendedKw * 1440 * tariff);
    const roofArea = recommendedKw * 90;

    let subsidyText = '30% Accelerated Depreciation';
    if (selectedType === 'residential') {
      const subsidy =
        recommendedKw === 1 ? 30000 : recommendedKw === 2 ? 60000 : 78000;
      subsidyText = `₹${subsidy.toLocaleString('en-IN')} (PM Surya Ghar)`;
    }

    kwOut.textContent = `${recommendedKw} kW`;
    savingsOut.textContent = `₹${annualSavings.toLocaleString('en-IN')} / yr`;
    areaOut.textContent = `${roofArea.toLocaleString('en-IN')} sq ft`;
    subsidyOut.textContent = subsidyText;
  };

  billInput.addEventListener('input', recalculate);
  typeInputs.forEach((input) => input.addEventListener('change', recalculate));
  recalculate();
}

function initProjectFilters(): void {
  const filterButtons = document.querySelectorAll<HTMLButtonElement>('[data-filter-btn]');
  const projectCards = document.querySelectorAll<HTMLElement>('[data-project-card]');
  const countLabel = document.querySelector<HTMLElement>('[data-project-count]');

  if (filterButtons.length === 0 || projectCards.length === 0) return;

  const setFilter = (category: string) => {
    let visibleCount = 0;

    filterButtons.forEach((btn) => {
      const isActive = btn.dataset.filterBtn === category;
      btn.setAttribute('aria-pressed', String(isActive));
      if (isActive) {
        btn.classList.add('bg-navy', 'text-white');
        btn.classList.remove('bg-surface', 'text-ink-muted', 'hover:text-ink');
      } else {
        btn.classList.remove('bg-navy', 'text-white');
        btn.classList.add('bg-surface', 'text-ink-muted', 'hover:text-ink');
      }
    });

    projectCards.forEach((card) => {
      const cardCategory = card.dataset.category ?? '';
      const matches = category === 'all' || cardCategory === category;
      card.classList.toggle('hidden', !matches);
      if (matches) visibleCount += 1;
    });

    if (countLabel) {
      countLabel.textContent = `${visibleCount} ${visibleCount === 1 ? 'installation' : 'installations'} shown`;
    }
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      setFilter(btn.dataset.filterBtn ?? 'all');
    });
  });
}

function initProjectDrawer(): void {
  const triggers = document.querySelectorAll<HTMLButtonElement>('[data-project-trigger]');
  const drawer = document.querySelector<HTMLElement>('[data-project-drawer]');
  const closeBtns = document.querySelectorAll<HTMLButtonElement>('[data-drawer-close]');

  if (!drawer || triggers.length === 0) return;

  const titleEl = drawer.querySelector<HTMLElement>('[data-drawer-title]');
  const metaEl = drawer.querySelector<HTMLElement>('[data-drawer-meta]');
  const summaryEl = drawer.querySelector<HTMLElement>('[data-drawer-summary]');
  const equipEl = drawer.querySelector<HTMLElement>('[data-drawer-equipment]');
  const yieldEl = drawer.querySelector<HTMLElement>('[data-drawer-yield]');
  const savingsEl = drawer.querySelector<HTMLElement>('[data-drawer-savings]');

  const closeDrawer = () => {
    drawer.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
  };

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const projectId = btn.dataset.projectTrigger ?? '';
      const detail = PROJECT_DETAILS[projectId];
      if (!detail) return;

      if (titleEl) titleEl.textContent = detail.title;
      if (metaEl) metaEl.textContent = `${detail.category} · ${detail.location} · ${detail.capacity}`;
      if (summaryEl) summaryEl.textContent = detail.summary;
      if (equipEl) equipEl.textContent = detail.equipment;
      if (yieldEl) yieldEl.textContent = detail.annualYield;
      if (savingsEl) savingsEl.textContent = detail.savingsNote;

      drawer.classList.remove('hidden');
      document.body.classList.add('overflow-hidden');
    });
  });

  closeBtns.forEach((btn) => btn.addEventListener('click', closeDrawer));
  drawer.addEventListener('click', (event) => {
    if (event.target === drawer) closeDrawer();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !drawer.classList.contains('hidden')) {
      closeDrawer();
    }
  });
}

function initFaqAccordion(): void {
  const faqTriggers = document.querySelectorAll<HTMLButtonElement>('[data-faq-trigger]');
  if (faqTriggers.length === 0) return;

  faqTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const panelId = btn.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;

      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!isExpanded));
      panel.classList.toggle('hidden', isExpanded);

      const icon = btn.querySelector<HTMLElement>('[data-faq-icon]');
      if (icon) {
        icon.textContent = isExpanded ? '+' : '−';
      }
    });
  });
}

function initContactForm(): void {
  const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
  if (!form) return;

  const errorBox = form.querySelector<HTMLElement>('[data-form-error]');
  const successPanel = document.querySelector<HTMLElement>('[data-form-success]');
  const resetBtn = document.querySelector<HTMLButtonElement>('[data-form-reset]');
  const summaryName = document.querySelector<HTMLElement>('[data-confirm-name]');
  const summaryPhone = document.querySelector<HTMLElement>('[data-confirm-phone]');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);

    const name = String(data.get('name') ?? '').trim();
    const phone = String(data.get('phone') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const serviceType = String(data.get('serviceType') ?? '').trim();

    const phoneDigits = phone.replace(/\D/g, '');
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || phoneDigits.length < 10 || !emailValid || !serviceType) {
      if (errorBox) {
        errorBox.textContent = !name
          ? 'Please enter your full name.'
          : phoneDigits.length < 10
            ? 'Please enter a valid 10-digit mobile number.'
            : !emailValid
              ? 'Please enter a valid email address.'
              : 'Please select a solar solution category.';
        errorBox.classList.remove('hidden');
      }
      return;
    }

    if (errorBox) errorBox.classList.add('hidden');
    if (summaryName) summaryName.textContent = name;
    if (summaryPhone) summaryPhone.textContent = phone;

    form.classList.add('hidden');
    successPanel?.classList.remove('hidden');
  });

  resetBtn?.addEventListener('click', () => {
    form.reset();
    successPanel?.classList.add('hidden');
    form.classList.remove('hidden');
  });
}

function initImageFallbacks(): void {
  const images = document.querySelectorAll<HTMLImageElement>('img[data-fallback-img]');
  images.forEach((img) => {
    const handleError = () => {
      img.classList.add('hidden');
      const fallback = img.parentElement?.querySelector<HTMLElement>('[data-fallback-box]');
      if (fallback) {
        fallback.classList.remove('hidden');
        fallback.classList.add('flex');
      }
    };

    if (img.complete && img.naturalWidth === 0) {
      handleError();
    } else {
      img.addEventListener('error', handleError);
    }
  });
}

interface HeroSlide {
  image: string;
  alt: string;
  headlineHtml: string;
  subtitle: string;
  skyNote: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    image: heroSolarHouseImg,
    alt: 'Modern solar-powered home bathed in sunshine with rooftop photovoltaic arrays',
    headlineHtml: 'Switch to<br /><span class="text-[#FDE047]">Solar</span> <span class="lg:whitespace-nowrap">Power Today!</span>',
    subtitle: 'Save Electricity Bills, Protect the Planet, and Power Your Tomorrow.',
    skyNote: '<span class="text-[#FDE047]">Bright Future</span><br /><span class="text-white">with Solar <span class="text-[#86EFAC]">Energy</span></span>'
  },
  {
    image: serviceCommercialSolarImg,
    alt: 'Commercial building powered by clean rooftop solar array',
    headlineHtml: 'Power Business<br />with <span class="text-[#FDE047]">Clean Solar</span>',
    subtitle: 'Cut daytime commercial electricity costs across Odisha with 3.5-year payback.',
    skyNote: '<span class="text-[#FDE047]">Smart Commercial</span><br /><span class="text-white">Solar <span class="text-[#86EFAC]">Returns</span></span>'
  },
  {
    image: serviceSolarEpcImg,
    alt: 'Turnkey solar EPC installation across green landscape',
    headlineHtml: 'Reliable <span class="text-[#FDE047]">EPC</span> &amp;<br />Battery Storage',
    subtitle: 'Turnkey solar engineering, cyclone-safe frames, and 24/7 LFP backup power.',
    skyNote: '<span class="text-[#FDE047]">Engineered for</span><br /><span class="text-white">Odisha <span class="text-[#86EFAC]">Climate</span></span>'
  }
];

function initHeroSlider(): void {
  const slider = document.querySelector<HTMLElement>('[data-hero-slider]');
  if (!slider) return;

  const imgEl = slider.querySelector<HTMLImageElement>('[data-hero-slide-img]');
  const mobileImgEl = slider.querySelector<HTMLImageElement>('[data-hero-slide-img-mobile]');
  const headlineEl = slider.querySelector<HTMLElement>('[data-hero-slide-headline]');
  const subtitleEl = slider.querySelector<HTMLElement>('[data-hero-slide-subtitle]');
  const skyNoteEl = slider.querySelector<HTMLElement>('[data-hero-slide-skynote]');
  const prevBtn = slider.querySelector<HTMLButtonElement>('[data-hero-prev]');
  const nextBtn = slider.querySelector<HTMLButtonElement>('[data-hero-next]');
  const dots = slider.querySelectorAll<HTMLButtonElement>('[data-hero-dot]');

  let current = 0;
  let timer: number | undefined;

  const renderSlide = (index: number) => {
    current = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
    const slide = HERO_SLIDES[current];

    if (imgEl) {
      imgEl.src = slide.image;
      imgEl.alt = slide.alt;
    }
    if (mobileImgEl) {
      mobileImgEl.src = slide.image;
      mobileImgEl.alt = slide.alt;
    }
    if (headlineEl) headlineEl.innerHTML = slide.headlineHtml;
    if (subtitleEl) subtitleEl.textContent = slide.subtitle;
    if (skyNoteEl) skyNoteEl.innerHTML = slide.skyNote;

    dots.forEach((dot, idx) => {
      const active = idx === current;
      dot.setAttribute('aria-current', active ? 'true' : 'false');
      dot.classList.toggle('bg-solar-amber', active);
      dot.classList.toggle('w-6', active);
      dot.classList.toggle('bg-white/50', !active);
      dot.classList.toggle('w-2.5', !active);
    });
  };

  const resetAutoplay = () => {
    window.clearInterval(timer);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      timer = window.setInterval(() => renderSlide(current + 1), 6500);
    }
  };

  prevBtn?.addEventListener('click', () => {
    renderSlide(current - 1);
    resetAutoplay();
  });

  nextBtn?.addEventListener('click', () => {
    renderSlide(current + 1);
    resetAutoplay();
  });

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      renderSlide(idx);
      resetAutoplay();
    });
  });

  resetAutoplay();
}

function initQuotePopupModal(): void {
  const triggers = document.querySelectorAll<HTMLElement>('[data-open-quote-modal]');
  if (triggers.length === 0) return;

  const modal = document.createElement('div');
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'quote-popup-title');
  modal.className =
    'hidden fixed inset-0 z-50 bg-navy-deep/75 backdrop-blur-xs flex items-center justify-center p-4';

  modal.innerHTML = `
    <div class="bg-surface border border-border-soft rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative">
      <div class="flex items-start justify-between gap-4 pb-4 border-b border-border-soft">
        <div>
          <p class="text-xs font-mono text-eco-green font-semibold">Gluegarb Infotech · Odisha</p>
          <h2 id="quote-popup-title" class="font-display text-xl sm:text-2xl font-bold text-navy mt-1">
            Get Your Free Solar Quote
          </h2>
        </div>
        <button
          type="button"
          data-quote-close
          aria-label="Close quote form"
          class="px-3 py-1.5 text-xs font-semibold text-navy border border-border-soft rounded-lg hover:bg-ice transition-colors"
        >
          Close
        </button>
      </div>

      <form data-popup-quote-form novalidate class="pt-5 space-y-4">
        <div
          data-popup-error
          role="alert"
          class="hidden p-3 text-xs sm:text-sm text-red-800 bg-red-50 border border-red-200 rounded-xl"
        ></div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label for="popup-name" class="block text-xs font-semibold text-navy mb-1">Full Name *</label>
            <input
              id="popup-name"
              name="name"
              type="text"
              required
              placeholder="Your name"
              class="w-full px-3.5 py-2 text-sm bg-canvas border border-border-soft rounded-xl focus:border-solar-blue focus:outline-hidden"
            />
          </div>
          <div>
            <label for="popup-phone" class="block text-xs font-semibold text-navy mb-1">Mobile Number *</label>
            <input
              id="popup-phone"
              name="phone"
              type="tel"
              required
              placeholder="10-digit number"
              class="w-full px-3.5 py-2 text-sm bg-canvas border border-border-soft rounded-xl focus:border-solar-blue focus:outline-hidden"
            />
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label for="popup-email" class="block text-xs font-semibold text-navy mb-1">Email Address *</label>
            <input
              id="popup-email"
              name="email"
              type="email"
              required
              placeholder="you@example.com"
              class="w-full px-3.5 py-2 text-sm bg-canvas border border-border-soft rounded-xl focus:border-solar-blue focus:outline-hidden"
            />
          </div>
          <div>
            <label for="popup-service" class="block text-xs font-semibold text-navy mb-1">Solar Solution *</label>
            <select
              id="popup-service"
              name="serviceType"
              required
              class="w-full px-3.5 py-2 text-sm bg-canvas border border-border-soft rounded-xl focus:border-solar-blue focus:outline-hidden"
            >
              <option value="">Select solution</option>
              <option value="Residential Solar">Residential Solar (1–10 kW)</option>
              <option value="Commercial Solar">Commercial Solar (15–250 kW)</option>
              <option value="Solar EPC">Turnkey Solar EPC</option>
              <option value="Battery Solutions">Solar + LFP Battery</option>
            </select>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label for="popup-city" class="block text-xs font-semibold text-navy mb-1">City / Locality</label>
            <input
              id="popup-city"
              name="city"
              type="text"
              placeholder="e.g., Rasulgarh, Bhubaneswar"
              class="w-full px-3.5 py-2 text-sm bg-canvas border border-border-soft rounded-xl focus:border-solar-blue focus:outline-hidden"
            />
          </div>
          <div>
            <label for="popup-bill" class="block text-xs font-semibold text-navy mb-1">Monthly Bill (₹)</label>
            <input
              id="popup-bill"
              name="bill"
              type="text"
              placeholder="e.g., ₹4,500"
              class="w-full px-3.5 py-2 text-sm bg-canvas border border-border-soft rounded-xl focus:border-solar-blue focus:outline-hidden"
            />
          </div>
        </div>

        <div class="pt-2 flex items-center justify-between gap-4">
          <span class="text-xs text-ink-muted tabular-nums">Call: +91 6370566678</span>
          <button
            type="submit"
            class="px-6 py-2.5 text-sm font-bold text-white bg-eco-green hover:bg-eco-green-dark rounded-full transition-colors whitespace-nowrap"
          >
            Submit Quote Request &rarr;
          </button>
        </div>
      </form>

      <div data-popup-success class="hidden py-6 space-y-3">
        <p class="text-xs font-mono text-eco-green font-semibold">Quote Request Received</p>
        <h3 class="font-display text-xl font-bold text-navy">
          Thank you, <span data-popup-confirm-name></span>!
        </h3>
        <p class="text-sm text-ink-muted leading-relaxed">
          Our Rasulgarh engineering desk will contact you on <span data-popup-confirm-phone class="font-bold text-navy tabular-nums"></span> within 24 hours with a customized solar quotation &amp; PM Surya Ghar subsidy estimate.
        </p>
        <div class="pt-2 flex justify-end gap-3">
          <button
            type="button"
            data-popup-reset
            class="px-4 py-2 text-xs font-semibold text-navy border border-border-soft rounded-full hover:bg-ice"
          >
            New Request
          </button>
          <button
            type="button"
            data-quote-close
            class="px-5 py-2 text-xs font-semibold text-white bg-navy rounded-full hover:bg-solar-blue"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  const form = modal.querySelector<HTMLFormElement>('[data-popup-quote-form]');
  const errorBox = modal.querySelector<HTMLElement>('[data-popup-error]');
  const successBox = modal.querySelector<HTMLElement>('[data-popup-success]');
  const confirmName = modal.querySelector<HTMLElement>('[data-popup-confirm-name]');
  const confirmPhone = modal.querySelector<HTMLElement>('[data-popup-confirm-phone]');
  const resetBtn = modal.querySelector<HTMLButtonElement>('[data-popup-reset]');
  const closeBtns = modal.querySelectorAll<HTMLButtonElement>('[data-quote-close]');

  const openModal = () => {
    modal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
  };

  const closeModal = () => {
    modal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
  };

  triggers.forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.preventDefault();
      openModal();
    });
  });

  closeBtns.forEach((btn) => btn.addEventListener('click', closeModal));
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeModal();
    }
  });

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const phone = String(data.get('phone') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const serviceType = String(data.get('serviceType') ?? '').trim();

    const phoneDigits = phone.replace(/\D/g, '');
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || phoneDigits.length < 10 || !emailValid || !serviceType) {
      if (errorBox) {
        errorBox.textContent = !name
          ? 'Please enter your full name.'
          : phoneDigits.length < 10
            ? 'Please enter a valid 10-digit mobile number.'
            : !emailValid
              ? 'Please enter a valid email address.'
              : 'Please select a solar solution.';
        errorBox.classList.remove('hidden');
      }
      return;
    }

    if (errorBox) errorBox.classList.add('hidden');
    if (confirmName) confirmName.textContent = name;
    if (confirmPhone) confirmPhone.textContent = phone;
    form.classList.add('hidden');
    successBox?.classList.remove('hidden');
  });

  resetBtn?.addEventListener('click', () => {
    form?.reset();
    successBox?.classList.add('hidden');
    form?.classList.remove('hidden');
  });
}

function initBackToTop(): void {
  if (document.querySelector('[data-back-to-top]')) return;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.setAttribute('data-back-to-top', '');
  btn.setAttribute('aria-label', 'Back to top');
  btn.className =
    'fixed right-0 bottom-7 z-40 flex items-center gap-2 pl-2.5 pr-3.5 py-2 rounded-l-full bg-navy-deep/92 backdrop-blur-md text-white border border-r-0 border-white/20 shadow-[0_10px_28px_rgba(6,29,69,0.34)] hover:bg-solar-blue hover:pr-4.5 transition-all duration-300 translate-x-full opacity-0 pointer-events-none cursor-pointer group';

  const radius = 14;
  const circumference = 2 * Math.PI * radius;

  btn.innerHTML = `
    <span class="relative w-8 h-8 flex items-center justify-center shrink-0">
      <svg class="w-8 h-8 -rotate-90" viewBox="0 0 36 36" aria-hidden="true">
        <circle
          cx="18"
          cy="18"
          r="${radius}"
          fill="none"
          stroke="rgba(255,255,255,0.2)"
          stroke-width="2.5"
        ></circle>
        <circle
          data-scroll-ring
          cx="18"
          cy="18"
          r="${radius}"
          fill="none"
          stroke="#FACC15"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-dasharray="${circumference}"
          stroke-dashoffset="${circumference}"
        ></circle>
      </svg>
      <svg
        class="w-3.5 h-3.5 text-white absolute transition-transform duration-200 group-hover:-translate-y-0.5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M12 19V5" />
        <path d="m5 12 7-7 7 7" />
      </svg>
    </span>
    <span class="hidden sm:inline font-display text-[11px] font-bold tracking-wider uppercase text-white/95">
      Top
    </span>
  `;

  document.body.appendChild(btn);

  const ring = btn.querySelector<SVGCircleElement>('[data-scroll-ring]');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const updateProgress = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;

    if (ring) {
      ring.style.strokeDashoffset = String(circumference * (1 - progress));
    }

    const visible = scrollTop > 220;
    btn.classList.toggle('translate-x-0', visible);
    btn.classList.toggle('opacity-100', visible);
    btn.classList.toggle('pointer-events-auto', visible);
    btn.classList.toggle('translate-x-full', !visible);
    btn.classList.toggle('opacity-0', !visible);
    btn.classList.toggle('pointer-events-none', !visible);
  };

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  });

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
}

document.addEventListener('DOMContentLoaded', () => {
  initImageFallbacks();
  initSolarPreloader();
  initHeroSlider();
  initQuotePopupModal();
  initMobileMenu();
  initOverviewModal();
  initTestimonials();
  initSolarCalculator();
  initProjectFilters();
  initProjectDrawer();
  initFaqAccordion();
  initContactForm();
  initBackToTop();
});
