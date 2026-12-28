/* ==========================================================================
   SGC 新晶成國際企業有限公司 — Complete Standalone Product & Case Catalog
   104 individual products faithfully migrated & refined from sgc-system.com.tw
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

  categoryImages: {
    led: "assets/images/hero-led-wall.jpg",
    audio: "assets/images/showcase-hifi.jpg",
    lighting: "assets/images/showcase-stage-av.jpg",
    projector: "assets/images/showcase-led-lobby.jpg",
    conference: "assets/images/showcase-conference.jpg",
    cable: "assets/images/showcase-stage-av.jpg"
  },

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
        { code: "P1.2", spacing: "1.2 mm", distance: "1.2 – 3.5 公尺", brightness: "600 – 800 nits", refresh: "≥ 3840 Hz 攝影無水波紋", usage: "指揮監控中心、企業董事會議室、電視台攝影棚、旗艦精品展廳" },
        { code: "P1.5", spacing: "1.5 mm", distance: "1.5 – 5 公尺", brightness: "600 – 800 nits", refresh: "≥ 3840 Hz 高灰階顯示", usage: "企業總部接待大廳、大型會議簡報廳、銀行與證券中心" },
        { code: "P1.8", spacing: "1.8 mm", distance: "1.8 – 6 公尺", brightness: "600 – 900 nits", refresh: "≥ 3840 Hz 高對比廣視角", usage: "多功能視聽室、預售屋接待中心、圖書館與文化展館" }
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
        { code: "P2", spacing: "2.0 mm", distance: "2 – 8 公尺", brightness: "800 – 1,000 nits", refresh: "≥ 3840 Hz 穩定顯示", usage: "大型會議廳、飯店宴會廳、精品商場形象主牆、多功能教室" },
        { code: "P2.5", spacing: "2.5 mm", distance: "2.5 – 10 公尺", brightness: "800 – 1,000 nits", refresh: "≥ 3840 Hz 廣視角色彩一致", usage: "學校禮堂、演講廳、婚慶 LED 電視牆、企業教育訓練中心" },
        { code: "P3", spacing: "3.0 mm", distance: "3 – 12 公尺", brightness: "900 – 1,200 nits", refresh: "≥ 1920 / 3840 Hz", usage: "大型宴會廳、購物中心中庭、舞台背景電視牆、售票大廳" },
        { code: "P4", spacing: "4.0 mm", distance: "4 – 16 公尺", brightness: "1,000 – 1,200 nits", refresh: "≥ 1920 Hz 高耐用架構", usage: "大型體育館、演出舞台、商場大型視覺看板" }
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
        { code: "P2.5", spacing: "2.5 mm", distance: "2.5 – 12 公尺", brightness: "4,500 – 5,000 nits", refresh: "IP65 防護 / ≥ 3840 Hz", usage: "半戶外精品櫥窗、近距離戶外形象牆、智慧商街數位看板" },
        { code: "P3", spacing: "3.0 mm", distance: "3 – 15 公尺", brightness: "4,500 – 5,500 nits", refresh: "IP65 防護 / 高對比面罩", usage: "園區廣場舞台、品牌旗艦店外牆、接待中心戶外屏" },
        { code: "P4", spacing: "4.0 mm", distance: "4 – 20 公尺", brightness: "5,000 – 5,500 nits", refresh: "IP65 全天候防水防塵", usage: "大型娛樂廣場、車站入口看板、戶外活動演出電視牆" },
        { code: "P5", spacing: "5.0 mm", distance: "5 – 25 公尺", brightness: "5,500 – 6,000 nits", refresh: "IP65 節能散熱箱體", usage: "體育競賽場館、企業園區門口大型顯示屏、商場外牆" },
        { code: "P6", spacing: "6.0 mm", distance: "6 – 30 公尺", brightness: "5,500 – 6,500 nits", refresh: "IP65 抗風雨結構", usage: "大型廣場看板、機場與交通樞紐資訊顯示牆" },
        { code: "P8", spacing: "8.0 mm", distance: "8 – 40 公尺", brightness: "6,000 – 7,000 nits", refresh: "IP65 遠距高亮度輸出", usage: "大型戶外廣告牆、體育館記分與轉播主屏" },
        { code: "P10", spacing: "10.0 mm", distance: "10 – 50+ 公尺", brightness: "6,500 – 7,500 nits", refresh: "IP65 超遠距高穩定顯示", usage: "建築外牆巨型電視牆、高速公路與大型地標看板" }
      ],
      venues: ["大型娛樂廣場", "體育場館", "競賽場館", "機場與車站", "建築外牆看板", "戶外演出舞台"]
    }
  },

  categories: [
    { id: "all", label: "全部產品" },
    { id: "led", label: "LED電視牆" },
    { id: "audio", label: "音響" },
    { id: "lighting", label: "燈光" },
    { id: "conference", label: "會議系統" },
    { id: "projector", label: "投影機" },
    { id: "cable", label: "各類線材" }
  ],

  productMenu: [
    {
      id: "led",
      label: "LED電視牆",
      href: "products.html?cat=led",
      children: [
        { label: "LED電視牆 全系列型號", href: "products.html?cat=led&sub=" + encodeURIComponent("LED電視牆") },
        { label: "室內小間距 P1.2", href: "product.html?id=led-fine-p12" },
        { label: "室內小間距 P1.5", href: "product.html?id=led-fine-p15" },
        { label: "室內小間距 P1.8", href: "product.html?id=led-fine-p18" },
        { label: "室內全彩 P2 / P2.5 / P3 / P4", href: "product.html?id=led-indoor-p25" },
        { label: "戶外全彩 P2.5 – P10", href: "product.html?id=led-outdoor-full" },
        { label: "LED 規格選型與試算專區", href: "led-wall.html" }
      ]
    },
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
      id: "projector",
      label: "投影機",
      href: "products.html?cat=projector",
      children: []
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
    /* ======================================================================
       LED 電視牆 (8 models)
       ====================================================================== */
    {
      id: "led-fine-p12",
      name: "SGC 室內小間距 LED 電視牆 P1.2",
      brand: "SGC LED",
      category: "led",
      subcategory: "LED電視牆",
      image: "assets/images/hero-led-wall.jpg",
      summary: "1.2mm 超微點間距旗艦型號，近距離觀看毫無顆粒感，專為指揮監控中心與企業董事會議室打造。",
      highlights: ["點間距 1.2 mm", "最佳觀距 1.2–3.5m", "≥ 3840 Hz 高刷新"],
      specs: [
        "點間距規格：P1.2（相鄰燈珠中心距 1.2 mm，像素密度極高）",
        "建議最佳觀賞距離：1.2 – 3.5 公尺",
        "亮度與刷新率：600 – 800 nits、≥ 3840 Hz 攝影無水波紋",
        "適用場域：指揮監控中心、企業董事會議室、銀行與證券中心、精品旗艦展廳",
        "整合服務：含現場場勘、鋼構安裝、視訊處理器整合與色彩均勻校準"
      ]
    },
    {
      id: "led-fine-p15",
      name: "SGC 室內小間距 LED 電視牆 P1.5",
      brand: "SGC LED",
      category: "led",
      subcategory: "LED電視牆",
      image: "assets/images/hero-led-wall.jpg",
      summary: "1.5mm 高解析無縫拼接 LED 顯示牆，完美平衡超清畫質與企業專案預算。",
      highlights: ["點間距 1.5 mm", "最佳觀距 1.5–5m", "高灰階廣視角"],
      specs: [
        "點間距規格：P1.5（相鄰燈珠中心距 1.5 mm）",
        "建議最佳觀賞距離：1.5 – 5 公尺",
        "亮度與刷新率：600 – 800 nits、≥ 3840 Hz 高灰階顯示",
        "適用場域：企業總部接待大廳、大型會議簡報廳、銀行、證券中心、展場展館"
      ]
    },
    {
      id: "led-fine-p18",
      name: "SGC 室內小間距 LED 電視牆 P1.8",
      brand: "SGC LED",
      category: "led",
      subcategory: "LED電視牆",
      image: "assets/images/showcase-led-lobby.jpg",
      summary: "1.8mm 室內小間距熱門主力型號，廣泛導入預售屋接待中心、圖書館與多功能視聽室。",
      highlights: ["點間距 1.8 mm", "最佳觀距 1.8–6m", "無縫嵌入裝潢"],
      specs: [
        "點間距規格：P1.8（相鄰燈珠中心距 1.8 mm）",
        "建議最佳觀賞距離：1.8 – 6 公尺",
        "亮度與刷新率：600 – 900 nits、≥ 3840 Hz 高對比廣視角",
        "適用場域：預售屋展示中心、圖書館、文化展館、多功能視聽室與企業簡報廳"
      ]
    },
    {
      id: "led-indoor-p2",
      name: "SGC 室內全彩 LED 電視牆 P2",
      brand: "SGC LED",
      category: "led",
      subcategory: "LED電視牆",
      image: "assets/images/showcase-led-lobby.jpg",
      summary: "2.0mm 室內全彩主力機型，色彩飽和均勻，適合大型會議廳、飯店宴會廳與商場形象主牆。",
      highlights: ["點間距 2.0 mm", "最佳觀距 2–8m", "800–1000 nits"],
      specs: [
        "點間距規格：P2（相鄰燈珠中心距 2.0 mm）",
        "建議最佳觀賞距離：2 – 8 公尺",
        "亮度與刷新率：800 – 1,000 nits、≥ 3840 Hz 穩定顯示",
        "適用場域：大型會議廳、酒店宴會廳、精品商場、學校多功能室"
      ]
    },
    {
      id: "led-indoor-p25",
      name: "SGC 室內全彩 LED 電視牆 P2.5",
      brand: "SGC LED",
      category: "led",
      subcategory: "LED電視牆",
      image: "assets/images/showcase-led-lobby.jpg",
      summary: "2.5mm 高 CP 值室內全彩規格，為學校禮堂、演講廳與婚慶 LED 電視牆最受歡迎的型號。",
      highlights: ["點間距 2.5 mm", "禮堂婚慶主力", "支援聲光同步"],
      specs: [
        "點間距規格：P2.5（相鄰燈珠中心距 2.5 mm）",
        "建議最佳觀賞距離：2.5 – 10 公尺",
        "亮度與刷新率：800 – 1,000 nits、廣視角色彩一致",
        "適用場域：學校禮堂、演講廳、婚慶 LED 電視牆、企業教育訓練中心"
      ]
    },
    {
      id: "led-indoor-p3",
      name: "SGC 室內全彩 LED 電視牆 P3",
      brand: "SGC LED",
      category: "led",
      subcategory: "LED電視牆",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "3.0mm 大尺寸室內演藝與中庭主牆首選，兼顧高亮度表現與極佳維護便利性。",
      highlights: ["點間距 3.0 mm", "最佳觀距 3–12m", "900–1200 nits"],
      specs: [
        "點間距規格：P3（相鄰燈珠中心距 3.0 mm）",
        "建議最佳觀賞距離：3 – 12 公尺",
        "亮度範圍：900 – 1,200 nits",
        "適用場域：大型宴會廳、購物中心中庭、舞台背景電視牆、售票大廳"
      ]
    },
    {
      id: "led-indoor-p4",
      name: "SGC 室內全彩 LED 電視牆 P4",
      brand: "SGC LED",
      category: "led",
      subcategory: "LED電視牆",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "4.0mm 大型場館室內全彩顯示屏，高耐用箱體結構適合體育館與大型演出舞台。",
      highlights: ["點間距 4.0 mm", "最佳觀距 4–16m", "高耐用架構"],
      specs: [
        "點間距規格：P4（相鄰燈珠中心距 4.0 mm）",
        "建議最佳觀賞距離：4 – 16 公尺",
        "亮度範圍：1,000 – 1,200 nits",
        "適用場域：大型體育館、競賽場館、演出舞台與大型商場視覺看板"
      ]
    },
    {
      id: "led-outdoor-full",
      name: "SGC 戶外全彩防水 LED 電視牆 (P2.5 – P10)",
      brand: "SGC LED",
      category: "led",
      subcategory: "LED電視牆",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "全天候 IP65 防塵防水與日照級高亮度輸出，滿足大型娛樂廣場、車站、機場與建築外牆看板。",
      highlights: ["P2.5/P3/P4/P5/P6/P8/P10", "4500–7500 nits", "IP65 全天候防護"],
      specs: [
        "常用型號：戶外全彩 P2.5、P3、P4、P5、P6、P8、P10 全系列供應",
        "亮度表現：4,500 – 7,500 nits 強光日照清晰可視",
        "防護等級：IP65 防水防塵抗風雨箱體設計",
        "適用場域：大型娛樂廣場、體育場館、競賽場館、機場、車站、戶外演出與商業外牆"
      ]
    },

    /* ======================================================================
       音響 > 混音機 (7 models)
       ====================================================================== */
    {
      id: "qsc-touchmix-8",
      name: "QSC TOUCH MIX-8 數位混音機",
      brand: "QSC",
      category: "audio",
      subcategory: "混音機",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "8 組 MIC/LINE + 2 組立體線性輸入，內建 4 組 DSP 效果器與 Wi-Fi 行動裝置遙控。",
      highlights: ["8+2 通道輸入", "4 組 DSP 效果器", "Wi-Fi 行動遙控"],
      specs: [
        "輸入通道：8 組 MIC/LINE 輸入 + 2 組立體線性 LINE 輸入",
        "音訊等化：每軌 4 頻段參數 EQ、高低通濾波、音頻閘與壓縮器",
        "效果與輸出處理：4 組 DSP、1/3 音程 GEQ、限制器、延遲與陷波濾波",
        "群組與供電：8 組 DCA、8 組 MUTE GROUP、每軌獨立 48V 幻象電源",
        "遠端遙控：隨附 USB Wi-Fi 轉接器，支援平板／手機無線遙控"
      ]
    },
    {
      id: "qsc-touchmix-16",
      name: "QSC TOUCHMIX-16 數位混音機",
      brand: "QSC",
      category: "audio",
      subcategory: "混音機",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "16 組 MIC/LINE + 2 組立體輸入，精巧體積蘊含完整現場調音與無線遙控機能。",
      highlights: ["16+2 通道輸入", "每軌 48V 幻象電源", "4 組 DSP + Wi-Fi"],
      specs: [
        "輸入通道：16 組 MIC/LINE 輸入 + 2 組立體線性 LINE 輸入",
        "音訊處理：4 頻段參數 EQ、高低通濾波、音頻閘、壓縮器與 1/3 音程 GEQ",
        "群組控制：8 DCA、8 MUTE GROUP、4 組 DSP 效果器、每軌 48V 幻象電源",
        "遠端操控：支援 Wi-Fi 行動裝置無線控制（附 USB Wi-Fi 轉接器）"
      ]
    },
    {
      id: "qsc-touchmix-30-pro",
      name: "QSC TOUCHMIX-30 PRO 旗艦數位混音機",
      brand: "QSC",
      category: "audio",
      subcategory: "混音機",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "32 通道輸入配備 10 吋彩色觸控螢幕、120 組預設參數與反回饋／空間調校精靈。",
      highlights: ["32 通道輸入", "10 吋彩色觸控", "6 組 DSP / DAW 支援"],
      specs: [
        "輸入配置：32 組輸入（24 MIC/LINE + 6 LINE + 1 立體 USB 放音）",
        "觸控與預設：10 吋彩色電容觸控螢幕、內建 120 組專業預設參數",
        "智慧調校：內建反回饋精靈與空間聲學調校功能",
        "群組與擴充：8 DCA / 8 MUTE / 8 SUB GROUP、6 組 DSP、Wi-Fi 遠端控制、支援 DAW 與機櫃安裝"
      ]
    },
    {
      id: "cv-cvm8",
      name: "CERWIN-VEGA CVM8 8 通道混音機",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "混音機",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "8 通道前級混音機，整合 3 段 EQ、高通濾波壓縮器、USB/SD 錄放與藍牙播放。",
      highlights: ["8 通道前級", "藍牙 + USB/SD 錄放", "高品質 DSP"],
      specs: [
        "輸入架構：8 通道前級混音機",
        "音訊處理：3 段 EQ、高通濾波與可調壓縮器、高品質內建 DSP",
        "多媒體播放：內建 USB/SD 錄放介面與藍牙無線播放器"
      ]
    },
    {
      id: "cv-cvm10",
      name: "CERWIN-VEGA CVM10 10 通道混音機",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "混音機",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "10 通道前級混音機，結合藍牙串流、USB/SD 錄放與高通濾波可調壓縮器。",
      highlights: ["10 通道前級", "3 段 EQ + 壓縮器", "內建藍牙與 DSP"],
      specs: [
        "輸入架構：10 通道前級混音機",
        "音訊處理：3 段 EQ、高通濾波、可調壓縮器、高品質 DSP 效果器",
        "多媒體介面：USB/SD 錄放功能與藍牙播放"
      ]
    },
    {
      id: "cv-cvm12",
      name: "CERWIN-VEGA CVM12 12 通道混音機",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "混音機",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "12 通道前級混音機，適用於中小型活動場地、餐廳駐唱與多功能會議室。",
      highlights: ["12 通道前級", "USB/SD 錄放", "藍牙 + 高品質 DSP"],
      specs: [
        "輸入架構：12 通道前級混音機",
        "音訊處理：3 段 EQ、高通濾波、可調壓縮器、高品質 DSP",
        "多媒體機能：支援 USB/SD 錄音播放與藍牙無線播放"
      ]
    },
    {
      id: "cv-cvm16",
      name: "CERWIN-VEGA CVM16 16 通道混音機",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "混音機",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "16 通道前級混音機，滿足多麥克風與樂器同步混音，內建藍牙與專業 DSP。",
      highlights: ["16 通道前級", "高通濾波壓縮", "藍牙 / USB / SD"],
      specs: [
        "輸入架構：16 通道前級混音機",
        "音訊處理：3 段 EQ、高通濾波與可調壓縮器、高品質 DSP",
        "多媒體播放：內建 USB/SD 錄放模組與藍牙播放器"
      ]
    },

    /* ======================================================================
       音響 > 擴大機 (9 models)
       ====================================================================== */
    {
      id: "onkyo-tx-rz70",
      name: "ONKYO TX-RZ70 11.2 聲道旗艦環繞擴大機",
      brand: "ONKYO",
      category: "audio",
      subcategory: "擴大機",
      image: "assets/images/showcase-hifi.jpg",
      summary: "11.2 聲道 Class AB 旗艦環繞擴大機，搭載 ESS Sabre DAC、IMAX Enhanced、THX 與 Dirac Live。",
      highlights: ["11.2 聲道 Class AB", "ESS Sabre DAC", "7 入 3 出 8K HDMI 2.1"],
      specs: [
        "聲道與輸出：11.2 聲道 Class AB、140W × 11 (8Ω) / 210W (6Ω)",
        "解碼與認證：ESS Sabre DAC、IMAX Enhanced、THX 認證、Dirac Live、Auro-3D、Roon Ready",
        "影音介面：7 組 HDMI 輸入 / 3 組輸出（支援 eARC、8K/4K、HDMI 2.1）",
        "尺寸與重量：435 × 201.5 × 480 mm / 22 kg"
      ]
    },
    {
      id: "onkyo-tx-rz50",
      name: "ONKYO TX-RZ50 9.2 聲道環繞擴大機",
      brand: "ONKYO",
      category: "audio",
      subcategory: "擴大機",
      image: "assets/images/showcase-hifi.jpg",
      summary: "9.2 聲道高電流劇院核心，單聲道輸出達 250W (6Ω)，輕鬆駕馭大型落地主喇叭。",
      highlights: ["9.2 聲道", "250W/ch (6Ω)", "14 kg 紮實機體"],
      specs: [
        "聲道與功率：9.2 聲道、250W/ch (6Ω) / 120W/ch (8Ω)",
        "電源功耗：850W 額定功耗",
        "尺寸與重量：435 × 201.5 × 398 mm / 14 kg"
      ]
    },
    {
      id: "onkyo-tx-nr7100",
      name: "ONKYO TX-NR7100 9.2 聲道認證劇院擴大機",
      brand: "ONKYO",
      category: "audio",
      subcategory: "擴大機",
      image: "assets/images/showcase-hifi.jpg",
      summary: "支援 7.2.2 / 5.2.4 全景聲、Dirac Live 空間校正、THX / IMAX Enhanced 與 8K HDMI 2.1。",
      highlights: ["9.2 聲道 220W", "Dirac Live 校正", "8K/60p · 4K/120p"],
      specs: [
        "聲道與功率：9.2 聲道 (7.2.2 / 5.2.4)、220W (6Ω, 1ch)",
        "認證與音效：Dolby Atmos、DTS:X、IMAX Enhanced、THX 認證、Dirac Live",
        "影像與串流：HDMI 2.1 (8K/60p、4K/120p、HDR)、Sonos / Chromecast / AirPlay 2 / DTS Play-Fi",
        "尺寸與重量：435 × 173.5 × 379.5 mm / 10.4 kg"
      ]
    },
    {
      id: "onkyo-tx-nr6100",
      name: "ONKYO TX-NR6100 7.2 聲道 THX Select 擴大機",
      brand: "ONKYO",
      category: "audio",
      subcategory: "擴大機",
      image: "assets/images/showcase-hifi.jpg",
      summary: "THX Select 認證 7.2 聲道環繞擴大機，支援 8K/60p、4K/120p VRR 與多平台智慧串流。",
      highlights: ["7.2 聲道 210W", "THX Select 認證", "AirPlay 2 / Sonos"],
      specs: [
        "聲道與功率：7.2 聲道、210W (6Ω, 1ch)、THX Select 認證",
        "影音支援：Dolby Atmos / DTS:X、HDMI 2.1 (8K/60p、4K/120p、VRR)",
        "智慧串流：Sonos / Chromecast / AirPlay 2 / DTS Play-Fi / Alexa / Google / Siri",
        "尺寸與重量：435 × 173.5 × 379.5 mm / 9.8 kg"
      ]
    },
    {
      id: "onkyo-tx-nr6050",
      name: "ONKYO TX-NR6050 7.2 聲道劇院擴大機",
      brand: "ONKYO",
      category: "audio",
      subcategory: "擴大機",
      image: "assets/images/showcase-hifi.jpg",
      summary: "7.2 聲道均衡劇院擴大機，提供 200W/ch (6Ω) / 90W/ch (8Ω) 充沛清澈驅動力。",
      highlights: ["7.2 聲道", "200W/ch (6Ω)", "9.8 kg"],
      specs: [
        "聲道與功率：7.2 聲道、200W/ch (6Ω) / 90W/ch (8Ω)",
        "尺寸與重量：435 × 173.5 × 379.5 mm / 9.8 kg"
      ]
    },
    {
      id: "onkyo-tx-nr5100",
      name: "ONKYO TX-NR5100 7.2 聲道環繞擴大機",
      brand: "ONKYO",
      category: "audio",
      subcategory: "擴大機",
      image: "assets/images/showcase-hifi.jpg",
      summary: "纖薄 7.2 聲道家庭劇院選擇，165W/ch (6Ω) 輸出兼顧現代客廳電視櫃空間。",
      highlights: ["7.2 聲道", "165W/ch (6Ω)", "精巧機身"],
      specs: [
        "聲道與功率：7.2 聲道、165W/ch (6Ω) / 80W/ch (8Ω)、490W 功耗",
        "尺寸與重量：435 × 160 × 328 mm / 8.4 kg"
      ]
    },
    {
      id: "onkyo-tx-sr494",
      name: "ONKYO TX-SR494 7.2 聲道環繞擴大機",
      brand: "ONKYO",
      category: "audio",
      subcategory: "擴大機",
      image: "assets/images/showcase-hifi.jpg",
      summary: "7.2 聲道高訊噪比 (109dB) 劇院擴大機，低失真表現帶來純淨包圍感。",
      highlights: ["7.2 聲道 160W", "SNR 109dB", "THD 0.08%"],
      specs: [
        "聲道與功率：7.2 聲道、160W/ch (6Ω) / 80W/ch (8Ω)",
        "音訊指標：THD 0.08%、SNR 109dB、AC120V / 490W",
        "尺寸與重量：435 × 160 × 328 mm / 8.2 kg"
      ]
    },
    {
      id: "onkyo-tx-sr3100",
      name: "ONKYO TX-SR3100 5.2 聲道 HDMI 2.1a 擴大機",
      brand: "ONKYO",
      category: "audio",
      subcategory: "擴大機",
      image: "assets/images/showcase-hifi.jpg",
      summary: "支援 HDMI 2.1a 8K/4K、Vocal Enhancer 人聲強化與 Klipsch 喇叭優化模式。",
      highlights: ["5.2 聲道 155W", "HDMI 2.1a eARC", "Klipsch 優化模式"],
      specs: [
        "聲道與功率：5.2 聲道、155W (6Ω) / 80W (8Ω)、Vocal Enhancer",
        "影像與音效：HDMI 2.1a (4 In / 1 Out eARC, 8K/4K, VRR/QFT/ALLM)、Dolby Atmos / DTS:X / AccuEQ",
        "無線連線與尺寸：內建藍牙、435 × 160 × 328 mm / 8.2 kg"
      ]
    },
    {
      id: "onkyo-tx-sr393",
      name: "ONKYO TX-SR393 5.2 聲道劇院擴大機",
      brand: "ONKYO",
      category: "audio",
      subcategory: "擴大機",
      image: "assets/images/showcase-hifi.jpg",
      summary: "支援 4K/60p HDR (Dolby Vision / HDR10 / HLG)、Dolby Atmos 與 AccuEQ 聲學校正。",
      highlights: ["5.2 聲道 155W", "4K HDR / Dolby Vision", "AccuEQ / AccuReflex"],
      specs: [
        "聲道與功率：5.2 聲道、155W/ch (6Ω) / 80W/ch (8Ω)、445W 功耗",
        "影音格式：4K/60p HDR (HDR10/HLG/Dolby Vision/BT.2020)、Dolby Atmos / DTS:X / AccuEQ / AccuReflex",
        "連線與尺寸：內建藍牙、435 × 160 × 328 mm / 8.2 kg"
      ]
    },

    /* ======================================================================
       音響 > PA音響喇叭 (12 models)
       ====================================================================== */
    {
      id: "cv-int-152v2",
      name: "CERWIN-VEGA INT-152V2 15 吋二音路全音域喇叭",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "PA音響喇叭",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "15 吋二音路全音域專業 PA 喇叭，環保木合板箱體與 90°×50° 精準號角擴散。",
      highlights: ["15 吋 + 1 吋高音", "90°×50° 擴散角", "Speakon 接頭"],
      specs: [
        "單體與擴散：15 吋二音路全音域、1 吋高音單體、90°×50° 擴散角",
        "箱體與介面：環保木合板結構、專業 Speakon 接頭",
        "尺寸與重量：H781 × WF470 × WB264 × D489 mm / 26.2 kg"
      ]
    },
    {
      id: "cv-int-118s",
      name: "CERWIN-VEGA INT-118S 18 吋超重低音喇叭",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "PA音響喇叭",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "18 吋專業舞台超重低音箱，為演藝舞台、禮堂與戶外演出注入深沉低頻能量。",
      highlights: ["18 吋超重低音", "8Ω 阻抗", "4PIN Speakon × 2"],
      specs: [
        "單體規格：18 吋專業超重低音",
        "阻抗與接頭：8Ω、4PIN Speakon 專業接頭 × 2"
      ]
    },
    {
      id: "cv-cvp-2153",
      name: "CERWIN-VEGA CVP-2153 雙 15 吋專業全音域喇叭",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "PA音響喇叭",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "2000W 演出級旗艦雙 15 吋全音域喇叭，101dB 超高靈敏度展現磅礴現場音壓。",
      highlights: ["雙 15 吋低音", "2000W 功率", "101dB / 37Hz–20kHz"],
      specs: [
        "單體與頻響：雙 15 吋低音全音域、37Hz – 20kHz",
        "電氣與重量：2000W、101dB、4Ω、重量 51 kg"
      ]
    },
    {
      id: "hh-vri-c6",
      name: "HH VRI-C6 商業空間嵌頂喇叭",
      brand: "HH AUDIO",
      category: "audio",
      subcategory: "PA音響喇叭",
      image: "assets/images/showcase-conference.jpg",
      summary: "簡約隱藏式天花板嵌頂喇叭，適用於商場、辦公室、圖書館與會議室均勻擴聲。",
      highlights: ["嵌頂隱藏安裝", "商空廣播 / BGM", "均勻聲場覆蓋"],
      specs: [
        "類型：商業空間專業嵌頂喇叭，適合背景音樂與公共廣播系統整合"
      ]
    },
    {
      id: "cv-cvxl-112",
      name: "CERWIN-VEGA CVXL-112 12 吋主動式 PA 喇叭",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "PA音響喇叭",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "12 吋 D 類主動式專業喇叭，木質箱體搭配巡演級 TourShield 耐磨保護塗層。",
      highlights: ["12 吋 D 類主動式", "木質箱體", "TourShield 塗層"],
      specs: [
        "放大架構：高效能 D 類主動式放大模組",
        "箱體工藝：高密度木製外殼 + 專業 TourShield 耐磨塗層"
      ]
    },
    {
      id: "cv-cvxl-115",
      name: "CERWIN-VEGA CVXL-115 15 吋主動式 PA 喇叭",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "PA音響喇叭",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "15 吋 D 類主動式主擴喇叭，兼顧充沛低頻延伸與巡演級堅固木質箱體。",
      highlights: ["15 吋 D 類主動式", "木質箱體", "TourShield 塗層"],
      specs: [
        "放大架構：D 類主動式內建擴大機",
        "箱體工藝：高強度木質外殼搭配 TourShield 耐磨塗層"
      ]
    },
    {
      id: "cv-cvxl-215",
      name: "CERWIN-VEGA CVXL-215 雙 15 吋主動式 PA 喇叭",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "PA音響喇叭",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "雙 15 吋旗艦 D 類主動式全音域喇叭，為大型場地與舞台提供無與倫比的動態餘裕。",
      highlights: ["雙 15 吋 D 類主動式", "高音壓輸出", "TourShield 塗層"],
      specs: [
        "單體與放大：雙 15 吋 D 類主動式全音域系統",
        "箱體保護：巡演級木質箱體與 TourShield 防刮塗層"
      ]
    },
    {
      id: "cv-cvxl-118s",
      name: "CERWIN-VEGA CVXL-118S 18 吋主動式超重低音",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "PA音響喇叭",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "18 吋 D 類主動式專業超重低音，與 CVXL 全音域喇叭完美銜接。",
      highlights: ["18 吋主動超低音", "D 類高效放大", "舞台低頻基石"],
      specs: [
        "類型：18 吋 D 類主動式超重低音喇叭，適用於禮堂、Live 演出與戶外擴聲"
      ]
    },
    {
      id: "cv-cvxl-218s",
      name: "CERWIN-VEGA CVXL-218S 雙 18 吋主動式超重低音",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "PA音響喇叭",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "雙 18 吋旗艦 D 類主動超重低音，專為大型廣場與演唱會等級震撼低頻而生。",
      highlights: ["雙 18 吋主動超低音", "D 類旗艦推力", "大型演出專用"],
      specs: [
        "類型：雙 18 吋 D 類主動式旗艦超重低音喇叭"
      ]
    },
    {
      id: "jts-wa1",
      name: "JTS WA-1 行動喇叭音柱系統",
      brand: "JTS",
      category: "audio",
      subcategory: "PA音響喇叭",
      image: "assets/images/showcase-stage-av.jpg",
      price: "建議售價 $48,000 / 限時特價 $44,200",
      summary: "高機動行動擴音音柱，標配手握麥克風與專用背袋，適合商演、講座與戶外活動。",
      highlights: ["特價 $44,200", "標配手握麥克風", "可選配發射器與後背包"],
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
      image: "assets/images/showcase-conference.jpg",
      price: "參考售價 $15,500",
      summary: "6.5 吋 80W 同軸喇叭結合數位 DSP 與高效鋰電，教學簡報與行動導覽首選。",
      highlights: ["80W 輸出 / 6.5 吋同軸", "數位 DSP 處理", "高效鋰電"],
      specs: [
        "參考售價：NT$15,500",
        "主要規格：6.5 吋 80W 手提式無線擴音機",
        "六大特色：數位科技、DSP 路線、同軸喇叭、功能齊全、綠色能源、高效鋰電"
      ]
    },
    {
      id: "sc-82",
      name: "SC-82 二音路低音反射式喇叭",
      brand: "SGC",
      category: "audio",
      subcategory: "PA音響喇叭",
      image: "assets/images/showcase-conference.jpg",
      summary: "二音路 2 單體低音反射式箱體設計，適合會議室、教室與商業空間壁掛擴聲。",
      highlights: ["二音路 2 單體", "低音反射式箱體", "清晰語音擴聲"],
      specs: [
        "聲學架構：二音路 2 單體低音反射式設計，兼顧語音清晰與音樂耐聽度"
      ]
    },

    /* ======================================================================
       音響 > 家用音響喇叭 (19 models)
       ====================================================================== */
    {
      id: "cv-xls215",
      name: "CERWIN-VEGA XLS-215 雙 15 吋三音路落地旗艦",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "家用音響喇叭",
      image: "assets/images/showcase-hifi.jpg",
      summary: "雙 15 吋低音＋6.5 吋中音＋1 吋高音旗艦落地喇叭，500W 承受功率與 95.3dB 高靈敏度。",
      highlights: ["雙 15 吋三音路", "500W / 95.3dB", "52.6 kg 旗艦級"],
      specs: [
        "單體配置：1 吋高音 / 6.5 吋中音 / 雙 15 吋低音三音路落地",
        "頻率響應：45Hz–20kHz (-3dB) / 38Hz–20kHz (-10dB)",
        "電氣規格：500W、95.3dB、6Ω、分頻點 280Hz / 2.4kHz",
        "尺寸重量：H1260 × W430 × D535 mm / 52.6 kg"
      ]
    },
    {
      id: "cv-xls15",
      name: "CERWIN-VEGA XLS-15 15 吋三音路落地喇叭",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "家用音響喇叭",
      image: "assets/images/showcase-hifi.jpg",
      summary: "單 15 吋低音三音路經典落地劇院主喇叭，400W 承受功率展現渾厚美式動感。",
      highlights: ["單 15 吋三音路", "400W / 92.3dB", "38.5 kg"],
      specs: [
        "架構與功率：單 15 吋三音路落地、400W、92.3dB、6Ω",
        "尺寸重量：H1030 × W430 × D470 mm / 38.5 kg"
      ]
    },
    {
      id: "cv-xls12",
      name: "CERWIN-VEGA XLS-12 12 吋三音路落地喇叭",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "家用音響喇叭",
      image: "assets/images/showcase-hifi.jpg",
      summary: "12 吋三音路落地喇叭，300W 動態表現適合中大型客廳與獨立視聽室。",
      highlights: ["單 12 吋三音路", "300W / 90.8dB", "25.4 kg"],
      specs: [
        "架構與功率：單 12 吋三音路落地、300W、90.8dB、6Ω",
        "尺寸重量：H955 × W350 × D330 mm / 25.4 kg"
      ]
    },
    {
      id: "cv-xls28",
      name: "CERWIN-VEGA XLS-28 雙 8 吋三音路落地喇叭",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "家用音響喇叭",
      image: "assets/images/showcase-hifi.jpg",
      summary: "纖細修長雙 8 吋三音路落地設計，兼顧現代居家美感與 200W 強勁低頻。",
      highlights: ["雙 8 吋三音路", "200W / 89.8dB", "19.5 kg"],
      specs: [
        "架構與功率：雙 8 吋三音路落地、200W、89.8dB、6Ω",
        "尺寸重量：H855 × W280 × D310 mm / 19.5 kg"
      ]
    },
    {
      id: "cv-xls6",
      name: "CERWIN-VEGA XLS-6 6.5 吋二音路書架喇叭",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "家用音響喇叭",
      image: "assets/images/showcase-hifi.jpg",
      summary: "6.5 吋二音路書架型喇叭，適合搭配 XLS 系列作為環繞聲道或精巧兩聲道鑑賞。",
      highlights: ["6.5 吋二音路書架", "125W / 85dB", "7.2 kg"],
      specs: [
        "架構與功率：單 6.5 吋二音路書架、125W、85dB、6Ω",
        "尺寸重量：H385 × W200 × D290 mm / 7.2 kg"
      ]
    },
    {
      id: "cv-sl-15",
      name: "CERWIN-VEGA SL-15 15 吋三音路落地喇叭",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "家用音響喇叭",
      image: "assets/images/showcase-hifi.jpg",
      summary: "SL 系列旗艦 15 吋三音路落地喇叭，400W 峰值承受功率與 94dB 高效率表現。",
      highlights: ["15 吋三音路", "400W 峰值", "94dB 高靈敏度"],
      specs: [
        "規格：15 吋三音路落地、400W 峰值、94dB",
        "尺寸：911 × 422 × 502 mm"
      ]
    },
    {
      id: "cv-sl-12",
      name: "CERWIN-VEGA SL-12 12 吋三音路落地喇叭",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "家用音響喇叭",
      image: "assets/images/showcase-hifi.jpg",
      summary: "經典 12 吋三音路落地主喇叭，300W 峰值與 91dB 靈敏度，飽滿有力。",
      highlights: ["12 吋三音路", "300W 峰值", "91dB 靈敏度"],
      specs: [
        "規格：12 吋三音路落地、300W 峰值、91dB",
        "尺寸：838 × 356 × 376 mm"
      ]
    },
    {
      id: "cv-sl-28",
      name: "CERWIN-VEGA SL-28 雙 8 吋二音路落地喇叭",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "家用音響喇叭",
      image: "assets/images/showcase-hifi.jpg",
      summary: "窄版雙 8 吋二音路落地設計，300W 峰值輸出輕鬆融入現代客廳劇院。",
      highlights: ["雙 8 吋二音路", "300W 峰值", "89dB"],
      specs: [
        "規格：雙 8 吋二音路落地、300W 峰值、89dB",
        "尺寸：860 × 249 × 309 mm"
      ]
    },
    {
      id: "cv-sl-8",
      name: "CERWIN-VEGA SL-8 8 吋二音路落地喇叭",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "家用音響喇叭",
      image: "assets/images/showcase-hifi.jpg",
      summary: "精巧 8 吋二音路落地喇叭，150W 輸出與 8Ω 友善阻抗，好推又耐聽。",
      highlights: ["8 吋二音路落地", "150W / 8Ω", "12.4 kg"],
      specs: [
        "規格：單 8 吋二音路落地、150W、89dB、8Ω",
        "尺寸重量：H762 × W249 × D256 mm / 12.4 kg"
      ]
    },
    {
      id: "cv-sl-45c",
      name: "CERWIN-VEGA SL-45C 四單體中央聲道喇叭",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "家用音響喇叭",
      image: "assets/images/showcase-hifi.jpg",
      summary: "搭載四顆 5.25 吋單體的大型旗艦中置喇叭，300W 能量讓電影對白渾厚逼真。",
      highlights: ["4 × 5.25 吋單體", "300W / 89dB", "劇院對白核心"],
      specs: [
        "規格：4 × 5.25 吋二音路中央聲道、300W、89dB、8Ω",
        "尺寸重量：H166 × W701 × D178 mm / 8.2 kg"
      ]
    },
    {
      id: "cv-sl-25c",
      name: "CERWIN-VEGA SL-25C 雙 5 吋中央聲道喇叭",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "家用音響喇叭",
      image: "assets/images/showcase-hifi.jpg",
      summary: "精巧型雙 5 吋中央聲道，150W 峰值輸出完美匹配 SL 系列家庭劇院。",
      highlights: ["雙 5 吋中央聲道", "150W 峰值", "精巧好擺放"],
      specs: [
        "規格：雙 5 吋中央聲道、150W 峰值、85dB",
        "尺寸：166 × 419 × 178 mm"
      ]
    },
    {
      id: "cv-sl-5m",
      name: "CERWIN-VEGA SL-5M 5.25 吋二音路書架喇叭",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "家用音響喇叭",
      image: "assets/images/showcase-hifi.jpg",
      summary: "輕巧 5.25 吋二音路書架與環繞喇叭，單支僅 3kg 便於壁掛或桌面擺放。",
      highlights: ["5.25 吋書架/環繞", "125W / 8Ω", "輕巧 3 kg"],
      specs: [
        "規格：單 5.25 吋二音路書架、125W、85dB、8Ω",
        "尺寸重量：H276 × W156 × D184 mm / 3 kg"
      ]
    },
    {
      id: "cv-la365",
      name: "CERWIN-VEGA LA365 6.5 吋三音路落地喇叭",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "家用音響喇叭",
      image: "assets/images/showcase-hifi.jpg",
      summary: "LA 系列旗艦纖細三音路落地款，300W 峰值並可下潛至 25Hz 超寬頻響。",
      highlights: ["6.5 吋三音路", "300W / 25–20kHz", "91dB"],
      specs: [
        "規格：6.5 吋三音路落地、300W 峰值、91dB、4–8Ω、25–20kHz",
        "尺寸：315 × 203 × 1052 mm"
      ]
    },
    {
      id: "cv-la265",
      name: "CERWIN-VEGA LA265 6.5 吋三音路落地喇叭",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "家用音響喇叭",
      image: "assets/images/showcase-hifi.jpg",
      summary: "高顏值纖細三音路落地設計，265W 峰值輸出與 28Hz–20kHz 飽滿頻寬。",
      highlights: ["6.5 吋三音路", "265W / 28–20kHz", "91dB"],
      specs: [
        "規格：6.5 吋三音路落地、265W 峰值、91dB、4–8Ω、28–20kHz",
        "尺寸：315 × 203 × 977 mm"
      ]
    },
    {
      id: "cv-la44",
      name: "CERWIN-VEGA LA44 4 吋三音路纖細落地喇叭",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "家用音響喇叭",
      image: "assets/images/showcase-hifi.jpg",
      summary: "超修長美型箱體，280W 峰值與 26Hz–20kHz 驚人低頻延伸，融入精品室內設計。",
      highlights: ["4 吋三音路纖細款", "280W / 26–20kHz", "91dB"],
      specs: [
        "規格：4 吋三音路、280W 峰值、91dB、4–8Ω、26–20kHz",
        "尺寸：235 × 205 × 1035 mm"
      ]
    },
    {
      id: "cv-la165",
      name: "CERWIN-VEGA LA165 6.5 吋二音路書架喇叭",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "家用音響喇叭",
      image: "assets/images/showcase-hifi.jpg",
      summary: "6.5 吋大口徑書架喇叭，150W 峰值與 33Hz–20kHz 豐潤音場。",
      highlights: ["6.5 吋二音路", "150W / 90dB", "33–20kHz"],
      specs: [
        "規格：6.5 吋 2 音路、150W 峰值、90dB、4–8Ω、33–20kHz",
        "尺寸：315 × 203 × 347 mm"
      ]
    },
    {
      id: "cv-la24",
      name: "CERWIN-VEGA LA24 4 吋二音路中央／書架喇叭",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "家用音響喇叭",
      image: "assets/images/showcase-hifi.jpg",
      summary: "橫置美型 4 吋二音路喇叭，150W 峰值適合 LA 劇院系統中央聲道配置。",
      highlights: ["4 吋二音路", "150W / 90dB", "35–20kHz"],
      specs: [
        "規格：4 吋 2 音路、150W 峰值、90dB、4–8Ω、35–20kHz",
        "尺寸：265 × 482 × 157 mm"
      ]
    },
    {
      id: "cv-la14",
      name: "CERWIN-VEGA LA14 4 吋二音路書架喇叭",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "家用音響喇叭",
      image: "assets/images/showcase-hifi.jpg",
      summary: "精巧 4 吋二音路書架／環繞喇叭，110W 峰值輕鬆打造居家環繞音場。",
      highlights: ["4 吋二音路", "110W / 89dB", "35–20kHz"],
      specs: [
        "規格：4 吋二音路、110W 峰值、89dB、4–8Ω、35–20kHz",
        "尺寸：265 × 167 × 265 mm"
      ]
    },
    {
      id: "cv-la110",
      name: "CERWIN-VEGA LA110 10 吋主動式重低音",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "家用音響喇叭",
      image: "assets/images/showcase-hifi.jpg",
      summary: "LA 系列專屬 10 吋主動式重低音，200W 峰值補強 50–200Hz 紮實低頻。",
      highlights: ["10 吋主動重低音", "200W 峰值", "50–200Hz"],
      specs: [
        "規格：10 吋主動式重低音、200W 峰值、50–200Hz",
        "尺寸：405 × 318 × 450 mm"
      ]
    },

    /* ======================================================================
       音響 > Klipsch重低音喇叭 (3 models) & ELAC重低音喇叭 (1 model)
       ====================================================================== */
    {
      id: "klipsch-spl-100",
      name: "Klipsch SPL-100 10 吋主動式重低音喇叭",
      brand: "Klipsch",
      category: "audio",
      subcategory: "Klipsch重低音喇叭",
      image: "assets/images/showcase-hifi.jpg",
      summary: "標誌性古銅 10 吋 Cerametallic 單體搭配高效 D 類放大，提供 450W 峰值精準低頻。",
      highlights: ["10 吋 Cerametallic", "200W RMS / 450W 峰值", "27–125Hz / 114dB"],
      specs: [
        "單體與功率：10 吋 Cerametallic 低音、200W RMS / 450W 峰值 D 類放大",
        "頻響與音壓：27–125Hz、最大音壓 114dB",
        "尺寸重量：35.6 × 42.1 × 45.1 cm / 16.8 kg"
      ]
    },
    {
      id: "klipsch-spl-120",
      name: "Klipsch SPL-120 12 吋主動式重低音喇叭",
      brand: "Klipsch",
      category: "audio",
      subcategory: "Klipsch重低音喇叭",
      image: "assets/images/showcase-hifi.jpg",
      summary: "12 吋 Cerametallic 低音搭配 600W 峰值輸出，下潛至 24Hz 帶來電影院級震撼。",
      highlights: ["12 吋 Cerametallic", "300W RMS / 600W 峰值", "24–125Hz / 118dB"],
      specs: [
        "單體與功率：12 吋 Cerametallic 低音、300W RMS / 600W 峰值",
        "頻響與音壓：24–125Hz、最大音壓 118dB",
        "尺寸重量：37.4 × 45.1 × 50.6 cm / 20.4 kg"
      ]
    },
    {
      id: "klipsch-spl-150",
      name: "Klipsch SPL-150 15 吋旗艦主動式重低音喇叭",
      brand: "Klipsch",
      category: "audio",
      subcategory: "Klipsch重低音喇叭",
      image: "assets/images/showcase-hifi.jpg",
      summary: "15 吋巨幅 Cerametallic 單體與 800W 峰值推力，深潛 18Hz 呈現 122dB 驚人震撼力。",
      highlights: ["15 吋旗艦單體", "400W RMS / 800W 峰值", "18–125Hz / 122dB"],
      specs: [
        "單體與功率：15 吋 Cerametallic 低音、400W RMS / 800W 峰值",
        "頻響與音壓：18–125Hz、最大音壓 122dB",
        "尺寸重量：54.7 × 49.6 × 56.7 cm / 34.2 kg"
      ]
    },
    {
      id: "elac-sub-1020",
      name: "ELAC SUB-1020 10 吋主動式重低音喇叭",
      brand: "ELAC",
      category: "audio",
      subcategory: "ELAC重低音喇叭",
      image: "assets/images/showcase-hifi.jpg",
      summary: "德國 ELAC 聲學工藝，搭載高效 BASH 放大架構，為兩聲道與家庭劇院提供沉穩細膩低頻。",
      highlights: ["10 吋低音單體", "BASH 放大技術", "37–200Hz"],
      specs: [
        "單體與放大：10 吋重低音、BASH 放大電路、120W / 60W",
        "頻響與尺寸：37–200Hz、36.9 × 36.2 × 43.2 cm / 15.2 kg"
      ]
    },

    /* ======================================================================
       音響 > 麥克風 (12 models)
       ====================================================================== */
    {
      id: "mipro-act-668",
      name: "MIPRO ACT-668 雙頻道 UHF 無線麥克風組",
      brand: "MIPRO",
      category: "audio",
      subcategory: "麥克風",
      image: "assets/images/showcase-conference.jpg",
      summary: "EIA 標準金屬機箱雙頻道接收機，UHF 480–960MHz 寬頻段與 >106dB(A) 超高訊噪比。",
      highlights: ["雙頻道 UHF 寬頻", "112 預設 + 8 自訂", "SNR > 106dB(A)"],
      specs: [
        "接收機：雙頻道 EIA 標準機箱、UHF 480–960MHz、112 預設頻率 + 8 自訂頻率",
        "音訊指標：SNR > 106dB(A)、頻率響應 50Hz – 18kHz",
        "手握發射器：30mW 輸出、最高 140dB SPL、高對比 LCD 顯示"
      ]
    },
    {
      id: "mipro-act-3",
      name: "MIPRO ACT-3 系列無線麥克風",
      brand: "MIPRO",
      category: "audio",
      subcategory: "麥克風",
      image: "assets/images/showcase-conference.jpg",
      summary: "經典穩定 UHF 無線麥克風系列，支援 ACT 自動選頻對頻，廣泛應用於教室、簡報室與商演。",
      highlights: ["ACT 自動對頻", "手握/領夾/頭戴可選", "穩定抗干擾"],
      specs: [
        "系列定位：MIPRO ACT-3 系列專業無線麥克風，支援多款發射器與音頭搭配"
      ]
    },
    {
      id: "mipro-act-5",
      name: "MIPRO ACT-5 系列無線麥克風",
      brand: "MIPRO",
      category: "audio",
      subcategory: "麥克風",
      image: "assets/images/showcase-conference.jpg",
      summary: "進階專業舞台與禮堂用 UHF 無線麥克風系列，優異收音細節與長距離穩定接收。",
      highlights: ["舞台禮堂級穩定", "ACT 精準對頻", "多頻道同場相容"],
      specs: [
        "系列定位：MIPRO ACT-5 系列專業無線系統，適用於大型會議廳、學校禮堂與演藝舞台"
      ]
    },
    {
      id: "mipro-act-7",
      name: "MIPRO ACT-7 系列旗艦無線麥克風",
      brand: "MIPRO",
      category: "audio",
      subcategory: "麥克風",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "巡演與大型演藝場館旗艦無線麥克風系列，支援高密度多頻道同場運作不互擾。",
      highlights: ["大型演藝旗艦級", "高密度多頻道", "純淨還原人聲"],
      specs: [
        "系列定位：MIPRO ACT-7 系列高階專業無線系統，滿足專業劇院與大型活動演出需求"
      ]
    },
    {
      id: "mipro-mh-80",
      name: "MIPRO MH-80 無線麥克風",
      brand: "MIPRO",
      category: "audio",
      subcategory: "麥克風",
      image: "assets/images/showcase-conference.jpg",
      summary: "高耐用手握式無線麥克風，收音飽滿清晰且握感舒適，適合演講與歌唱演出。",
      highlights: ["高耐用金屬網頭", "清晰人聲收音", "低手持雜音"],
      specs: [
        "型號：MIPRO MH-80 專業無線麥克風"
      ]
    },
    {
      id: "tev-tr-2020",
      name: "TEV TR-2020 無線麥克風系統",
      brand: "TEV",
      category: "audio",
      subcategory: "麥克風",
      image: "assets/images/showcase-conference.jpg",
      summary: "操作直覺、訊號穩定的無線麥克風系統，廣泛配置於校園教室與社區活動中心。",
      highlights: ["操作直覺", "穩定無線傳輸", "教學會議首選"],
      specs: [
        "型號：TEV TR-2020 無線麥克風系統"
      ]
    },
    {
      id: "jts-us-a8",
      name: "JTS US-A8 專業無線麥克風系統",
      brand: "JTS",
      category: "audio",
      subcategory: "麥克風",
      image: "assets/images/showcase-conference.jpg",
      summary: "JTS 經典無線收發系統，具備優異抗干擾能力與自然清晰的人聲還原。",
      highlights: ["JTS 專業收發", "穩定抗干擾", "多元配件支援"],
      specs: [
        "系統型號：JTS 無線系統 US-A8，可依需求搭配手握、頭戴或領夾式麥克風"
      ]
    },
    {
      id: "jts-us-a1",
      name: "JTS US-A1 系列專業無線系統",
      brand: "JTS",
      category: "audio",
      subcategory: "麥克風",
      image: "assets/images/showcase-conference.jpg",
      summary: "高可靠性 JTS US-A1 無線麥克風系列，適用於企業會議廳與多功能演講空間。",
      highlights: ["US-A1 系列", "高可靠性傳輸", "多場域通用"],
      specs: [
        "系統型號：JTS 無線系統 US-A1 系列"
      ]
    },
    {
      id: "jts-e-7",
      name: "JTS E-7 無線麥克風系統",
      brand: "JTS",
      category: "audio",
      subcategory: "麥克風",
      image: "assets/images/showcase-conference.jpg",
      summary: "精巧高性價比無線系統，快速架設並提供純淨穩定的語音收音品質。",
      highlights: ["E-7 無線系統", "快速部署", "高性價比"],
      specs: [
        "系統型號：JTS 無線系統 E-7"
      ]
    },
    {
      id: "jts-ru-901du",
      name: "JTS RU-901Du 雙頻道專業無線系統",
      brand: "JTS",
      category: "audio",
      subcategory: "麥克風",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "雙頻道專業機架型無線接收系統，為舞台演出與大型會議提供雙倍穩定保障。",
      highlights: ["RU-901Du 雙頻道", "機櫃標準安裝", "演出會議皆宜"],
      specs: [
        "系統型號：JTS 無線系統 RU-901Du 雙頻道專業系統"
      ]
    },
    {
      id: "jts-ru-12",
      name: "JTS RU-12 專業無線麥克風系統",
      brand: "JTS",
      category: "audio",
      subcategory: "麥克風",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "穩定耐用的專業級無線系統，支援多款 JTS 手握、頭戴與領夾發射器。",
      highlights: ["RU-12 系統", "高動態收音", "堅固耐用"],
      specs: [
        "系統型號：JTS 無線系統 RU-12"
      ]
    },
    {
      id: "jts-uf-20",
      name: "JTS UF-20 旗艦專業無線系統",
      brand: "JTS",
      category: "audio",
      subcategory: "麥克風",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "JTS 旗艦寬頻巡演級無線系統，專為高要求演出、大型禮堂與專業工程整合打造。",
      highlights: ["UF-20 旗艦系統", "巡演級抗干擾", "專業工程首選"],
      specs: [
        "系統型號：JTS 無線系統 UF-20 旗艦專業系統"
      ]
    },

    /* ======================================================================
       音響 > CERWIN-VEGA 耳機 藍牙喇叭 (3 models)
       ====================================================================== */
    {
      id: "cv-hb1",
      name: "CERWIN-VEGA HB 1 專業監聽耳罩式耳機",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "CERWIN-VEGA 耳機 藍牙喇叭",
      image: "assets/images/showcase-hifi.jpg",
      summary: "低阻 24Ω 易驅動耳罩式監聽耳機，10Hz–20kHz 寬頻響與可拆卸卷線設計。",
      highlights: ["24Ω 低阻易推", "10Hz–20kHz / 96dB", "可拆卸卷線"],
      specs: [
        "聲學規格：耳罩式耳機、阻抗 24Ω、頻率響應 10Hz – 20kHz、靈敏度 96dB",
        "線材設計：配備耐用可拆卸卷線"
      ]
    },
    {
      id: "cv-hb2",
      name: "CERWIN-VEGA HB 2 附動圈麥克風專業耳機",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "CERWIN-VEGA 耳機 藍牙喇叭",
      image: "assets/images/showcase-hifi.jpg",
      summary: "專業控台通話與播報耳機，整合 10Hz–22kHz 監聽耳罩與單向動圈麥克風。",
      highlights: ["內建單向動圈麥克風", "10Hz–22kHz / 24Ω", "315 g"],
      specs: [
        "耳機規格：24Ω、10Hz – 22kHz、96dB、重量 315 g",
        "麥克風規格：單向動圈麥克風、150Ω、-80dB、頻響 100Hz – 12kHz"
      ]
    },
    {
      id: "cv-mini",
      name: "CERWIN-VEGA MINI 攜帶型藍牙喇叭",
      brand: "CERWIN-VEGA",
      category: "audio",
      subcategory: "CERWIN-VEGA 耳機 藍牙喇叭",
      image: "assets/images/showcase-hifi.jpg",
      summary: "藍牙 5.3 與 IPX4 防潑水設計，獨立 20W 低音 + 10W 高音 RMS，最長 14 小時續航。",
      highlights: ["30W RMS 雙單體", "藍牙 5.3 / IPX4", "最長 14 小時續航"],
      specs: [
        "聲學輸出：20W 低音 + 10W 高音 RMS、頻率響應 63Hz – 20kHz",
        "無線與電力：藍牙 5.3、4800mAh 電池最長 14 小時播放、USB-C 充電、IPX4 防潑水",
        "尺寸重量：183 × 76 × 76 mm / 0.58 kg"
      ]
    },

    /* ======================================================================
       燈光 > 電腦燈 (6 models)
       ====================================================================== */
    {
      id: "sgc-x1",
      name: "SGC X1 電腦搖頭光束燈",
      brand: "SGC LIGHTING",
      category: "lighting",
      subcategory: "電腦燈",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "銳利光柱與高速平滑搖頭定位，專為舞台演出、婚宴進場與大型活動營造立體光影。",
      highlights: ["銳利光束", "高速搖頭掃描", "DMX512 控制"],
      specs: [
        "型號：SGC X1 電腦搖頭光束燈，支援 DMX512 標準舞台燈控聯動"
      ]
    },
    {
      id: "sgc-x5",
      name: "SGC X5 電腦搖頭光束燈 (180W)",
      brand: "SGC LIGHTING",
      category: "lighting",
      subcategory: "電腦燈",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "180W 高亮度搖頭光束燈，支援 AC100–240V 國際全電壓，光束飽滿穿透力強。",
      highlights: ["180W 高亮光束", "AC100–240V 全電壓", "舞台主力型號"],
      specs: [
        "額定功率與電源：180W、AC 100–240V 全電壓輸入",
        "應用場域：演藝廳、宴會廳、校園禮堂與大型活動舞台"
      ]
    },
    {
      id: "sgc-s6",
      name: "SGC S6 LED 電腦搖頭燈 (140W)",
      brand: "SGC LIGHTING",
      category: "lighting",
      subcategory: "電腦燈",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "140W 長壽命高效率 LED 光源電腦搖頭燈，低發熱節能且反應靈敏。",
      highlights: ["140W LED 光源", "AC90–240V 全電壓", "節能長壽命"],
      specs: [
        "功率與電壓：140W LED 光源、AC 90–240V 寬電壓設計"
      ]
    },
    {
      id: "sgc-s-led300-s-w",
      name: "SGC S-LED300-S-W 300W 染色搖頭燈",
      brand: "SGC LIGHTING",
      category: "lighting",
      subcategory: "電腦燈",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "300W 高出力均勻舞台染色搖頭燈，快速鋪陳劇院、宴會與大型舞台色彩氛圍。",
      highlights: ["300W 強勁染色", "AC100–240V", "均勻柔和混色"],
      specs: [
        "功率與電壓：300W 高效能染色搖頭燈、AC 100–240V"
      ]
    },
    {
      id: "sgc-c4",
      name: "SGC C4 260W 搖頭圖案光束燈",
      brand: "SGC LIGHTING",
      category: "lighting",
      subcategory: "電腦燈",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "260W 多功能圖案光束電腦燈，兼具銳利光束與多樣圖案投射，演出層次豐富。",
      highlights: ["260W 圖案 + 光束", "AC100–240V", "多功能舞台主力"],
      specs: [
        "功率與電壓：260W 搖頭圖案光束燈、AC 100–240V"
      ]
    },
    {
      id: "sgc-c3",
      name: "SGC C3 170W 搖頭圖案光束燈",
      brand: "SGC LIGHTING",
      category: "lighting",
      subcategory: "電腦燈",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "170W 輕巧高效圖案光束搖頭燈，適合中小型表演舞台、教會與飯店宴會空間。",
      highlights: ["170W 圖案光束", "AC100–240V", "輕巧靈活吊掛"],
      specs: [
        "功率與電壓：170W 搖頭圖案光束燈、AC 100–240V"
      ]
    },

    /* ======================================================================
       燈光 > 舞台燈 (6 models)
       ====================================================================== */
    {
      id: "sgc-led-profile",
      name: "SGC LED 成像燈 (150W COB)",
      brand: "SGC LIGHTING",
      category: "lighting",
      subcategory: "舞台燈",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "150W COB 高顯色 (CRI>85) 舞台成像面光燈，提供 3200K/6500K 色溫與四種鏡頭角度。",
      highlights: ["150W COB / CRI > 85", "3200K / 6500K", "19°/26°/36°/50°"],
      specs: [
        "光源與顯色：150W COB LED、色溫 3200K / 6500K、演色性 CRI > 85",
        "光學與控制：可選 19° / 26° / 36° / 50° 角度、標準 DMX512 調光控制"
      ]
    },
    {
      id: "sgc-led-220w-follow",
      name: "SGC LED 220W 追蹤燈",
      brand: "SGC LIGHTING",
      category: "lighting",
      subcategory: "舞台燈",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "280W 總功率、11°–18° 變焦光圈與 6500K/3200K 雙色溫切換，13kg 輕量化易操控。",
      highlights: ["11°–18° 光斑變焦", "6500K / 3200K", "輕量 13 kg"],
      specs: [
        "功率與光學：LED 220W 光源（總耗電 280W）、投射角 11° – 18°",
        "色溫與重量：6500K / 3200K、機身重量 13 kg"
      ]
    },
    {
      id: "sgc-led-follow-400",
      name: "SGC LED FOLLOW 400 專業追蹤燈",
      brand: "SGC LIGHTING",
      category: "lighting",
      subcategory: "舞台燈",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "400W 超高亮度 LED 旗艦追蹤燈，滿足大型禮堂、體育館與長距離舞台焦點追光。",
      highlights: ["400W LED 旗艦光源", "440W 總耗電", "長距離高亮追光"],
      specs: [
        "光源與功耗：LED 400W 高亮光源、總耗電 440W，適合中大型演藝廳與典禮活動"
      ]
    },
    {
      id: "sgc-led-par64-36",
      name: "SGC LED PAR64 3W 36 顆染色燈",
      brand: "SGC LIGHTING",
      category: "lighting",
      subcategory: "舞台燈",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "R12 / G12 / B12 三原色均勻混色 PAR64 舞台燈，7CH DMX512 控制，僅重 3.8kg。",
      highlights: ["3W × 36 顆 RGB", "7CH DMX512", "輕巧 3.8 kg"],
      specs: [
        "燈珠配置：3W × 36 顆（R12 / G12 / B12）",
        "控制與重量：7 通道 DMX512 控制、重量 3.8 kg"
      ]
    },
    {
      id: "sgc-led-par64-54",
      name: "SGC LED PAR64 3W 54 顆高亮度染色燈",
      brand: "SGC LIGHTING",
      category: "lighting",
      subcategory: "舞台燈",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "54 顆 3W 高亮度舞台 PAR 燈，360W 充沛光通量與 AC100–240V 全電壓支援。",
      highlights: ["3W × 54 顆", "360W 輸出", "AC100–240V"],
      specs: [
        "燈珠與功率：3W × 54 顆 LED、360W、AC 100–240V"
      ]
    },
    {
      id: "sgc-led-shell",
      name: "LED 貝殼燈 (15W RGBW)",
      brand: "SGC LIGHTING",
      category: "lighting",
      subcategory: "舞台燈",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "15W RGBW 廣角 (≤150°) 氛圍貝殼燈，支援 8CH DMX512 控制，營造柔美舞台洗牆效果。",
      highlights: ["15W RGBW 四合一", "≤ 150° 大廣角", "8CH DMX512"],
      specs: [
        "光源與角度：15W RGBW LED、投射廣角 ≤ 150°",
        "控制介面：8 通道 DMX512 舞台控制"
      ]
    },

    /* ======================================================================
       燈光 > 效果燈 (4 models) & 雷射燈 (1) & 煙霧機/鏡球 (4)
       ====================================================================== */
    {
      id: "sgc-effect-light",
      name: "SGC 舞台效果燈",
      brand: "SGC LIGHTING",
      category: "lighting",
      subcategory: "效果燈",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "多變炫彩舞台效果燈，為派對、KTV、婚宴與活動場域增添動感光影。",
      highlights: ["炫彩動感光效", "即插即用", "派對與活動必備"],
      specs: [
        "型號：SGC 專業舞台效果燈，適合派對、聚會與表演氣氛營造"
      ]
    },
    {
      id: "sgc-igb-b01-9",
      name: "SGC IGB-B01-9 小魔球效果燈",
      brand: "SGC LIGHTING",
      category: "lighting",
      subcategory: "效果燈",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "輕巧多面向炫光小魔球，支援聲控、自動、爆閃與遙控操作，快速點燃現場氣氛。",
      highlights: ["聲控 / 自動 / 爆閃", "附無線遙控", "輕巧好架設"],
      specs: [
        "控制模式：支援聲控感應、自動跑馬、爆閃模式與遠端遙控操作"
      ]
    },
    {
      id: "sgc-igb-b28",
      name: "SGC IGB-B28 藍光飛碟效果燈",
      brand: "SGC LIGHTING",
      category: "lighting",
      subcategory: "效果燈",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "科幻感藍光飛碟造型多光束效果燈，打造極具張力的星際光影空間。",
      highlights: ["藍光飛碟造型", "廣覆蓋炫光", "派對氛圍升級"],
      specs: [
        "型號：SGC IGB-B28 藍光飛碟效果燈"
      ]
    },
    {
      id: "sgc-16in1-firefly",
      name: "SGC 16 合 1 魔球螢火蟲燈",
      brand: "SGC LIGHTING",
      category: "lighting",
      subcategory: "效果燈",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "結合雷射星點與 LED 魔球雙重光效，支援自動、頻閃、停止轉動與聲控多重模式。",
      highlights: ["雷射 + LED 雙效合一", "16 合 1 多變光影", "聲控 / 頻閃 / 自動"],
      specs: [
        "光源與功能：結合雷射與 LED 魔球特效、支援自動 / 頻閃 / 停止轉動 / 聲控模式"
      ]
    },
    {
      id: "sgc-mlrg500",
      name: "SGC MLRG500 RGB 全彩動畫雷射燈",
      brand: "SGC LIGHTING",
      category: "lighting",
      subcategory: "雷射燈",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "RGB 三原色高亮度雷射模組搭配 25KPPS 高速振鏡，支援 DMX512 與電腦動畫編程。",
      highlights: ["RGB 全彩雷射", "25KPPS 高速振鏡", "DMX512 / PC 動畫"],
      specs: [
        "雷射功率：Red 100mW (635nm) / Green 100mW (532nm) / Blue 400mW (450nm)",
        "掃描與控制：25KPPS 高速振鏡、支援 DMX512 與 PC 動畫編程控制"
      ]
    },
    {
      id: "sgc-mirror-ball",
      name: "SGC 專業舞台鏡球 (6\" / 12\" / 16\" / 20\" / 48\")",
      brand: "SGC LIGHTING",
      category: "lighting",
      subcategory: "煙霧機/鏡球",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "高折射玻璃貼片全尺寸舞台鏡球，由 6 吋至巨型 48 吋齊備，附 AC110V/220V 旋轉馬達。",
      highlights: ["6\" 至 48\" 全尺寸", "AC110V / 220V 馬達", "經典舞廳與宴會光效"],
      specs: [
        "供應尺寸：6\" / 12\" / 16\" / 20\" / 48\" 全規格客製供應",
        "馬達規格：搭配 AC 110V / 220V 專用吊掛馬達"
      ]
    },
    {
      id: "sgc-fog-machine",
      name: "SGC 專業舞台煙霧機",
      brand: "SGC LIGHTING",
      category: "lighting",
      subcategory: "煙霧機/鏡球",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "高效率舞台煙霧產生機，讓電腦搖頭光束燈與雷射燈呈現立體銳利的空間光柱。",
      highlights: ["快速預熱出煙", "完美襯托光束燈", "舞台演藝必備"],
      specs: [
        "應用：搭配電腦燈、雷射燈創造立體體積光柱，適用於劇場、演唱會與宴會廳"
      ]
    },
    {
      id: "sgc-low-fog",
      name: "SGC 舞台地煙機",
      brand: "SGC LIGHTING",
      category: "lighting",
      subcategory: "煙霧機/鏡球",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "營造如夢似幻的貼地雲海低煙特效，為婚禮進場、藝文演出與品牌發表增添戲劇張力。",
      highlights: ["貼地雲海特效", "婚宴進場首選", "舞台視覺升級"],
      specs: [
        "型號：SGC 專業地煙機，營造低層貼地雲霧舞台氛圍"
      ]
    },
    {
      id: "sgc-bubble-machine",
      name: "SGC 舞台泡沫機",
      brand: "SGC LIGHTING",
      category: "lighting",
      subcategory: "煙霧機/鏡球",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "大出泡量專業活動泡沫機，適合親子演出、戶外派對與婚慶浪漫氣氛營造。",
      highlights: ["大出泡量設計", "親子與婚慶活動", "操作簡易安全"],
      specs: [
        "型號：SGC 專業泡沫機"
      ]
    },

    /* ======================================================================
       投影機 (1 solution model)
       ====================================================================== */
    {
      id: "sgc-projector-pro",
      name: "SGC 商用與工程級高流明投影機系統規劃",
      brand: "SGC PROJECTOR",
      category: "projector",
      subcategory: "投影機",
      image: "assets/images/showcase-led-lobby.jpg",
      summary: "提供會議室、學校階梯教室與演藝空間之高流明工程雷射投影機、超短焦投影與電動銀幕整合規劃。",
      highlights: ["高流明雷射工程投影", "電動銀幕與吊架施工", "視訊矩陣同步整合"],
      specs: [
        "規劃品項：商用簡報投影機、高流明工程雷射投影機、超短焦投影、電動／張力銀幕與升降吊架",
        "工程整合：依現場投射距離、照度與銀幕尺寸提供客製選型、吊掛施工與畫面校正"
      ]
    },

    /* ======================================================================
       會議系統 (7 models)
       ====================================================================== */
    {
      id: "sgc-dts8100",
      name: "SGC DTS8100 數位會議主機",
      brand: "SGC CONFERENCE",
      category: "conference",
      subcategory: "SGC數位會議",
      image: "assets/images/showcase-conference.jpg",
      summary: "全數位抗干擾會議系統核心主機，穩定管理多席次主席與列席麥克風發言秩序。",
      highlights: ["全數位音訊架構", "抗手機射頻干擾", "多席次穩定串接"],
      specs: [
        "系統定位：SGC DTS8100 數位會議系統核心主機，搭配 DTS8100C 主席機與 DTS8100D 列席機運作",
        "適用場域：政府機關、大專院校會議廳、企業董事會與國際研討室"
      ]
    },
    {
      id: "sgc-dts8100c",
      name: "SGC DTS8100C 桌上型數位主席麥克風",
      brand: "SGC CONFERENCE",
      category: "conference",
      subcategory: "SGC數位會議",
      image: "assets/images/showcase-conference.jpg",
      summary: "專為會議主持人設計之數位主席機，具備優先發言控制權與高指向清晰鵝頸收音。",
      highlights: ["主席優先發言鍵", "高指向防回授", "沉穩桌上型設計"],
      specs: [
        "型號：DTS8100C 桌上型主席麥克風（SGC DTS8100 數位會議系統專用）"
      ]
    },
    {
      id: "sgc-dts8100d",
      name: "SGC DTS8100D 桌上型數位列席麥克風",
      brand: "SGC CONFERENCE",
      category: "conference",
      subcategory: "SGC數位會議",
      image: "assets/images/showcase-conference.jpg",
      summary: "與會代表專用數位列席麥克風，提供清亮自然的近講拾音與發光狀態指示。",
      highlights: ["代表席數位麥克風", "清晰近講拾音", "簡潔直覺按鍵"],
      specs: [
        "型號：DTS8100D 桌上型列席麥克風（SGC DTS8100 數位會議系統專用）"
      ]
    },
    {
      id: "sgc-dsc7200",
      name: "SGC DSC-7200 會議主機",
      brand: "SGC CONFERENCE",
      category: "conference",
      subcategory: "SGC 會議系統",
      image: "assets/images/showcase-conference.jpg",
      summary: "高穩定性會議擴聲主機，架構簡潔可靠，輕鬆與現場音響及 LED 電視牆同步整合。",
      highlights: ["高穩定會議核心", "架構簡潔好維護", "支援視聽系統連動"],
      specs: [
        "系統定位：SGC DSC-7200 會議系統主機，搭配桌上型主席與列席麥克風使用"
      ]
    },
    {
      id: "sgc-dsc7200c",
      name: "SGC DSC-7200C 桌上型主席麥克風",
      brand: "SGC CONFERENCE",
      category: "conference",
      subcategory: "SGC 會議系統",
      image: "assets/images/showcase-conference.jpg",
      summary: "DSC-7200 會議系統專屬主席單元，賦予會議主席流暢控場與優先發言權。",
      highlights: ["主席控場優先權", "高靈敏指向收音", "穩定串接配線"],
      specs: [
        "型號：DSC-7200C 桌上型主席麥克風"
      ]
    },
    {
      id: "sgc-dsc7200d",
      name: "SGC DSC-7200D 桌上型列席麥克風",
      brand: "SGC CONFERENCE",
      category: "conference",
      subcategory: "SGC 會議系統",
      image: "assets/images/showcase-conference.jpg",
      summary: "DSC-7200 會議系統專用列席單元，提供清楚穩定的會議發言與抗干擾表現。",
      highlights: ["列席代表單元", "清晰語音還原", "耐操好維護"],
      specs: [
        "型號：DSC-7200 系列桌上型列席麥克風"
      ]
    },
    {
      id: "sgc-eink-73",
      name: "7.3 吋全彩 E-Ink Spectra 6 智慧電子桌牌",
      brand: "SGC CONFERENCE",
      category: "conference",
      subcategory: "電子桌牌",
      image: "assets/images/showcase-conference.jpg",
      summary: "六色電子紙雙面顯示含筆槽設計，透過 BLE 5.0 / NFC 與 E-sign App 秒速更新，無紙化環保會議首選。",
      highlights: ["7.3 吋 E-Ink 六色", "雙面顯示含筆槽", "AAA 電池續航 8 個月"],
      specs: [
        "顯示螢幕：7.3 吋 E Ink Spectra 6 (800×480，支援黑/白/紅/黃/藍/綠六色)，雙面顯示並附筆槽",
        "連線管理：E-sign App (Android 7.0+)、支援 BLE 5.0 藍牙與 NFC 近場感應更新",
        "電力與機身：AAA × 2 電池續航約 8 個月 (每日更新 4 次)、173.8 × 141.8 × 73.6 mm / 206 g"
      ]
    },

    /* ======================================================================
       各類線材 > 麥克風線 (1 model)
       ====================================================================== */
    {
      id: "cmp-cel001",
      name: "CMP CEL001 專業 24AWG 麥克風線",
      brand: "CMP CABLE",
      category: "cable",
      subcategory: "麥克風線",
      image: "assets/images/showcase-stage-av.jpg",
      summary: "採用高純度 24AWG 導體規格與優質屏蔽層，確保長距離工程佈線低雜訊、訊號純淨。",
      highlights: ["導體規格 24AWG", "工程佈線級屏蔽", "低損耗純淨傳輸"],
      specs: [
        "型號與規格：CMP CEL001 麥克風線，導體規格 24AWG",
        "應用場域：專業錄音、舞台演出、禮堂與會議室工程配線"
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
