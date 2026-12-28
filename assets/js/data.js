/* ==========================================================================
   SGC 新晶成國際企業有限公司 — Structured Data Catalog
   Faithfully migrated & refined from sgc-system.com.tw
   ========================================================================== */

window.SGC_DATA = {
  company: {
    brand: "SGC",
    name: "新晶成國際企業有限公司",
    shortName: "新晶成",
    domain: "enzo-system.com",
    contactPerson: "謝先生",
    phone: "04-2437-9578",
    phoneHref: "tel:0424379578",
    fax: "04-2437-3567",
    email: "sgc.system@msa.hinet.net",
    address: "40661 台中市北屯區建和路一段88-9號",
    facebook: "https://www.facebook.com/109261354735903",
    mission:
      "舞台燈光音響規劃設計，給您專業的技術，幫您規劃屬於您的視聽空間、燈光、特效、影音系統；完善細心的施工，優質的售後服務，讓您充分享受影音的樂趣。"
  },

  brands: [
    "SGC 專業系統",
    "CERWIN-VEGA",
    "QSC",
    "ONKYO",
    "Klipsch",
    "ELAC",
    "MIPRO",
    "JTS",
    "TEV",
    "HH AUDIO",
    "CMP CABLE"
  ],

  ledSeries: {
    fine: {
      id: "fine",
      title: "室內小間距 LED 電視牆",
      subtitle: "Ultra Fine-Pitch Indoor LED",
      badge: "近距離超高解析旗艦",
      description:
        "專為高端指揮監控中心、企業旗艦會議室、接待大廳與精密展館打造。超微間距帶來無縫拼接與極致像素密度，近距離觀看依然細膩如畫。",
      image: "assets/images/hero-led-wall.jpg",
      pitches: [
        {
          code: "P1.2",
          spacing: "1.2 mm",
          distance: "1.2 – 3.5 公尺",
          brightness: "600 – 800 nits",
          refresh: "≥ 3840 Hz 攝影無水波紋",
          usage: "指揮監控中心、企業董事會議室、電視台攝影棚、旗艦精品展廳"
        },
        {
          code: "P1.5",
          spacing: "1.5 mm",
          distance: "1.5 – 5 公尺",
          brightness: "600 – 800 nits",
          refresh: "≥ 3840 Hz 高灰階顯示",
          usage: "企業總部接待大廳、大型會議簡報廳、銀行與證券中心"
        },
        {
          code: "P1.8",
          spacing: "1.8 mm",
          distance: "1.8 – 6 公尺",
          brightness: "600 – 900 nits",
          refresh: "≥ 3840 Hz 高對比廣視角",
          usage: "多功能視聽室、預售屋接待中心、圖書館與文化展館"
        }
      ],
      venues: ["指揮監控中心", "企業會議室", "銀行與證券中心", "接待大廳", "展場展館", "預售屋展示中心"]
    },
    indoor: {
      id: "indoor",
      title: "室內全彩 LED 電視牆",
      subtitle: "Commercial Indoor Full-Color LED",
      badge: "商業空間與禮堂首選",
      description:
        "兼具高性價比與出色色彩飽和度，廣泛應用於學校禮堂、飯店宴會廳、婚慶舞台、購物中心與多功能演藝廳，打造震撼視覺主牆。",
      image: "assets/images/showcase-led-lobby.jpg",
      pitches: [
        {
          code: "P2",
          spacing: "2.0 mm",
          distance: "2 – 8 公尺",
          brightness: "800 – 1,000 nits",
          refresh: "≥ 3840 Hz 穩定顯示",
          usage: "大型會議廳、飯店宴會廳、精品商場形象主牆、多功能教室"
        },
        {
          code: "P2.5",
          spacing: "2.5 mm",
          distance: "2.5 – 10 公尺",
          brightness: "800 – 1,000 nits",
          refresh: "≥ 3840 Hz 廣視角色彩一致",
          usage: "學校禮堂、演講廳、婚慶 LED 電視牆、企業教育訓練中心"
        },
        {
          code: "P3",
          spacing: "3.0 mm",
          distance: "3 – 12 公尺",
          brightness: "900 – 1,200 nits",
          refresh: "≥ 1920 / 3840 Hz",
          usage: "大型宴會廳、購物中心中庭、舞台背景電視牆、售票大廳"
        },
        {
          code: "P4",
          spacing: "4.0 mm",
          distance: "4 – 16 公尺",
          brightness: "1,000 – 1,200 nits",
          refresh: "≥ 1920 Hz 高耐用架構",
          usage: "大型體育館、演出舞台、商場大型視覺看板"
        }
      ],
      venues: ["學校禮堂", "酒店宴會廳", "婚慶電視牆", "購物中心", "售票大廳", "演出舞台"]
    },
    outdoor: {
      id: "outdoor",
      title: "戶外全彩 LED 電視牆",
      subtitle: "High-Brightness Weatherproof Outdoor LED",
      badge: "日照高亮 · 防塵防水",
      description:
        "專為戶外強光與全天候環境設計，高亮度輸出在直射陽光下仍清晰耀眼，適用於大型娛樂廣場、體育競賽場館、機場車站與建築外牆看板。",
      image: "assets/images/showcase-stage-av.jpg",
      pitches: [
        {
          code: "P2.5",
          spacing: "2.5 mm",
          distance: "2.5 – 12 公尺",
          brightness: "4,500 – 5,000 nits",
          refresh: "IP65 防護 / ≥ 3840 Hz",
          usage: "半戶外精品櫥窗、近距離戶外形象牆、智慧商街數位看板"
        },
        {
          code: "P3",
          spacing: "3.0 mm",
          distance: "3 – 15 公尺",
          brightness: "4,500 – 5,500 nits",
          refresh: "IP65 防護 / 高對比面罩",
          usage: "園區廣場舞台、品牌旗艦店外牆、接待中心戶外屏"
        },
        {
          code: "P4",
          spacing: "4.0 mm",
          distance: "4 – 20 公尺",
          brightness: "5,000 – 5,500 nits",
          refresh: "IP65 全天候防水防塵",
          usage: "大型娛樂廣場、車站入口看板、戶外活動演出電視牆"
        },
        {
          code: "P5",
          spacing: "5.0 mm",
          distance: "5 – 25 公尺",
          brightness: "5,500 – 6,000 nits",
          refresh: "IP65 節能散熱箱體",
          usage: "體育競賽場館、企業園區門口大型顯示屏、商場外牆"
        },
        {
          code: "P6",
          spacing: "6.0 mm",
          distance: "6 – 30 公尺",
          brightness: "5,500 – 6,500 nits",
          refresh: "IP65 抗風雨結構",
          usage: "大型廣場看板、機場與交通樞紐資訊顯示牆"
        },
        {
          code: "P8",
          spacing: "8.0 mm",
          distance: "8 – 40 公尺",
          brightness: "6,000 – 7,000 nits",
          refresh: "IP65 遠距高亮度輸出",
          usage: "大型戶外廣告牆、體育館記分與轉播主屏"
        },
        {
          code: "P10",
          spacing: "10.0 mm",
          distance: "10 – 50+ 公尺",
          brightness: "6,500 – 7,500 nits",
          refresh: "IP65 超遠距高穩定顯示",
          usage: "建築外牆巨型電視牆、高速公路與大型地標看板"
        }
      ],
      venues: ["大型娛樂廣場", "體育場館", "競賽場館", "機場與車站", "建築外牆看板", "戶外演出舞台"]
    }
  },

  ledVenuesAll: [
    "購物中心", "銀行與金融機構", "企業事業單位", "體育場館", "競賽場館",
    "展場與展館", "售票大廳", "接待大廳", "多功能室", "酒店與宴會廳",
    "企業會議室", "大型商場", "學校與禮堂", "機場與車站", "證券中心",
    "指揮監控中心", "大型娛樂廣場", "婚慶與演出 LED 電視牆"
  ],

  categories: [
    { id: "all", label: "全部產品" },
    { id: "audio", label: "音響" },
    { id: "lighting", label: "燈光" },
    { id: "projector", label: "投影機" },
    { id: "led", label: "LED電視牆" },
    { id: "conference", label: "會議系統" },
    { id: "cable", label: "各類線材" }
  ],

  productMenu: [
    {
      id: "audio",
      label: "音響",
      href: "products.html?cat=audio",
      children: [
        { label: "混音機", href: "products.html?cat=audio&sub=" + encodeURIComponent("混音機") },
        { label: "PA音響喇叭", href: "products.html?cat=audio&sub=" + encodeURIComponent("PA音響喇叭") },
        { label: "擴大機", href: "products.html?cat=audio&sub=" + encodeURIComponent("擴大機") },
        { label: "麥克風", href: "products.html?cat=audio&sub=" + encodeURIComponent("麥克風") },
        { label: "ELAC重低音喇叭", href: "products.html?cat=audio&sub=" + encodeURIComponent("ELAC重低音喇叭") },
        { label: "家用音響喇叭", href: "products.html?cat=audio&sub=" + encodeURIComponent("家用音響喇叭") },
        { label: "Klipsch重低音喇叭", href: "products.html?cat=audio&sub=" + encodeURIComponent("Klipsch重低音喇叭") },
        { label: "CERWIN-VEGA 耳機 藍牙喇叭", href: "products.html?cat=audio&sub=" + encodeURIComponent("CERWIN-VEGA 耳機 藍牙喇叭") }
      ]
    },
    {
      id: "lighting",
      label: "燈光",
      href: "products.html?cat=lighting",
      children: [
        { label: "電腦燈", href: "products.html?cat=lighting&sub=" + encodeURIComponent("電腦燈") },
        { label: "舞台燈", href: "products.html?cat=lighting&sub=" + encodeURIComponent("舞台燈") },
        { label: "效果燈", href: "products.html?cat=lighting&sub=" + encodeURIComponent("效果燈") },
        { label: "雷射燈", href: "products.html?cat=lighting&sub=" + encodeURIComponent("雷射燈") },
        { label: "煙霧機/鏡球", href: "products.html?cat=lighting&sub=" + encodeURIComponent("煙霧機/鏡球") }
      ]
    },
    {
      id: "projector",
      label: "投影機",
      href: "products.html?cat=projector",
      children: []
    },
    {
      id: "led",
      label: "LED電視牆",
      href: "products.html?cat=led",
      children: [
        { label: "LED電視牆", href: "products.html?cat=led&sub=" + encodeURIComponent("LED電視牆") },
        { label: "LED 規格選型與試算", href: "led-wall.html" }
      ]
    },
    {
      id: "conference",
      label: "會議系統",
      href: "products.html?cat=conference",
      children: [
        { label: "SGC數位會議", href: "products.html?cat=conference&sub=" + encodeURIComponent("SGC數位會議") },
        { label: "SGC 會議系統", href: "products.html?cat=conference&sub=" + encodeURIComponent("SGC 會議系統") },
        { label: "電子桌牌", href: "products.html?cat=conference&sub=" + encodeURIComponent("電子桌牌") }
      ]
    },
    {
      id: "cable",
      label: "各類線材",
      href: "products.html?cat=cable",
      children: [
        { label: "麥克風線", href: "products.html?cat=cable&sub=" + encodeURIComponent("麥克風線") }
      ]
    }
  ],

  products: [
    // --- LED 電視牆 ---
    {
      id: "led-fine-pitch",
      name: "室內小間距全彩 LED 電視牆 (P1.2 / P1.5 / P1.8)",
      brand: "SGC LED",
      category: "led",
      subcategory: "LED電視牆",
      featured: true,
      summary: "近距離超高解析無縫拼接，適合指揮監控中心、企業旗艦會議室、接待大廳與精密展館。",
      highlights: ["點間距 P1.2 / P1.5 / P1.8", "無縫拼接零邊框", "高刷新低反光"],
      specs: [
        "型號選擇：P1.2 / P1.5 / P1.8（點間距越小，像素密度越高、畫面越細膩）",
        "適用場域：指揮監控中心、企業會議室、銀行、證券中心、展場展館、接待大廳",
        "系統服務：含結構評估、視訊處理器整合、現場施工安裝與完整色彩校準測試"
      ]
    },
    {
      id: "led-indoor-full",
      name: "室內全彩 LED 電視牆 (P2 / P2.5 / P3 / P4)",
      brand: "SGC LED",
      category: "led",
      subcategory: "LED電視牆",
      featured: true,
      summary: "高飽和色彩與廣視角表現，專為學校禮堂、飯店宴會廳、婚慶舞台與購物中心打造。",
      highlights: ["點間距 P2 / P2.5 / P3 / P4", "宴會與禮堂主力", "支援聲光同步整合"],
      specs: [
        "型號選擇：P2 / P2.5 / P3 / P4",
        "適用場域：學校禮堂、多功能室、酒店宴會廳、婚慶電視牆、演出舞台、商場與售票大廳",
        "系統整合：可搭配 SGC 舞台燈光、PA 音響與會議系統一站式規劃施工"
      ]
    },
    {
      id: "led-outdoor-full",
      name: "戶外高亮防水全彩 LED 電視牆 (P2.5 – P10)",
      brand: "SGC LED",
      category: "led",
      subcategory: "LED電視牆",
      featured: false,
      summary: "全天候防水防塵與日照級高亮度輸出，滿足體育場館、大型廣場、車站與建築外牆需求。",
      highlights: ["P2.5 / P3 / P4 / P5 / P6 / P8 / P10", "日照高亮清晰", "全天候防護"],
      specs: [
        "型號選擇：P2.5 / P3 / P4 / P5 / P6 / P8 / P10",
        "適用場域：大型娛樂廣場、體育場館、競賽場館、機場、車站、戶外演出與商業外牆",
        "工程保障：客製化鋼構安裝、防水防塵設計與長效售後維護"
      ]
    },

    // --- 音響：混音機 ---
    {
      id: "qsc-touchmix-8",
      name: "QSC TouchMix-8 數位混音機",
      brand: "QSC",
      category: "audio",
      subcategory: "混音機",
      featured: false,
      summary: "8 組 MIC/LINE + 2 組立體輸入，內建 4 組 DSP 與 Wi-Fi 行動裝置遙控。",
      highlights: ["8+2 通道", "4 組 DSP 效果器", "Wi-Fi 行動遙控"],
      specs: [
        "輸入通道：8 組 MIC/LINE 輸入 + 2 組立體線性 LINE 輸入",
        "音訊處理：每軌 4 頻段參數 EQ、高低通濾波、音頻閘、壓縮器與 48V 幻象電源",
        "群組控制：8 組 DCA、8 組 MUTE GROUP、1/3 音程 GEQ / 限制器 / 延遲 / 陷波",
        "遠端控制：內附 USB Wi-Fi 轉接器，支援行動裝置無線遙控"
      ]
    },
    {
      id: "qsc-touchmix-16",
      name: "QSC TouchMix-16 數位混音機",
      brand: "QSC",
      category: "audio",
      subcategory: "混音機",
      featured: false,
      summary: "16 組 MIC/LINE + 2 組立體輸入，兼具精巧機身與專業現場混音能力。",
      highlights: ["16+2 通道", "每軌 48V 幻象電源", "內建 4 組 DSP"],
      specs: [
        "輸入通道：16 組 MIC/LINE 輸入 + 2 組立體線性 LINE 輸入",
        "處理機能：4 頻段參數 EQ、高低通濾波、音頻閘、壓縮器、1/3 音程 GEQ",
        "控制機能：8 DCA、8 MUTE GROUP、支援 Wi-Fi 行動裝置無線操作"
      ]
    },
    {
      id: "qsc-touchmix-30-pro",
      name: "QSC TouchMix-30 Pro 旗艦數位混音機",
      brand: "QSC",
      category: "audio",
      subcategory: "混音機",
      featured: true,
      summary: "32 通道輸入配備 10 吋彩色觸控螢幕、120 組預設與空間調校反回饋精靈。",
      highlights: ["32 通道輸入", "10 吋彩色觸控", "6 組 DSP / DAW 支援"],
      specs: [
        "輸入配置：32 組輸入（24 MIC/LINE + 6 LINE + 1 立體 USB 放音）",
        "介面與智慧功能：10 吋彩色觸控螢幕、120 組預設參數、反回饋與空間調校精靈",
        "群組與擴充：8 DCA / 8 MUTE / 8 SUB GROUP、6 組 DSP、支援 DAW 介面與機櫃安裝"
      ]
    },
    {
      id: "cv-cvm8",
      name: "CERWIN-VEGA CVM8 混音機",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "混音機",
      featured: false,
      summary: "8 通道前級混音機，整合 3 段 EQ、藍牙播放、USB/SD 錄放與高品質 DSP。",
      highlights: ["8 通道前級", "藍牙 + USB/SD", "內建 DSP"],
      specs: [
        "通道配置：8 通道前級混音機",
        "功能特色：3 段 EQ、高通濾波與可調壓縮器、USB/SD 錄放、藍牙播放器與高品質 DSP"
      ]
    },
    {
      id: "cv-cvm10",
      name: "CERWIN-VEGA CVM10 混音機",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "混音機",
      featured: false,
      summary: "10 通道前級混音機，具備藍牙串流、USB/SD 錄放與高通濾波壓縮器。",
      highlights: ["10 通道前級", "3 段 EQ", "藍牙與 DSP"],
      specs: [
        "通道配置：10 通道前級混音機",
        "功能特色：3 段 EQ、高通濾波、可調壓縮器、USB/SD 錄放、藍牙播放器、高品質 DSP"
      ]
    },
    {
      id: "cv-cvm12",
      name: "CERWIN-VEGA CVM12 混音機",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "混音機",
      featured: false,
      summary: "12 通道前級混音機，適用於中小型活動場地、餐廳與多功能會議空間。",
      highlights: ["12 通道前級", "可調壓縮器", "USB/SD + 藍牙"],
      specs: [
        "通道配置：12 通道前級混音機",
        "功能特色：3 段 EQ、高通濾波與可調壓縮器、USB/SD 錄放、藍牙播放、內建高品質 DSP"
      ]
    },
    {
      id: "cv-cvm16",
      name: "CERWIN-VEGA CVM16 混音機",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "混音機",
      featured: false,
      summary: "16 通道前級混音機，提供完整多軌擴充與整合式藍牙/DSP 音效處理。",
      highlights: ["16 通道前級", "高品質 DSP", "多源輸入整合"],
      specs: [
        "通道配置：16 通道前級混音機",
        "功能特色：3 段 EQ、高通濾波與可調壓縮器、USB/SD 錄放、藍牙播放器、高品質 DSP"
      ]
    },

    // --- 音響：擴大機 ---
    {
      id: "onkyo-tx-rz70",
      name: "ONKYO TX-RZ70 11.2 聲道旗艦環繞擴大機",
      brand: "ONKYO",
      category: "audio",
      subcategory: "擴大機",
      featured: true,
      summary: "11.2 聲道 Class AB 旗艦擴大機，搭載 ESS Sabre DAC、THX 與 IMAX Enhanced 認證。",
      highlights: ["11.2 聲道 Class AB", "Dirac Live / Auro-3D", "8K HDMI 2.1"],
      specs: [
        "輸出功率：140W × 11 (8Ω) / 210W (6Ω)，Class AB 放大架構",
        "音訊認證：ESS Sabre DAC、IMAX Enhanced、THX 認證、Dirac Live、Auro-3D、Roon Ready",
        "影像介面：7 組 HDMI 輸入 / 3 組輸出（支援 eARC、8K/4K、HDMI 2.1）",
        "尺寸重量：435 × 201.5 × 480 mm / 22 kg"
      ]
    },
    {
      id: "onkyo-tx-rz50",
      name: "ONKYO TX-RZ50 9.2 聲道環繞擴大機",
      brand: "ONKYO",
      category: "audio",
      subcategory: "擴大機",
      featured: false,
      summary: "9.2 聲道強勁輸出 250W/ch (6Ω)，為高階劇院與視聽室提供充沛推力。",
      highlights: ["9.2 聲道", "250W/ch (6Ω)", "14 kg 紮實機體"],
      specs: [
        "聲道與功率：9.2 聲道、250W/ch (6Ω) / 120W/ch (8Ω)",
        "功耗與尺寸：850W 功耗、435 × 201.5 × 398 mm / 14 kg"
      ]
    },
    {
      id: "onkyo-tx-nr7100",
      name: "ONKYO TX-NR7100 9.2 聲道劇院擴大機",
      brand: "ONKYO",
      category: "audio",
      subcategory: "擴大機",
      featured: true,
      summary: "支援 7.2.2 / 5.2.4 Dolby Atmos、Dirac Live 空間校正與 THX / IMAX Enhanced 認證。",
      highlights: ["9.2 聲道 220W", "Dirac Live 空間校正", "HDMI 2.1 8K/60p"],
      specs: [
        "聲道與輸出：9.2 聲道 (7.2.2 / 5.2.4)、220W (6Ω, 1ch)",
        "環繞與校正：Dolby Atmos、DTS:X、IMAX Enhanced、THX 認證、Dirac Live",
        "串流與介面：HDMI 2.1 (8K/60p、4K/120p、HDR)、Sonos / Chromecast / AirPlay 2 / DTS Play-Fi",
        "尺寸重量：435 × 173.5 × 379.5 mm / 10.4 kg"
      ]
    },
    {
      id: "onkyo-tx-nr6100",
      name: "ONKYO TX-NR6100 7.2 聲道 THX 擴大機",
      brand: "ONKYO",
      category: "audio",
      subcategory: "擴大機",
      featured: false,
      summary: "THX Select 認證 7.2 聲道劇院核心，支援 8K/60p、4K/120p VRR 與多平台智慧語音。",
      highlights: ["7.2 聲道 210W", "THX Select 認證", "AirPlay 2 / Sonos"],
      specs: [
        "聲道與輸出：7.2 聲道、210W (6Ω, 1ch)、THX Select 認證",
        "影像支援：HDMI 2.1 (8K/60p、4K/120p、VRR)、Dolby Atmos / DTS:X",
        "智慧串流：Sonos / Chromecast / AirPlay 2 / DTS Play-Fi / Alexa / Google / Siri",
        "尺寸重量：435 × 173.5 × 379.5 mm / 9.8 kg"
      ]
    },
    {
      id: "onkyo-tx-nr6050",
      name: "ONKYO TX-NR6050 7.2 聲道擴大機",
      brand: "ONKYO",
      category: "audio",
      subcategory: "擴大機",
      featured: false,
      summary: "7.2 聲道均衡劇院擴大機，提供 200W/ch (6Ω) / 90W/ch (8Ω) 穩定輸出。",
      highlights: ["7.2 聲道", "200W/ch (6Ω)", "9.8 kg"],
      specs: [
        "聲道與輸出：7.2 聲道、200W/ch (6Ω) / 90W/ch (8Ω)",
        "尺寸重量：435 × 173.5 × 379.5 mm / 9.8 kg"
      ]
    },
    {
      id: "onkyo-tx-nr5100",
      name: "ONKYO TX-NR5100 7.2 聲道擴大機",
      brand: "ONKYO",
      category: "audio",
      subcategory: "擴大機",
      featured: false,
      summary: "精巧 7.2 聲道劇院選擇，提供 165W/ch (6Ω) / 80W/ch (8Ω) 清晰驅動力。",
      highlights: ["7.2 聲道", "165W/ch (6Ω)", "精巧機身"],
      specs: [
        "聲道與輸出：7.2 聲道、165W/ch (6Ω) / 80W/ch (8Ω)、490W 功耗",
        "尺寸重量：435 × 160 × 328 mm / 8.4 kg"
      ]
    },
    {
      id: "onkyo-tx-sr494",
      name: "ONKYO TX-SR494 7.2 聲道擴大機",
      brand: "ONKYO",
      category: "audio",
      subcategory: "擴大機",
      featured: false,
      summary: "7.2 聲道高訊噪比 (109dB) 擴大機，低失真還原細緻劇院聲場。",
      highlights: ["7.2 聲道 160W", "SNR 109dB", "THD 0.08%"],
      specs: [
        "聲道與輸出：7.2 聲道、160W/ch (6Ω) / 80W/ch (8Ω)",
        "音訊指標：THD 0.08%、SNR 109dB、AC120V / 490W",
        "尺寸重量：435 × 160 × 328 mm / 8.2 kg"
      ]
    },
    {
      id: "onkyo-tx-sr3100",
      name: "ONKYO TX-SR3100 5.2 聲道 HDMI 2.1a 擴大機",
      brand: "ONKYO",
      category: "audio",
      subcategory: "擴大機",
      featured: false,
      summary: "支援 HDMI 2.1a 8K/4K、Vocal Enhancer 與 Klipsch 喇叭優化模式。",
      highlights: ["5.2 聲道 155W", "HDMI 2.1a eARC", "Klipsch 優化模式"],
      specs: [
        "聲道與輸出：5.2 聲道、155W (6Ω) / 80W (8Ω)、Vocal Enhancer",
        "影像與音效：HDMI 2.1a (4 In / 1 Out eARC, 8K/4K, VRR/QFT/ALLM)、Dolby Atmos / DTS:X / AccuEQ",
        "尺寸重量：435 × 160 × 328 mm / 8.2 kg"
      ]
    },
    {
      id: "onkyo-tx-sr393",
      name: "ONKYO TX-SR393 5.2 聲道劇院擴大機",
      brand: "ONKYO",
      category: "audio",
      subcategory: "擴大機",
      featured: false,
      summary: "支援 4K/60p HDR (Dolby Vision/HDR10/HLG)、Dolby Atmos 與 AccuEQ 校正。",
      highlights: ["5.2 聲道 155W", "4K HDR / Dolby Vision", "AccuEQ 校正"],
      specs: [
        "聲道與輸出：5.2 聲道、155W/ch (6Ω) / 80W/ch (8Ω)、藍牙連線",
        "影像與音效：4K/60p HDR (HDR10/HLG/Dolby Vision/BT.2020)、Dolby Atmos / DTS:X / AccuEQ / AccuReflex",
        "尺寸重量：435 × 160 × 328 mm / 8.2 kg"
      ]
    },

    // --- 音響：PA 音響喇叭 ---
    {
      id: "cv-cvp-2153",
      name: "CERWIN-VEGA CVP-2153 雙 15 吋專業全音域喇叭",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "PA音響喇叭",
      featured: true,
      summary: "2000W 強悍演出級 PA 主喇叭，雙 15 吋低音單體展現 37Hz–20kHz 澎湃動態。",
      highlights: ["雙 15 吋低音", "2000W 功率", "101dB 高靈敏度"],
      specs: [
        "單體與頻響：雙 15 吋低音、37Hz – 20kHz 寬廣頻率響應",
        "功率與靈敏度：2000W、101dB、4Ω、重量 51 kg"
      ]
    },
    {
      id: "cv-int-152v2",
      name: "CERWIN-VEGA INT-152V2 15 吋二音路全音域喇叭",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "PA音響喇叭",
      featured: false,
      summary: "15 吋二音路全音域 PA 喇叭，環保木合板箱體與 90°×50° 精準擴散角。",
      highlights: ["15 吋 + 1 吋高音", "90°×50° 擴散角", "Speakon 專業接頭"],
      specs: [
        "架構：15 吋二音路全音域、1 吋高音、90°×50°、Speakon 接頭、環保木合板",
        "尺寸重量：H781 × WF470 × WB264 × D489 mm / 26.2 kg"
      ]
    },
    {
      id: "cv-int-118s",
      name: "CERWIN-VEGA INT-118S 18 吋超重低音喇叭",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "PA音響喇叭",
      featured: false,
      summary: "18 吋專業舞台超重低音，強化禮堂、演出與派對場域的低頻能量。",
      highlights: ["18 吋超重低音", "8Ω 阻抗", "4PIN Speakon × 2"],
      specs: [
        "規格：18 吋超重低音、8Ω、4PIN Speakon 接頭 × 2"
      ]
    },
    {
      id: "cv-cvxl-series",
      name: "CERWIN-VEGA CVXL 主動式 PA 喇叭系列 (112 / 115 / 215 / 118S / 218S)",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "PA音響喇叭",
      featured: true,
      summary: "高效能 D 類主動式全音域與 18 吋/雙 18 吋超重低音全系列，木質箱體搭配 TourShield 耐磨塗層。",
      highlights: ["D 類主動式放大", "TourShield 耐磨塗層", "全音域至雙 18 吋超低音"],
      specs: [
        "系列型號：CVXL-112 (12吋)、CVXL-115 (15吋)、CVXL-215 (雙15吋)、CVXL-118S (18吋超低音)、CVXL-218S (雙18吋超低音)",
        "箱體工藝：高密度木製外殼搭配專業巡演級 TourShield 塗層"
      ]
    },
    {
      id: "jts-wa1",
      name: "JTS WA-1 行動式音柱喇叭",
      brand: "JTS",
      category: "audio",
      subcategory: "PA音響喇叭",
      featured: false,
      price: "建議售價 $48,000 / 限時特價 $44,200",
      summary: "高機動行動擴音音柱系統，標配手握麥克風與專用背袋，適合商演、講座與戶外活動。",
      highlights: ["特價 $44,200", "標配手握麥克風", "可擴充發射器配件"],
      specs: [
        "參考售價：建議售價 NT$48,000 ｜ 限時特價 NT$44,200",
        "標準配備：手握麥克風 × 1、麥克風收納袋 × 1、音柱背袋 × 1",
        "選購配件：WA-1 後背包、UT-88G3 發射器、HW-1(V) 小型頭戴發射器"
      ]
    },
    {
      id: "tev-ta380",
      name: "TEV TA-380 80W 手提式無線擴音機",
      brand: "TEV",
      category: "audio",
      subcategory: "PA音響喇叭",
      featured: false,
      price: "參考售價 $15,500",
      summary: "6.5 吋 80W 同軸喇叭設計，結合數位 DSP 音訊處理與高效鋰電，教學簡報與戶外活動首選。",
      highlights: ["80W 輸出", "數位 DSP + 同軸喇叭", "高效鋰電池"],
      specs: [
        "參考售價：NT$15,500",
        "核心規格：6.5 吋 80W 手提式無線擴音機",
        "六大特色：數位科技、DSP 路線、同軸喇叭、功能齊全、綠色能源、高效鋰電"
      ]
    },
    {
      id: "hh-vri-c6",
      name: "HH VRI-C6 商業空間嵌頂喇叭",
      brand: "HH AUDIO",
      category: "audio",
      subcategory: "PA音響喇叭",
      featured: false,
      summary: "美觀隱藏式天花板嵌頂喇叭，適用於商場、辦公空間、圖書館與會議室背景廣播。",
      highlights: ["嵌頂隱藏安裝", "公共廣播 / BGM", "均勻聲場覆蓋"],
      specs: [
        "類型：商業與公共空間嵌頂式喇叭，適合天花板均勻擴聲與廣播系統整合"
      ]
    },
    {
      id: "sc-82",
      name: "SC-82 二音路低音反射式喇叭",
      brand: "SGC",
      category: "audio",
      subcategory: "PA音響喇叭",
      featured: false,
      summary: "二音路 2 單體低音反射式壁掛／室內擴聲喇叭，聲音清亮耐聽。",
      highlights: ["二音路 2 單體", "低音反射式箱體", "商業空間擴聲"],
      specs: [
        "架構：二音路 2 單體低音反射式設計，適用於教室、會議室與商業空間"
      ]
    },

    // --- 音響：家用音響喇叭 & 重低音 ---
    {
      id: "cv-xls215",
      name: "CERWIN-VEGA XLS-215 雙 15 吋三音路落地旗艦",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "家用音響喇叭",
      featured: true,
      summary: "美式經典旗艦三音路落地喇叭，搭載雙 15 吋低音、6.5 吋中音與 1 吋高音，500W 澎湃震撼。",
      highlights: ["雙 15 吋低音", "500W / 95.3dB", "52.6 kg 旗艦箱體"],
      specs: [
        "單體配置：1 吋高音 / 6.5 吋中音 / 雙 15 吋低音三音路落地",
        "頻率響應：45Hz–20kHz (-3dB) / 38Hz–20kHz (-10dB)",
        "電氣規格：500W、95.3dB、6Ω、分頻點 280Hz / 2.4kHz",
        "尺寸重量：H1260 × W430 × D535 mm / 52.6 kg"
      ]
    },
    {
      id: "cv-xls-family",
      name: "CERWIN-VEGA XLS 系列劇院喇叭 (XLS15 / XLS12 / XLS28 / XLS6)",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "家用音響喇叭",
      featured: false,
      summary: "涵蓋 15 吋、12 吋、雙 8 吋落地至 6.5 吋書架喇叭，完整建構高動態家庭劇院。",
      highlights: ["XLS15 (400W)", "XLS12 (300W)", "XLS28 / XLS6 完整陣容"],
      specs: [
        "XLS-15：單 15 吋三音路落地、400W、92.3dB、6Ω、38.5 kg",
        "XLS-12：單 12 吋三音路落地、300W、90.8dB、6Ω、25.4 kg",
        "XLS-28：雙 8 吋三音路落地、200W、89.8dB、6Ω、19.5 kg",
        "XLS-6：單 6.5 吋二音路書架、125W、85dB、6Ω、7.2 kg"
      ]
    },
    {
      id: "cv-sl-family",
      name: "CERWIN-VEGA SL 經典劇院系列 (SL-15 / SL-12 / SL-28 / SL-8 / SL-45C / SL-25C / SL-5M)",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "家用音響喇叭",
      featured: false,
      summary: "全系列落地主聲道、中央聲道與書架環繞喇叭，兼顧空間美學與美式強勁音壓。",
      highlights: ["15 吋至 5.25 吋全尺寸", "含 SL-45C / SL-25C 中置", "劇院多聲道絕配"],
      specs: [
        "落地款：SL-15 (15吋 400W 94dB)、SL-12 (12吋 300W 91dB)、SL-28 (雙8吋 300W 89dB)、SL-8 (8吋 150W 89dB)",
        "中置與書架：SL-45C (4×5.25吋 300W)、SL-25C (雙5吋 150W)、SL-5M (5.25吋 125W 書架)"
      ]
    },
    {
      id: "cv-la-family",
      name: "CERWIN-VEGA LA 時尚美聲系列 (LA365 / LA265 / LA44 / LA165 / LA24 / LA14 / LA110)",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "家用音響喇叭",
      featured: false,
      summary: "現代纖細箱體設計，涵蓋三音路落地、書架與 10 吋主動重低音 LA110，融入現代室內裝潢。",
      highlights: ["25Hz–20kHz 寬頻響", "含 LA110 主動重低音", "纖細美型落地與書架"],
      specs: [
        "落地三音路：LA365 (6.5吋 300W 25–20kHz)、LA265 (6.5吋 265W 28–20kHz)、LA44 (4吋 280W 26–20kHz)",
        "書架二音路：LA165 (6.5吋 150W)、LA24 (4吋 150W)、LA14 (4吋 110W)",
        "主動重低音：LA110 (10吋 200W 峰值、50–200Hz)"
      ]
    },
    {
      id: "klipsch-spl-series",
      name: "Klipsch SPL 重低音系列 (SPL-100 / SPL-120 / SPL-150)",
      brand: "Klipsch",
      category: "audio",
      subcategory: "Klipsch重低音喇叭",
      featured: false,
      summary: "標誌性古銅色 Cerametallic 陶瓷金屬低音單體搭配高效率 D 類擴大，最低下潛至 18Hz。",
      highlights: ["10 / 12 / 15 吋選擇", "最高 800W 峰值", "下潛至 18Hz / 122dB"],
      specs: [
        "SPL-100：10 吋 Cerametallic、200W RMS / 450W 峰值、27–125Hz、114dB、16.8 kg",
        "SPL-120：12 吋 Cerametallic、300W RMS / 600W 峰值、24–125Hz、118dB、20.4 kg",
        "SPL-150：15 吋 Cerametallic、400W RMS / 800W 峰值、18–125Hz、122dB、34.2 kg"
      ]
    },
    {
      id: "elac-sub-1020",
      name: "ELAC SUB-1020 10 吋主動式重低音",
      brand: "ELAC",
      category: "audio",
      subcategory: "ELAC重低音喇叭",
      featured: false,
      summary: "德國 ELAC 精準低頻美學，搭載 BASH 放大技術，為客廳劇院補足紮實沉穩低頻。",
      highlights: ["10 吋低音單體", "BASH 放大技術", "37–200Hz 頻響"],
      specs: [
        "單體與放大：10 吋重低音、BASH 放大電路、120W / 60W",
        "頻響與尺寸：37–200Hz、36.9 × 36.2 × 43.2 cm / 15.2 kg"
      ]
    },

    // --- 音響：麥克風 & 耳機藍牙 ---
    {
      id: "mipro-act-668",
      name: "MIPRO ACT-668 雙頻道 UHF 無線麥克風組",
      brand: "MIPRO",
      category: "audio",
      subcategory: "麥克風",
      featured: false,
      summary: "EIA 標準金屬機箱雙頻道系統，支援 UHF 480–960MHz 寬頻段與 >106dB(A) 超高訊噪比。",
      highlights: ["雙頻道 UHF 寬頻", "112 預設 + 8 自訂頻率", "SNR > 106dB(A)"],
      specs: [
        "接收機：雙頻道 EIA 標準機箱、UHF 480–960MHz、112 預設頻率 + 8 組自訂",
        "音訊表現：SNR > 106dB(A)、頻響 50Hz–18kHz",
        "發射器：手握式 30mW 輸出、140dB SPL、高對比 LCD 顯示"
      ]
    },
    {
      id: "mipro-act-series",
      name: "MIPRO ACT-3 / ACT-5 / ACT-7 / MH-80 無線麥克風系列",
      brand: "MIPRO",
      category: "audio",
      subcategory: "麥克風",
      featured: false,
      summary: "完整涵蓋會議、教學、禮堂到專業舞台演出等級的無線麥克風方案（手握/頭戴/領夾）。",
      highlights: ["ACT-3 / ACT-5 / ACT-7", "MH-80 無線麥克風", "多種收音頭可選"],
      specs: [
        "涵蓋型號：MIPRO ACT-3 系列、ACT-5 系列、ACT-7 系列、MH-80 無線麥克風",
        "適用場域：學校禮堂、企業簡報、宗教場館與專業舞台演出"
      ]
    },
    {
      id: "jts-wireless-series",
      name: "JTS 專業無線麥克風系統 (US-A8 / US-A1 / E-7 / RU-901Du / RU-12 / UF-20)",
      brand: "JTS",
      category: "audio",
      subcategory: "麥克風",
      featured: false,
      summary: "全系列 JTS 專業無線收發系統，從高 CP 值商用款至巡演級雙頻道系統一應俱全。",
      highlights: ["6 大系列完整供應", "抗干擾穩定傳輸", "支援頭戴/領夾/鵝頸"],
      specs: [
        "涵蓋型號：US-A8、US-A1 系列、E-7、RU-901Du、RU-12、UF-20 專業無線系統",
        "配件支援：可依需求搭配手握式、頭戴式、領夾式與鵝頸式麥克風"
      ]
    },
    {
      id: "tev-tr-2020",
      name: "TEV TR-2020 無線麥克風系統",
      brand: "TEV",
      category: "audio",
      subcategory: "麥克風",
      featured: false,
      summary: "穩定易用的無線麥克風系統，廣泛應用於教室、簡報室與社區活動中心。",
      highlights: ["穩定無線傳輸", "教學與會議適用", "好操作高耐用"],
      specs: [
        "型號：TEV TR-2020 無線麥克風系統，適用於中小型演講廳與簡報空間"
      ]
    },
    {
      id: "cv-mini-bt",
      name: "CERWIN-VEGA MINI 攜帶型藍牙喇叭",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "CERWIN-VEGA 耳機 藍牙喇叭",
      featured: false,
      summary: "藍牙 5.3 與 IPX4 防潑水設計，獨立 20W 低音 + 10W 高音 RMS，續航最長達 14 小時。",
      highlights: ["藍牙 5.3 / IPX4", "30W RMS 雙單體", "最長 14 小時續航"],
      specs: [
        "聲學輸出：20W 低音 + 10W 高音 RMS、頻響 63Hz–20kHz",
        "連線續航：藍牙 5.3、4800mAh 電池最長 14 小時播放、USB-C 充電、IPX4 防潑水",
        "尺寸重量：183 × 76 × 76 mm / 0.58 kg"
      ]
    },
    {
      id: "cv-hb1-hb2",
      name: "CERWIN-VEGA HB 1 / HB 2 專業監聽耳罩式耳機",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "CERWIN-VEGA 耳機 藍牙喇叭",
      featured: false,
      summary: "高解析低阻 24Ω 耳罩耳機，HB 2 更內建單向動圈麥克風，適合控台監聽與播報。",
      highlights: ["24Ω 易驅動", "10Hz–22kHz 寬頻", "HB 2 附動圈麥克風"],
      specs: [
        "HB 1：耳罩式耳機、24Ω、10Hz–20kHz、96dB、可拆卸卷線",
        "HB 2：附麥克風專業耳機、24Ω、10Hz–22kHz、96dB、315g；單向動圈麥克風 150Ω / -80dB / 100Hz–12kHz"
      ]
    },

    // --- 舞台燈光與特效 ---
    {
      id: "sgc-moving-head",
      name: "SGC 電腦搖頭光束／圖案／染色燈系列 (X1 / X5 / S6 / C3 / C4 / S-LED300)",
      brand: "SGC LIGHTING",
      category: "lighting",
      subcategory: "電腦燈",
      featured: true,
      summary: "全系列專業 DMX 電腦搖頭燈，涵蓋光束、圖案與 300W 染色效果，點燃大型舞台與宴會視覺張力。",
      highlights: ["140W – 300W 全規格", "光束 / 圖案 / 染色", "AC 100–240V 全電壓"],
      specs: [
        "光束燈：SGC X1 電腦搖頭光束燈、SGC X5 電腦搖頭光束燈 (180W)",
        "圖案與 LED 搖頭：SGC S6 LED 電腦搖頭燈 (140W)、SGC C3 (170W)、SGC C4 (260W)",
        "染色搖頭燈：SGC S-LED300-S-W 染色搖頭燈 (300W)"
      ]
    },
    {
      id: "sgc-stage-lights",
      name: "SGC 舞台成像燈 / PAR64 / 追蹤燈系列",
      brand: "SGC LIGHTING",
      category: "lighting",
      subcategory: "舞台燈",
      featured: false,
      summary: "涵蓋 150W COB 成像燈、220W/400W LED 追蹤燈、PAR64 36/54 顆及 RGBW 貝殼燈，演藝廳面光標準配備。",
      highlights: ["150W COB 成像燈", "220W / 400W 追蹤燈", "DMX512 精準控光"],
      specs: [
        "SGC LED 成像燈：150W COB、3200K/6500K、CRI>85、19°/26°/36°/50°、DMX512",
        "追蹤燈：SGC LED 220W 追蹤燈 (11–18°, 13kg)、SGC LED FOLLOW 400 追蹤燈 (400W LED)",
        "PAR64 與貝殼燈：LED PAR64 3W 36 顆 (7CH, 3.8kg) / 54 顆 (360W)、LED 貝殼燈 (15W RGBW, 8CH)"
      ]
    },
    {
      id: "sgc-laser-mlrg500",
      name: "SGC MLRG500 RGB 全彩動畫雷射燈",
      brand: "SGC LIGHTING",
      category: "lighting",
      subcategory: "雷射燈",
      featured: false,
      summary: "搭載 25KPPS 高速振鏡與 RGB 三原色雷射模組，支援 DMX512 與電腦動畫編程控制。",
      highlights: ["RGB 全彩動畫", "25KPPS 掃描振鏡", "DMX512 / PC 控制"],
      specs: [
        "雷射功率：Red 100mW (635nm) / Green 100mW (532nm) / Blue 400mW (450nm)",
        "控制介面：25KPPS 高速振鏡、支援 DMX512 與 PC 動畫控制"
      ]
    },
    {
      id: "sgc-effects",
      name: "SGC 舞台效果燈系列 (16合1魔球螢火蟲 / IGB-B01-9 / IGB-B28)",
      brand: "SGC LIGHTING",
      category: "lighting",
      subcategory: "效果燈",
      featured: false,
      summary: "多款舞台氛圍效果燈：16 合 1 魔球螢火蟲燈、IGB-B01-9 小魔球、IGB-B28 藍光飛碟與 SGC 效果燈，支援聲控與自動模式。",
      highlights: ["16 合 1 魔球螢火蟲", "IGB-B01-9 小魔球", "IGB-B28 藍光飛碟"],
      specs: [
        "SGC 16 合 1 魔球螢火蟲燈：雷射 + LED、支援自動 / 頻閃 / 停止轉動 / 聲控模式",
        "SGC IGB-B01-9 小魔球：聲控 / 自動 / 爆閃 / 遙控",
        "SGC IGB-B28 飛碟：藍光飛碟效果燈，另備多款 SGC 效果燈具"
      ]
    },
    {
      id: "sgc-fog-mirror",
      name: "SGC 專業鏡球與煙霧特效系列 (鏡球 6\"–48\" / 煙霧機 / 地煙機 / 泡沫機)",
      brand: "SGC LIGHTING",
      category: "lighting",
      subcategory: "煙霧機/鏡球",
      featured: false,
      summary: "全尺寸專業舞台鏡球（6\" 至 48\" 含專用馬達）與煙霧機、地煙機、泡沫機，完整襯托光束與舞台層次。",
      highlights: ["6\" / 12\" / 16\" / 20\" / 48\" 鏡球", "AC 110V/220V 馬達", "煙霧機 / 地煙機 / 泡沫機"],
      specs: [
        "SGC 鏡球：6\" / 12\" / 16\" / 20\" / 48\" 全尺寸供應，搭配 AC 110V / 220V 專用旋轉馬達",
        "特效機系列：SGC 煙霧機、SGC 地煙機、SGC 泡沫機，適合演藝舞台、婚宴進場與派對場域"
      ]
    },

    // --- 投影機 ---
    {
      id: "sgc-projector-pro",
      name: "商用與工程級高流明投影機規劃（客製整合）",
      brand: "SGC PROJECTOR",
      category: "projector",
      subcategory: "投影機",
      featured: false,
      summary: "提供會議室、學校階梯教室與演藝空間之高流明工程雷射投影機、超短焦投影與電動銀幕整合規劃，歡迎洽詢最新型號與現場勘查。",
      highlights: ["高流明雷射工程投影", "電動銀幕與吊架施工", "視訊矩陣與音響同步整合"],
      specs: [
        "規劃項目：商用簡報投影機、高流明雷射工程投影機、電動／張力銀幕與隱藏式升降吊架",
        "整合服務：依現場投射距離、環境照度與銀幕尺寸提供客製選型與現場施工調校"
      ]
    },

    // --- 會議系統 ---
    {
      id: "sgc-dts8100",
      name: "SGC DTS8100 數位會議系統 (主機 / 主席 / 列席)",
      brand: "SGC CONFERENCE",
      category: "conference",
      subcategory: "SGC數位會議",
      featured: true,
      summary: "全數位會議主機搭配 DTS8100C 桌上型主席與 DTS8100D 列席鵝頸麥克風，抗干擾且語音清晰。",
      highlights: ["DTS8100 數位主機", "DTS8100C 主席機", "DTS8100D 列席機"],
      specs: [
        "系統組成：DTS8100 數位會議主機 + DTS8100C 桌上型主席麥克風 + DTS8100D 桌上型列席麥克風",
        "適用場域：政府機關、學校會議廳、企業董事會與多功能研討室"
      ]
    },
    {
      id: "sgc-dsc7200",
      name: "SGC DSC-7200 會議系統 (主機 / 主席 / 列席)",
      brand: "SGC CONFERENCE",
      category: "conference",
      subcategory: "SGC 會議系統",
      featured: false,
      summary: "高穩定性桌上型會議擴聲系統，架構簡潔易於擴充，滿足各類會議發言管理需求。",
      highlights: ["DSC-7200 會議主機", "主席優先發言控制", "清晰指向性收音"],
      specs: [
        "系統組成：DSC-7200 會議主機 + 桌上型主席麥克風 + 桌上型列席麥克風",
        "系統特色：穩定串接架構，可與 LED 電視牆及現場音響無縫整合"
      ]
    },
    {
      id: "sgc-eink-nameplate",
      name: "7.3 吋全彩 E-Ink Spectra 6 智慧電子桌牌",
      brand: "SGC CONFERENCE",
      category: "conference",
      subcategory: "電子桌牌",
      featured: true,
      summary: "六色電子紙雙面顯示含筆槽設計，透過 BLE 5.0 / NFC 與 E-sign App 秒速更新與會者名牌，無紙化環保首選。",
      highlights: ["7.3 吋 E-Ink 六色", "雙面顯示含筆槽", "AAA 電池續航 8 個月"],
      specs: [
        "顯示螢幕：7.3 吋 E Ink Spectra 6 (800×480，支援黑/白/紅/黃/藍/綠六色)，雙面顯示含筆槽",
        "連線更新：E-sign App (Android 7.0+)、支援 BLE 5.0 藍牙與 NFC 近場快速寫入",
        "續航與機身：AAA × 2 電池續航約 8 個月 (每日更新 4 次)、173.8 × 141.8 × 73.6 mm / 206 g"
      ]
    },

    // --- 各類線材 ---
    {
      id: "cmp-cel001",
      name: "CMP CEL001 專業 24AWG 麥克風訊號線",
      brand: "CMP CABLE",
      category: "cable",
      subcategory: "麥克風線",
      featured: false,
      summary: "高純度 24AWG 導體規格與優質屏蔽層，確保長距離工程佈線低雜訊、訊號純淨穩定。",
      highlights: ["24AWG 導體規格", "工程佈線級屏蔽", "低損耗純淨傳輸"],
      specs: [
        "型號與規格：CMP CEL001 麥克風線，導體規格 24AWG，適用於專業錄音、舞台與會議工程配線"
      ]
    }
  ],

  cases: [
    {
      id: "case-erlin-led",
      title: "二林圖書館｜LED 電視牆建置工程",
      category: "led",
      categoryLabel: "LED 電視牆",
      location: "彰化縣二林鎮",
      year: "2024",
      image: "assets/images/hero-led-wall.jpg",
      summary: "為二林圖書館公共演藝與閱讀活動空間導入室內高解析全彩 LED 電視牆，打造高亮度、零接縫的多媒體視覺主牆。",
      highlights: ["無縫室內全彩 LED", "簡報與活動雙模式", "整合館內燈光音響"]
    },
    {
      id: "case-sanhao-led",
      title: "三好場域｜大型室內 LED 電視牆",
      category: "led",
      categoryLabel: "LED 電視牆",
      location: "台灣中部",
      year: "2022",
      image: "assets/images/showcase-led-lobby.jpg",
      summary: "高規格商業宴會與接待場域 LED 電視牆工程，強化視覺層次與色彩還原，提升活動與品牌發表會的專業氣勢。",
      highlights: ["大尺寸主視覺牆", "高對比廣視角", "快速維護結構"]
    },
    {
      id: "case-zhuwei-led",
      title: "竹圍預售屋接待中心｜LED 視覺展示牆",
      category: "led",
      categoryLabel: "LED 電視牆",
      location: "新北市竹圍",
      year: "2020",
      image: "assets/images/showcase-led-lobby.jpg",
      summary: "專為建案接待中心規劃細膩室內全彩 LED 電視牆，清晰呈現建築 3D 動畫與品牌形象影片，大幅提升賞屋質感。",
      highlights: ["細膩室內顯示", "高彩度建築視覺", "無縫嵌入裝潢"]
    },
    {
      id: "case-taiping-led",
      title: "太平工業區金曲場域｜LED 電視牆與現場測試",
      category: "led",
      categoryLabel: "LED 電視牆",
      location: "台中市太平區",
      year: "2021",
      image: "assets/images/hero-led-wall.jpg",
      summary: "從鋼構架設、模組校平到視訊訊號整合全程自建施工，並執行完整現場老化與動態畫面測試交付。",
      highlights: ["完整現場施工測試", "客製化結構安裝", "高穩定電源配置"]
    },
    {
      id: "case-stage-led-sync",
      title: "多功能演藝廳｜LED 電視牆 × 舞台燈光聯動測試",
      category: "led",
      categoryLabel: "LED 電視牆",
      location: "台灣中部",
      year: "2024",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "整合大型舞台 LED 背景牆與 SGC 電腦搖頭燈光系統，透過現場實機光影聯動測試，呈現震撼的視聽演出效果。",
      highlights: ["LED + 電腦燈聯動", "攝影級高刷新率", "多角度實機驗收"]
    },
    {
      id: "case-commercial-led",
      title: "商業旗艦空間｜客製化全彩 LED 電視牆工程",
      category: "led",
      categoryLabel: "LED 電視牆",
      location: "台灣",
      year: "2024",
      image: "assets/images/showcase-led-lobby.jpg",
      summary: "針對高人流商業空間規劃長時穩定運作的 LED 電視牆，執行多階段亮暗場與動態影片現場檢驗。",
      highlights: ["長時間高穩定運作", "動態影像實機校準", "完善售後維護"]
    },
    {
      id: "case-changhua-girls",
      title: "彰化女中｜全數位智慧會議系統建置",
      category: "conference",
      categoryLabel: "會議系統案例",
      location: "彰化市",
      year: "2021",
      image: "assets/images/showcase-conference.jpg",
      summary: "為彰化女中會議廳規劃安裝多席次桌上型主席與列席會議麥克風系統，達成清晰無回授的高品質校務會議體驗。",
      highlights: ["主席優先發言管理", "高清晰語音收音", "隱藏式美觀佈線"]
    },
    {
      id: "case-erlin-av",
      title: "二林圖書館｜演藝空間燈光音響整合工程",
      category: "av",
      categoryLabel: "燈光音響施工",
      location: "彰化縣二林鎮",
      year: "2024",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "同步規劃館內舞台面光、PAR 燈與專業 PA 擴聲系統，讓藝文講座、親子劇場與音樂發表皆具備專業級聲光表現。",
      highlights: ["專業 PA 聲場調校", "舞台燈光吊掛施工", "簡易化場景控制"]
    },
    {
      id: "case-ocu-b2",
      title: "僑光科技大學 B2 會議室｜視聽音響系統工程",
      category: "av",
      categoryLabel: "燈光音響施工",
      location: "台中市西屯區",
      year: "2023",
      image: "assets/images/showcase-conference.jpg",
      summary: "針對校園階梯式 B2 會議與簡報空間量身設計擴聲角度與無線麥克風系統，確保前後排聽眾皆享有一致清晰度。",
      highlights: ["校園會議室聲學優化", "高穩定無線收音", "簡潔中控操作"]
    },
    {
      id: "case-fvac-plaza",
      title: "九族文化村廣場｜戶外大型燈光音響施工",
      category: "av",
      categoryLabel: "燈光音響施工",
      location: "南投縣魚池鄉",
      year: "2021",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "於大型戶外觀光表演廣場完成高音壓耐候 PA 音響與戶外舞台燈光架設，滿足全天候大型表演與節慶活動需求。",
      highlights: ["戶外大型廣場擴聲", "耐候安全吊掛工程", "高亮度演出燈光"]
    },
    {
      id: "case-island-share",
      title: "群島－海悅共享空間｜質感影音燈光規劃",
      category: "av",
      categoryLabel: "燈光音響施工",
      location: "台中市",
      year: "2020",
      image: "assets/images/showcase-hifi.jpg",
      summary: "結合現代共享空間裝潢美學，導入低干擾高音質背景音樂、活動擴聲與氛圍燈光系統，兼顧商務與展演彈性。",
      highlights: ["融入室內裝潢美學", "多區背景音樂切換", "展演活動即開即用"]
    },
    {
      id: "case-venue-lighting-test",
      title: "大型活動場館｜電腦燈光系統建置與實測",
      category: "av",
      categoryLabel: "燈光音響施工",
      location: "台灣中部",
      year: "2024",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "導入 SGC 電腦搖頭光束燈、成像燈與 DMX512 燈控系統，完成現場多組燈光場景編程與實機測試交付。",
      highlights: ["DMX512 場景編程", "光束與染色層次", "實機點亮驗收"]
    },
    {
      id: "case-multi-av",
      title: "企業多功能視聽廳｜燈光音響整體統包",
      category: "av",
      categoryLabel: "燈光音響施工",
      location: "台灣中部",
      year: "2023",
      image: "assets/images/showcase-hifi.jpg",
      summary: "由場勘規劃、配線拉管至機櫃整合一條龍完成，為企業打造結合教育訓練、尾牙活動與高規格放映的視聽空間。",
      highlights: ["機櫃專業整線施工", "影音燈光一站統合", "專人教學與保固"]
    }
  ]
};
