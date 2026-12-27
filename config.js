// ============================================================================
// QUANTEDGE LABS — CONFIGURACIÓN DE PRODUCTOS, PRECIOS Y MÉTODOS DE PAGO
// Pega aquí tu Binance Pay ID y dirección de billetera cuando quieras que
// aparezcan con botón "Copiar" al abrir el modal de Método de Pago.
// ============================================================================
window.QUANTEDGE_CONFIG = {
  brand: "QuantEdge Labs",
  whatsappNumber: "584145353253", // +58 414-5353253
  supportEmail: "tradingscalping22@gmail.com",
  payments: {
    binancePayId: "",      // Ej: "123456789"
    walletNetwork: "USDT (TRC20 / BEP20)",
    walletAddress: "",     // Ej: "TXxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
  },
  products: [
    {
      id: "charttrading",
      category: "trading",
      version: "2.6",
      name: "ChartTrading PRO",
      badgeEn: "MT5 NATIVE · RUST QUANT",
      badgeEs: "MT5 NATIVO · RUST QUANT",
      logo: "img/charttrading_logo.jpg",
      hero: "img/charttrading_hero.jpg",
      secondaryImg: "img/charttrading_banner.jpg",
      downloadUrl: "https://github.com/daviabi/charttrading-releases/releases/download/charttrading-v2.6/ChartTrading_PRO_Whop_v2.6.zip",
      fileSize: "291 MB",
      osSpec: "Windows 10/11 (64-bit)",
      subtitleEn: "A standalone Windows execution and backtesting desk connected directly to your local MetaTrader 5. Built for traders who want 20x tick replay, draggable SL/TP risk management, and NautilusTrader Rust backtests without monthly web data subscriptions.",
      subtitleEs: "Terminal independiente de Windows conectada directamente a tu MetaTrader 5 local. Diseñada para operar con ejecución 1-Clic, Bar Replay 20x, gestión visual de riesgo y backtesting en Rust sin pagar suscripciones web mensuales.",
      plans: [
        { id: "ct-monthly", labelEn: "Monthly PRO", labelEs: "Mensual PRO", price: 29, origPrice: 49, periodEn: "/ month", periodEs: "/ mes", tagEn: "Save 40%", tagEs: "40% OFF" },
        { id: "ct-lifetime", labelEn: "Lifetime License", labelEs: "Licencia Lifetime", price: 150, origPrice: 250, periodEn: "one-time", periodEs: "pago único", tagEn: "Most Popular", tagEs: "Más Elegido", featured: true },
      ],
      featuresEn: [
        "1-Click MT5 execution with live draggable SL/TP in USD & pips",
        "Unlimited 20x Bar Replay running directly on your local history",
        "3D Quant Monte Carlo Lab & Prop-Firm Drawdown simulator",
        "NautilusTrader Rust engine + parameter grid optimizer",
        "SMC / ICT technical structure overlays & multi-timeframe sync",
        "Full 3-day desktop trial included — no registration needed",
      ],
      featuresEs: [
        "Ejecución 1-Clic en MT5 con SL/TP arrastrable en USD y pips",
        "Bar Replay 20x ilimitado usando tu historial local sin cuotas",
        "Laboratorio Monte Carlo 3D y evaluador de reglas Prop-Firm",
        "Motor de backtesting Rust NautilusTrader + optimizador Grid",
        "Estructura técnica SMC/ICT y sincronización Multi-Temporalidad",
        "Demo completa de 3 días incluida — sin registro previo",
      ],
    },
    {
      id: "clipforge",
      category: "tools",
      version: "1.0",
      name: "ClipForge AI PRO",
      badgeEn: "LOCAL VIDEO ENGINE",
      badgeEs: "MOTOR DE VIDEO LOCAL",
      logo: "img/clipforge_logo.jpg",
      hero: "img/clipforge_hero.jpg",
      secondaryImg: "img/clipforge_app.jpg",
      downloadUrl: "https://github.com/daviabi/charttrading-releases/releases/download/clipforge-v1.0/ClipForge_AI_PRO_Whop_v1.0.zip",
      fileSize: "225 MB",
      osSpec: "Windows 10/11 (64-bit)",
      subtitleEn: "Offline desktop clipper that turns long trading recaps, livestreams, and YouTube sessions into vertical 9:16 clips with word-level animated captions—rendered locally on your machine with zero cloud minute caps.",
      subtitleEs: "Recortador de escritorio 100% offline que convierte recaps de trading, streams y videos largos de YouTube en clips verticales 9:16 con subtítulos animados palabra por palabra, sin límites mensuales.",
      plans: [
        { id: "cf-monthly", labelEn: "Monthly PRO", labelEs: "Mensual PRO", price: 12, origPrice: 24, periodEn: "/ month", periodEs: "/ mes", tagEn: "Save 50%", tagEs: "50% OFF" },
        { id: "cf-lifetime", labelEn: "Lifetime License", labelEs: "Licencia Lifetime", price: 39, origPrice: 79, periodEn: "one-time", periodEs: "pago único", tagEn: "One-Time", tagEs: "Pago Único", featured: true },
      ],
      featuresEn: [
        "Local Whisper transcription + Turbo YouTube word-level captions",
        "Automatic highlight scoring (0–100) for high-retention segments",
        "3 vertical 9:16 framing modes: AI Face Track, Cinema Blur & Full",
        "4 caption styles: Hormozi, MrBeast, Cyber Neon & Clean Minimal",
        "Unlimited 1080×1920 MP4 + editable .SRT exports locally",
        "Full 3-day desktop trial included — no registration needed",
      ],
      featuresEs: [
        "Transcripción local Whisper + Modo Turbo YouTube palabra por palabra",
        "Detección automática de momentos clave con puntaje 0–100",
        "3 encuadres 9:16: Seguimiento Facial IA, Fondo Cine y Zoom",
        "4 estilos de subtítulos: Hormozi, MrBeast, Neon y Minimal",
        "Exportaciones ilimitadas 1080×1920 MP4 + archivo .SRT editable",
        "Demo completa de 3 días incluida — sin registro previo",
      ],
    },
  ],
};
