// ============================================================================
// QUANTEDGE LABS — CONFIGURACIÓN DE PRODUCTOS, PRECIOS Y MÉTODOS DE PAGO
// Pega aquí tu Binance Pay ID y dirección de billetera cuando quieras que
// aparezcan con botón "Copiar" al abrir el modal de Método de Pago.
// ============================================================================
window.QUANTEDGE_CONFIG = {
  brand: "QuantEdge Labs",
  whatsappNumber: "584145353253", // +58 414-5353253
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
      shortEn: "MetaTrader 5 & Rust Backtesting",
      shortEs: "MetaTrader 5 y Backtesting Rust",
      carouselDescEn: "1-Click MT5 execution, unlimited 20x Bar Replay & 3D Quant Monte Carlo Lab.",
      carouselDescEs: "Ejecución 1-Clic en MT5, Bar Replay 20x ilimitado y Laboratorio Monte Carlo 3D.",
      logo: "img/charttrading_logo.jpg",
      hero: "img/charttrading_hero.jpg",
      gallery: [
        { src: "img/charttrading_hero.jpg", labelEn: "Overview", labelEs: "Principal" },
        { src: "img/charttrading_live.jpg", labelEn: "MT5 Live & Replay", labelEs: "Gráfico MT5" },
        { src: "img/charttrading_mc3d.jpg", labelEn: "Monte Carlo 3D", labelEs: "Monte Carlo 3D" },
      ],
      downloadUrl: "https://github.com/daviabi/charttrading-releases/releases/download/charttrading-v2.6/ChartTrading_PRO_Whop_v2.6.zip",
      demoRequestOnly: false,
      subtitleEn: "A standalone Windows trading desk connected directly to your local MetaTrader 5. Built for 1-click order management, unlimited 20x Bar Replay, visual risk control, and Rust backtesting.",
      subtitleEs: "Terminal independiente de Windows conectada directamente a tu MetaTrader 5 local. Diseñada para ejecución 1-Clic, Bar Replay 20x ilimitado, control visual de riesgo y backtesting en Rust.",
      plans: [
        { id: "ct-monthly", labelEn: "Monthly PRO", labelEs: "Mensual PRO", price: 10, origPrice: 29, periodEn: "/ month", periodEs: "/ mes", tagEn: "65% OFF", tagEs: "65% OFF" },
        { id: "ct-lifetime", labelEn: "Lifetime License", labelEs: "Licencia Lifetime", price: 150, origPrice: 250, periodEn: "one-time", periodEs: "pago único", tagEn: "Best Value", tagEs: "Más Elegido", featured: true },
      ],
      featuresEn: [
        "1-Click MT5 execution with live draggable SL/TP in USD and pips",
        "Unlimited 20x Bar Replay running directly on your local history",
        "3D Quant Monte Carlo Lab and Prop-Firm drawdown evaluator",
        "NautilusTrader Rust engine with parameter grid optimizer",
        "SMC / ICT technical structure overlays and multi-timeframe sync",
        "Runs 100% locally on Windows 10 & 11 with instant license activation",
      ],
      featuresEs: [
        "Ejecución 1-Clic en MT5 con SL/TP arrastrable en dólares y pips",
        "Bar Replay 20x ilimitado usando tu historial local",
        "Laboratorio Monte Carlo 3D y evaluador de reglas Prop-Firm",
        "Motor de backtesting Rust NautilusTrader con optimizador Grid",
        "Estructura técnica SMC/ICT y sincronización Multi-Temporalidad",
        "Corre 100% local en Windows 10 y 11 con activación inmediata",
      ],
    },
    {
      id: "binaryoptions",
      category: "trading",
      version: "1.0",
      name: "Binary Options PRO",
      shortEn: "Binary Options Software · IQ Option & Quotex",
      shortEs: "Software para Opciones Binarias · IQ Option y Quotex",
      carouselDescEn: "Multi-pair pattern scanner & instant CALL / PUT desk for IQ Option and Quotex.",
      carouselDescEs: "Escáner multi-par de patrones y terminal rápida CALL / PUT para IQ Option y Quotex.",
      logo: "img/binary_logo.jpg",
      hero: "img/binary_hero.jpg",
      gallery: [
        { src: "img/binary_hero.jpg", labelEn: "Overview", labelEs: "Principal" },
      ],
      downloadUrl: "",
      demoRequestOnly: true,
      subtitleEn: "Dedicated Windows desktop software for binary options trading with direct IQ Option and Quotex support, multi-asset candlestick pattern scanning, local market memory, and structured risk controls.",
      subtitleEs: "Software de escritorio para Windows enfocado en opciones binarias con conexión directa a IQ Option y Quotex, escáner multi-par de patrones de velas, memoria de mercado local y gestión de riesgo.",
      plans: [
        { id: "bo-monthly", labelEn: "Monthly PRO", labelEs: "Mensual PRO", price: 15, origPrice: 35, periodEn: "/ month", periodEs: "/ mes", tagEn: "Launch Offer", tagEs: "Lanzamiento" },
        { id: "bo-lifetime", labelEn: "Lifetime License", labelEs: "Licencia Lifetime", price: 79, origPrice: 149, periodEn: "one-time", periodEs: "pago único", tagEn: "One-Time", tagEs: "Pago Único", featured: true },
      ],
      featuresEn: [
        "Direct connection to IQ Option and Quotex trading accounts",
        "Real-time multi-pair candlestick pattern & confluence scanner",
        "High-speed native charting with instant CALL / PUT execution",
        "Built-in local SQLite market memory to log and review setups",
        "Customizable session risk limits, stop-win and stop-loss guards",
        "Runs 100% locally on your Windows PC — credentials stay private",
      ],
      featuresEs: [
        "Conexión directa a cuentas de IQ Option y Quotex",
        "Escáner multi-par en tiempo real de patrones de velas y confluencias",
        "Gráficos nativos de alta velocidad con ejecución rápida CALL / PUT",
        "Base de datos local para registrar y auditar tus setups",
        "Límites configurables de riesgo por sesión (stop-win y stop-loss)",
        "Corre 100% local en tu PC Windows — tus credenciales nunca salen de tu equipo",
      ],
    },
    {
      id: "clipforge",
      category: "tools",
      version: "1.0",
      name: "ClipForge AI PRO",
      shortEn: "Local 9:16 Video Clipper",
      shortEs: "Recortador de Video 9:16 Local",
      carouselDescEn: "Turn YouTube videos & trading recaps into 9:16 vertical clips with viral captions locally.",
      carouselDescEs: "Convierte videos de YouTube y recaps de trading en clips 9:16 con subtítulos virales.",
      logo: "img/clipforge_logo.jpg",
      hero: "img/clipforge_hero.jpg",
      gallery: [
        { src: "img/clipforge_hero.jpg", labelEn: "Overview", labelEs: "Principal" },
        { src: "img/clipforge_app.jpg", labelEn: "Desktop App", labelEs: "Interfaz Real" },
      ],
      downloadUrl: "https://github.com/daviabi/charttrading-releases/releases/download/clipforge-v1.0/ClipForge_AI_PRO_Whop_v1.0.zip",
      demoRequestOnly: false,
      subtitleEn: "Offline desktop clipper that turns long trading recaps, streams, and YouTube videos into vertical 9:16 clips with word-level animated captions—rendered locally with zero monthly limits.",
      subtitleEs: "Recortador de escritorio 100% local que convierte recaps de trading, streams y videos de YouTube en clips verticales 9:16 con subtítulos palabra por palabra, sin límites mensuales.",
      plans: [
        { id: "cf-monthly", labelEn: "Monthly PRO", labelEs: "Mensual PRO", price: 12, origPrice: 24, periodEn: "/ month", periodEs: "/ mes", tagEn: "50% OFF", tagEs: "50% OFF" },
        { id: "cf-lifetime", labelEn: "Lifetime License", labelEs: "Licencia Lifetime", price: 39, origPrice: 79, periodEn: "one-time", periodEs: "pago único", tagEn: "One-Time", tagEs: "Pago Único", featured: true },
      ],
      featuresEn: [
        "Local Whisper transcription plus Turbo YouTube word-level captions",
        "Automatic highlight scoring (0–100) to find high-retention clips",
        "3 vertical 9:16 framing modes: AI Face Track, Cinema Blur and Full",
        "4 caption styles: Hormozi, MrBeast, Neon and Clean Minimal",
        "Unlimited 1080×1920 MP4 and editable .SRT exports locally",
        "Runs 100% offline on Windows 10 & 11",
      ],
      featuresEs: [
        "Transcripción local Whisper y Modo Turbo YouTube palabra por palabra",
        "Detección automática de mejores momentos con puntuación 0–100",
        "3 encuadres 9:16: Seguimiento Facial IA, Fondo Cine y Zoom",
        "4 estilos de subtítulos: Hormozi, MrBeast, Neon y Minimal",
        "Exportaciones ilimitadas Full HD 1080×1920 MP4 y archivo .SRT",
        "Corre 100% local en Windows 10 y 11",
      ],
    },
  ],
};
