// ============================================================================
// QUANTEDGE LABS — CONFIGURACIÓN DE PRODUCTOS, PRECIOS Y MÉTODOS DE PAGO
// Cuando tengas tu Binance Pay ID y tu dirección de billetera, pégalos aquí.
// ============================================================================
window.QUANTEDGE_CONFIG = {
  brand: "QuantEdge Labs",
  taglineEn: "Institutional-Grade Desktop Trading Software & Quantitative Execution Tools — 100% Local on Windows.",
  taglineEs: "Software de Escritorio para Trading Cuantitativo y Ejecución Profesional — 100% Local en Windows.",
  whatsappNumber: "584145353253", // +58 414-5353253
  supportEmail: "tradingscalping22@gmail.com",
  payments: {
    // Solo Binance Pay y Red de Billetera (aparecen únicamente al hacer clic en Pagar):
    binancePayId: "",      // Ej: "123456789"
    walletNetwork: "USDT (TRC20 / BEP20)",
    walletAddress: "",     // Ej: "TXxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  },
  products: [
    {
      id: "charttrading",
      category: "trading",
      name: "ChartTrading PRO v2.5",
      badgeEn: "MT5 + RUST QUANT ENGINE",
      badgeEs: "MT5 + MOTOR RUST QUANT",
      logo: "img/charttrading_logo.jpg",
      hero: "img/charttrading_hero.jpg",
      secondaryImg: "img/charttrading_banner.jpg",
      downloadUrl: "https://github.com/daviabi/charttrading-releases/releases/download/charttrading-v2.5/ChartTrading_PRO_Whop_v2.5.zip",
      fileSize: "291 MB · Windows 10/11 (64-bit)",
      subtitleEn: "Native Windows trading terminal for MetaTrader 5 with 1-Click execution, unlimited 20x Bar Replay, 3D Quant Monte Carlo Lab & NautilusTrader Rust Backtesting.",
      subtitleEs: "Terminal nativa de Windows para MetaTrader 5 con ejecución 1-Clic, Bar Replay 20x ilimitado, Laboratorio Monte Carlo 3D y Backtester Rust NautilusTrader.",
      plans: [
        { id: "ct-monthly", labelEn: "Monthly PRO", labelEs: "Mensual PRO", price: 29, origPrice: 49, periodEn: "/ month", periodEs: "/ mes", tagEn: "40% OFF LAUNCH", tagEs: "40% OFF LANZAMIENTO" },
        { id: "ct-lifetime", labelEn: "Lifetime License", labelEs: "Licencia Lifetime", price: 150, origPrice: 250, periodEn: "one-time", periodEs: "pago único", tagEn: "BEST VALUE", tagEs: "MEJOR VALOR", featured: true },
      ],
      featuresEn: [
        "1-Click MT5 Execution & Draggable SL/TP ($ & pips)",
        "Unlimited 20x Tick-by-Tick Bar Replay (Zero monthly data fees)",
        "3D Quant Monte Carlo Lab & Prop-Firm Drawdown Engine",
        "NautilusTrader Rust Backtesting Engine + Grid Optimizer",
        "SMC / ICT Technical Copilot & Multi-Timeframe Sync",
        "Free 3-Day Full Demo built-in (Hardware-locked local trial)",
      ],
      featuresEs: [
        "Ejecución 1-Clic en MT5 con SL/TP arrastrable ($ y pips)",
        "Bar Replay 20x ilimitado sin pagar suscripciones web mensuales",
        "Laboratorio Cuantitativo Monte Carlo 3D + Evaluador Prop-Firm",
        "Motor de Backtesting Rust NautilusTrader + Optimizador Grid",
        "Copiloto Técnico SMC/ICT y sincronización Multi-Temporalidad",
        "Demo Gratis de 3 días incluida (sin tarjeta de crédito)",
      ],
    },
    {
      id: "clipforge",
      category: "tools",
      name: "ClipForge AI PRO v1.0",
      badgeEn: "100% LOCAL · ZERO LIMITS",
      badgeEs: "100% LOCAL · SIN LÍMITES",
      logo: "img/clipforge_logo.jpg",
      hero: "img/clipforge_hero.jpg",
      secondaryImg: "img/clipforge_app.jpg",
      downloadUrl: "https://github.com/daviabi/charttrading-releases/releases/download/clipforge-v1.0/ClipForge_AI_PRO_Whop_v1.0.zip",
      fileSize: "225 MB · Windows 10/11 (64-bit)",
      subtitleEn: "Turn long trading recaps, YouTube videos & podcasts into vertical 9:16 TikToks, Reels & Shorts with Hormozi/MrBeast captions — 100% locally on your PC.",
      subtitleEs: "Convierte sesiones de trading, videos de YouTube y podcasts en clips verticales 9:16 para TikTok, Reels y Shorts con subtítulos virales — 100% local.",
      plans: [
        { id: "cf-monthly", labelEn: "Monthly PRO", labelEs: "Mensual PRO", price: 12, origPrice: 24, periodEn: "/ month", periodEs: "/ mes", tagEn: "50% OFF LAUNCH", tagEs: "50% OFF LANZAMIENTO" },
        { id: "cf-lifetime", labelEn: "Lifetime License", labelEs: "Licencia Lifetime", price: 39, origPrice: 79, periodEn: "one-time", periodEs: "pago único", tagEn: "ONE-TIME", tagEs: "PAGO ÚNICO", featured: true },
      ],
      featuresEn: [
        "Local Whisper AI + Turbo YouTube Word-Level Captions",
        "Automatic Viral Moment Detector (0–100 Viral Score)",
        "3 Smart 9:16 Reframing Modes (AI Face Track / Blur / Full)",
        "4 Dynamic Karaoke Presets: Hormozi, MrBeast, Neon & Minimal",
        "Unlimited 1080×1920 MP4 + Editable .SRT Exports (Zero Credits)",
        "Free 3-Day Full Demo built-in (No credit card needed)",
      ],
      featuresEs: [
        "Whisper IA local + Modo Turbo YouTube palabra por palabra",
        "Detector automático de momentos clave (Score 0–100)",
        "3 encuadres 9:16 (Seguimiento Facial IA / Fondo Cine / Zoom)",
        "4 estilos Karaoke: Hormozi, MrBeast, Neon Cyber y Minimal",
        "Exportaciones ilimitadas Full HD 1080×1920 MP4 + .SRT editable",
        "Demo Gratis de 3 días incluida (sin tarjeta de crédito)",
      ],
    },
  ],
};
