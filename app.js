(() => {
  'use strict';

  const resolveSprite = (p) => (typeof __INLINE_SPRITES !== 'undefined' && __INLINE_SPRITES[p]) ? __INLINE_SPRITES[p] : p;

  const MASCOTS = [
    { id: 'mina', name: 'Mina', tag: 'HUMANOID', blurb: 'Blush Rose knit cardigan, round pixel glasses & cinema popcorn.', frames: { roam: ['frame_02', 'frame_03'], cinema: ['frame_11', 'frame_15'], music: ['frame_15', 'frame_05'], sleep: ['frame_12', 'frame_12'], happy: ['frame_15', 'frame_01'] } },
    { id: 'lumi', name: 'Lumi', tag: 'HUMANOID', blurb: 'Starlight tea pixel witch with lavender hat & glowing spellbook.', frames: { roam: ['frame_02', 'frame_03'], cinema: ['frame_11', 'frame_15'], music: ['frame_15', 'frame_05'], sleep: ['frame_12', 'frame_12'], happy: ['frame_15', 'frame_01'] } },
    { id: 'ren', name: 'Ren', tag: 'HUMANOID', blurb: 'Sage hoodie beatmaker with retro headphones & movie snacks.', frames: { roam: ['frame_02', 'frame_03'], cinema: ['frame_11', 'frame_15'], music: ['frame_15', 'frame_05'], sleep: ['frame_12', 'frame_12'], happy: ['frame_15', 'frame_01'] } },
    { id: 'miso_ginger', name: 'Miso (Ginger)', tag: '4 COATS', blurb: 'Warm tabby cat — switchable Ginger, White, Black & Siamese coats.', frames: { roam: ['frame_02', 'frame_03'], cinema: ['frame_11', 'frame_15'], music: ['frame_15', 'frame_05'], sleep: ['frame_12', 'frame_12'], happy: ['frame_15', 'frame_01'] } },
    { id: 'miso_siamese', name: 'Miso (Siamese)', tag: 'COAT', blurb: 'Cream seal-point Siamese with cocoa mask & icy sky-blue eyes.', frames: { roam: ['frame_02', 'frame_03'], cinema: ['frame_11', 'frame_15'], music: ['frame_15', 'frame_05'], sleep: ['frame_12', 'frame_12'], happy: ['frame_15', 'frame_01'] } },
    { id: 'kitsu_orange', name: 'Kitsu (Autumn)', tag: '2 COATS', blurb: 'Playful autumn fox with fluffy tail & Snow Fox winter coat.', frames: { roam: ['frame_02', 'frame_03'], cinema: ['frame_11', 'frame_15'], music: ['frame_15', 'frame_05'], sleep: ['frame_12', 'frame_12'], happy: ['frame_15', 'frame_01'] } },
    { id: 'kitsu_snow', name: 'Kitsu (Snow)', tag: 'COAT', blurb: 'Arctic snow fox with sky-blue eyes & winter shading.', frames: { roam: ['frame_02', 'frame_03'], cinema: ['frame_11', 'frame_15'], music: ['frame_15', 'frame_05'], sleep: ['frame_12', 'frame_12'], happy: ['frame_15', 'frame_01'] } },
    { id: 'pufu', name: 'Pufu', tag: 'BUNNY', blurb: 'Floppy-eared mochi bunny puffing cheeks over cinema popcorn.', frames: { roam: ['frame_02', 'frame_03'], cinema: ['frame_11', 'frame_15'], music: ['frame_15', 'frame_05'], sleep: ['frame_12', 'frame_12'], happy: ['frame_15', 'frame_01'] } }
  ];

  const I18N = {
    en: {
      nav_mascots: 'Mascots (8)', nav_features: 'Features', nav_studio: 'Studio', nav_pricing: 'Steam & Android', nav_press: 'Press Kit',
      eyebrow: '100% Offline · Zero Accounts · Zero Telemetry',
      hero_title: 'A cozy desk buddy that watches movies with you.',
      hero_lead: 'Minshie brings 8 animated pixel-chibi companions, automatic popcorn Cinema Mode, offline Rain & Fireplace soundscapes, interactive desktop toys, and a built-in Pixel Studio — one fair price on Steam, completely free on Android.',
      cta_steam: 'Steam PC · $6.99 (Coming Soon)', cta_android: 'Download Android APK (Free)',
      trust_cpu: '0% CPU in Fullscreen Games', trust_perm: '0 Internet Permissions (Android)', trust_lang: '10 Steam Languages Built-In',
      pose_roam: 'Roam', pose_cinema: 'Cinema Popcorn', pose_music: 'Music Vibe', pose_sleep: 'Cozy Nap',
      toy_yarn: 'Throw Yarn Ball', toy_boba: 'Drop Boba Treat', toy_pet: 'Pet Mascot (+XP)',
      roster_title: '8 Hand-Crafted Mascots — Zero DLC Locks',
      roster_sub: 'Click any companion to swap them onto the live preview above. Every mascot includes 25 frames, Cinema popcorn poses, and full Shimeji .ZIP compatibility.',
      feat_title: 'Built for Focus, Movies, and Creative Tinkering',
      feat_sub: 'Designed with Fibonacci spacing, native performance, and respectful system etiquette.',
      f_ambient_title: '100% Offline Procedural Cozy Soundscapes',
      f_ambient_body: 'Mix Rain, Fireplace Crackle, Cafe Hum, and Soft Lofi Chimes synthesized live with zero external audio packs. Automatically pauses in fullscreen games so CPU drops to 0%. Try a live Web Audio preview below:',
      f_cinema_title: 'Smart Audio-Gated Cinema Mode (PC & Android)',
      f_cinema_body: 'Video players (YouTube, Netflix, Twitch, VLC) keep your mascot awake in the corner with popcorn and click-through ghosting while audio plays — snooze anytime with Ctrl+Alt+C, 5-tap, or Quick Tile. Fullscreen games automatically sleep at 0% CPU.',
      f_toys_title: 'Desktop Toys & Cozy Daily Streaks',
      f_toys_body: 'Toss a bouncy Yarn Ball or drop a Boba Treat directly onto your desktop. Mascots chase, bat, and nibble for bonus XP, unlocking 7 local milestone badges — zero cloud FOMO or streak punishment.',
      f_studio_title: 'Built-In Pixel & Style Studio + PC ↔ Android Offline .ZIP Transfer',
      f_studio_body: 'Draw crisp Nearest-Neighbor sprites (32/64/128px) with onion skinning, custom accessory slots & alignment offsets, then export a lossless .ZIP file for manual offline transfer to Minshie Android (no cloud or account needed).',
      clarify_rule: 'Fullscreen Video vs. Fullscreen Game: When watching fullscreen YouTube/Netflix/VLC with active audio, Cinema Mode keeps your mascot tucked safely in the corner without blocking clicks. When a fullscreen or borderless D3D/UWP game launches on any monitor, Minshie automatically pauses physics and audio at 0% CPU. Android supports Cinema Mode via foreground video app + active audio detection.',
      audio_play: 'Preview Soundscape', audio_stop: 'Stop Soundscape',
      studio_title: 'Real Beta v2.2.1 App Screenshots', studio_sub: 'Captured live from Minshie Desktop Beta v2.2.1 in both Cozy Cream and Architectural Anthracite themes.',
      pricing_title: 'Fair One-Time Pricing — Zero Dark Patterns', pricing_sub: 'No gacha, no lootboxes, no account walls, and no monthly subscriptions. Own Minshie forever.',
      price_once: 'one-time purchase (regional PPP pricing)', price_free: 'Free', price_adfree: 'forever · 0 ads · 0 internet permissions',
      cta_steam_card: 'Steam Coming Soon · Press Kit', cta_android_card: 'Download APK (Google Drive)',
      patreon_title: 'Ethical Community Support (Patreon)', patreon_sub: 'Zero paywalled features — every tool and mascot stays unlocked for all players. Patrons fund new free mascots, languages, and community raffles.',
      patreon_t1_name: 'Desk Buddy', patreon_t1_desc: 'Name in offline Community Credits + Discord Supporter role + early access to BETA v2.2.1+ release notes.',
      patreon_t2_name: 'Mochi & Boba Club', patreon_t2_desc: 'All Desk Buddy perks + monthly Free Mascot & Accessory Vote + early preview of community .zip packs.',
      patreon_t3_name: 'Pixel Atelier', patreon_t3_desc: 'All Club perks + raw layered mascot source files & hitbox/timing templates + entry in monthly Community Mascot Raffle (winner’s pet/OC drawn free for everyone).',
      cta_patreon: 'Support on Patreon (patreon.com/minshie)',
      press_title: 'Steamworks & Creator Press Kit', press_sub: 'Beta v2.2.1 high-DPI Anthracite & Cozy Cream key art, transparent wordmark, and ready-to-share store capsules bundled locally in MinshieMedia/SteamKit.',
      steam_modal_title: 'Minshie on Steam — Beta v2.2.1 & Next Fest',
      steam_modal_body: 'Minshie PC Edition ($6.99 one-time with regional PPP pricing) is preparing for Steam Next Fest. While the Steam store listing finalizes, you can inspect the full Beta v2.2.1 Steamworks Press Kit or grab the free, zero-internet-permission Android APK directly.',
      steam_modal_store: 'Open Steam Storefront', steam_modal_press: 'View Press Kit', steam_modal_close: 'Close',
      theme_dark: 'Anthracite', theme_light: 'Cozy Cream'
    },
    tr: {
      nav_mascots: 'Maskotlar (8)', nav_features: 'Özellikler', nav_studio: 'Stüdyo', nav_pricing: 'Steam & Android', nav_press: 'Basın Kiti',
      eyebrow: '%100 Çevrimdışı · Hesapsız · Telemetrisiz',
      hero_title: 'Seninle film izleyen sıcak masaüstü arkadaşın.',
      hero_lead: 'Minshie; 8 animasyonlu pixel-chibi maskot, otomatik patlamış mısır Sinema Modu, çevrimdışı Yağmur & Şömine ses mikseri, masaüstü oyuncakları ve dahili Piksel Stüdyosu sunar — Steam’de tek seferlik adil ücret, Android’de tamamen ücretsiz.',
      cta_steam: 'Steam PC · $6.99 (Yakında)', cta_android: 'Android APK İndir (Ücretsiz)',
      trust_cpu: 'Tam Ekran Oyunda %0 CPU', trust_perm: '0 İnternet İzni (Android)', trust_lang: '10 Steam Dili Dahili',
      pose_roam: 'Gezin', pose_cinema: 'Sinema Mısır', pose_music: 'Müzik Ritmi', pose_sleep: 'Kısa Uyku',
      toy_yarn: 'Yün Topu At', toy_boba: 'Boba İkramı Bırak', toy_pet: 'Maskotu Okşa (+XP)',
      roster_title: '8 Özgün Maskot — DLC Kilidi Yok',
      roster_sub: 'Yukarıdaki canlı sahnede denemek için bir maskota tıkla. Her karakter 25 kare, Sinema mısır pozu ve tam Shimeji .ZIP uyumluluğuyla gelir.',
      feat_title: 'Odaklanma, Film Keyfi ve Yaratıcılık İçin',
      feat_sub: 'Fibonacci oranları, yerel performans ve saygılı sistem kurallarıyla tasarlandı.',
      f_ambient_title: '%100 Çevrimdışı Prosedürel Ortam Sesleri',
      f_ambient_body: 'Harici ses dosyası olmadan canlı sentezlenen Yağmur, Şömine Çıtırtısı, Kafe Uğultusu ve Lofi Çanları karıştır. Tam ekran oyunlarda CPU %0 olacak şekilde otomatik susar. Aşağıda Web Audio önizlemesini dene:',
      f_cinema_title: 'Sese Duyarlı Sinema Modu (PC & Android)',
      f_cinema_body: 'YouTube, Netflix, Twitch ve VLC’de ses çalarken maskot köşede patlamış mısırıyla uyanık kalır ve tıklamaları geçirir — Ctrl+Alt+C, 5-tık veya Quick Tile ile video bitene kadar ertelenebilir. Tam ekran oyunlarda ise otomatik %0 CPU uykusuna geçer.',
      f_toys_title: 'Masaüstü Oyuncakları & Günlük Seriler',
      f_toys_body: 'Zıplayan Yün Topu fırlat veya Boba ikramı bırak. Maskotlar koşup oynayarak bonus XP ve 7 yerel rozet kazandırır — bulut baskısı veya seri cezası yok.',
      f_studio_title: 'Dahili Piksel & Stil Stüdyosu + PC ↔ Android Çevrimdışı .ZIP Aktarımı',
      f_studio_body: 'Soğan zarı ve Nearest-Neighbor (32/64/128px) desteğiyle sprite çiz, özel aksesuarlarını hizala ve kayıpsız .ZIP paketini hesap/bulut olmadan Minshie Android’e çevrimdışı aktar.',
      clarify_rule: 'Tam Ekran Video vs. Tam Ekran Oyun: Ses çalan tam ekran YouTube/Netflix/VLC videolarında Sinema Modu maskotu köşede tıklama geçirgen tutar. Herhangi bir monitörde tam ekran veya çerçevesiz D3D/UWP oyun açıldığında ise Minshie fizik ve sesi %0 CPU uyku moduna alır. Android’de ön plan video uygulaması + aktif ses algılamasıyla Sinema Modu desteklenir.',
      audio_play: 'Ses Ortamını Dinle', audio_stop: 'Sesi Durdur',
      studio_title: 'Gerçek Beta v2.2.1 Uygulama Görüntüleri', studio_sub: 'Minshie Masaüstü Beta v2.2.1 Krem (Açık) ve Antrasit (Koyu) temalarından canlı alındı.',
      pricing_title: 'Adil Tek Seferlik Fiyat — Karanlık Desen Yok', pricing_sub: 'Gacha yok, abonelik yok, hesap zorunluluğu yok. Bir kez al, sonsuza kadar senin.',
      price_once: 'tek seferlik (bölgesel fiyatlandırma)', price_free: 'Ücretsiz', price_adfree: 'sonsuza dek · 0 reklam · 0 internet izni',
      cta_steam_card: 'Steam Yakında · Basın Kiti', cta_android_card: 'APK İndir (Google Drive)',
      patreon_title: 'Etik Topluluk Desteği (Patreon)', patreon_sub: 'Hiçbir özellik ödeme duvarı arkasında değildir — tüm araçlar herkese açık kalır. Destekçiler yeni ücretsiz maskotları ve çekilişleri fonlar.',
      patreon_t1_name: 'Desk Buddy', patreon_t1_desc: 'Çevrimdışı Topluluk Teşekkürlerinde isim, Discord Destekçi rolü ve BETA v2.2.1+ sürüm notlarına erken erişim.',
      patreon_t2_name: 'Mochi & Boba Club', patreon_t2_desc: 'Tüm Desk Buddy ayrıcalıkları + aylık Ücretsiz Maskot & Aksesuar Oylaması + topluluk .zip paketlerine erken önizleme.',
      patreon_t3_name: 'Pixel Atelier', patreon_t3_desc: 'Tüm Club ayrıcalıkları + ham katmanlı maskot kaynak dosyaları, hitbox/zamanlama şablonları ve aylık Topluluk Maskot Çekilişi (kazananın evcil hayvanı/OC’si herkes için ücretsiz çizilir).',
      cta_patreon: 'Patreon’da Destekle (patreon.com/minshie)',
      press_title: 'Steamworks & Basın Kiti', press_sub: 'Beta v2.2.1 yüksek çözünürlüklü Antrasit & Krem mağaza kapsülleri ve şeffaf logo MinshieMedia/SteamKit içinde hazır.',
      steam_modal_title: 'Steam’de Minshie — Beta v2.2.1 & Next Fest',
      steam_modal_body: 'Minshie PC Sürümü (tek seferlik $6.99 ve bölgesel fiyatlandırma) Steam Next Fest için hazırlanıyor. Mağaza sayfası yayına alınırken aşağıdaki Basın Kitini inceleyebilir veya internet izinsiz ücretsiz Android APK’yı hemen indirebilirsin.',
      steam_modal_store: 'Steam Mağazasını Aç', steam_modal_press: 'Basın Kitine Git', steam_modal_close: 'Kapat',
      theme_dark: 'Antrasit', theme_light: 'Krem Tema'
    },
    zh: {
      nav_mascots: '吉祥物 (8)', nav_features: '功能', nav_studio: '工作室', nav_pricing: 'Steam 与 Android', nav_press: '媒体包',
      eyebrow: '100% 离线 · 无需账号 · 零追踪',
      hero_title: '陪你一起看电影的治愈系桌面伙伴。',
      hero_lead: 'Minshie 拥有 8 位像素动画伙伴、自动爆米花影院模式、离线雨声与壁炉白噪音、桌面玩具以及内置像素动画工作室——Steam 一次买断，Android 永久免费无广告。',
      cta_steam: 'Steam PC · $6.99 (即将推出)', cta_android: '下载 Android APK (免费)',
      trust_cpu: '全屏游戏 0% CPU 占用', trust_perm: 'Android 零网络权限', trust_lang: '内置 10 种 Steam 热门语言',
      pose_roam: '漫步', pose_cinema: '影院爆米花', pose_music: '音乐律动', pose_sleep: '小憩',
      toy_yarn: '扔毛线球', toy_boba: '投喂波霸奶茶', toy_pet: '抚摸 (+XP)',
      roster_title: '8 位原创吉祥物 — 无付费 DLC 锁',
      roster_sub: '点击任意伙伴立即在上方桌面舞台体验。支持 25 帧动画与经典 Shimeji .ZIP 导入。',
      feat_title: '为专注、观影与像素创作而生', feat_sub: '采用斐波那契间距与原生性能，不打扰你的日常与游戏。',
      f_cinema_title: '智能声音触发影院模式 (PC 与 Android)',
      f_cinema_body: '播放 YouTube/Netflix/VLC 等有声视频时，伙伴会在角落吃爆米花并开启点击穿透（支持 Ctrl+Alt+C / 5连击 / 快捷磁贴临时暂停）；进入全屏游戏则自动休眠至 0% CPU。',
      f_studio_title: '内置像素与造型工作室 + PC ↔ Android 离线 .ZIP 传输',
      f_studio_body: '支持洋葱皮、Nearest-Neighbor 像素缩放与自定义配饰偏移，无需账号或云同步即可将无损 .ZIP 包手动离线传输至 Android。',
      audio_play: '试听环境音', audio_stop: '停止试听',
      studio_title: 'Beta v2.2.1 实机界面截图', studio_sub: '支持奶油浅色与炭黑深色主题（Beta v2.2.1）。',
      pricing_title: '公平买断制 — 零套路', pricing_sub: '无抽卡、无订阅、无登录墙。',
      price_once: '一次性买断（支持区域定价）', price_free: '免费', price_adfree: '永久 · 无广告 · 零网络权限',
      cta_steam_card: 'Steam 即将推出 · 媒体包', cta_android_card: '下载 APK (Google Drive)',
      patreon_title: 'Patreon 社区支持', patreon_sub: '所有核心功能永久免费开放，赞助将用于制作更多免费角色、语言与社区抽奖。',
      cta_patreon: '在 Patreon 支持我们',
      press_title: 'Steamworks 商店素材与媒体包', press_sub: 'Beta v2.2.1 炭黑与奶油风格高清商店封面与透明 Logo 已整理在本地 SteamKit 目录中。',
      theme_dark: '炭黑深色', theme_light: '奶油浅色'
    },
    ru: {
      nav_mascots: 'Маскоты (8)', nav_features: 'Функции', nav_studio: 'Студия', nav_pricing: 'Steam и Android', nav_press: 'Пресс-кит',
      eyebrow: '100% Офлайн · Без аккаунтов · Без телеметрии',
      hero_title: 'Уютный друг на рабочем столе, который смотрит фильмы с тобой.',
      hero_lead: '8 анимированных пиксельных маскотов, авто-режим кинотеатра с попкорном, офлайн-микшер звуков дождя и камина, игрушки и Пиксель-студия. Разовая покупка в Steam, бесплатно на Android.',
      cta_steam: 'Steam ПК · $6.99 (Скоро)', cta_android: 'Скачать Android APK (Бесплатно)',
      trust_cpu: '0% ЦП в полноэкранных играх', trust_perm: '0 сетевых разрешений (Android)', trust_lang: '10 языков Steam',
      pose_roam: 'Прогулка', pose_cinema: 'Кино и попкорн', pose_music: 'Музыка', pose_sleep: 'Сон',
      toy_yarn: 'Клубок ниток', toy_boba: 'Угостить Боба', toy_pet: 'Погладить (+XP)',
      roster_title: '8 оригинальных маскотов — без платных DLC', roster_sub: 'Нажмите на любого персонажа, чтобы переключить его на сцене выше.',
      feat_title: 'Для фокуса, кино и творчества', feat_sub: 'Нативная скорость и аккуратный дизайн по числам Фибоначчи.',
      f_cinema_title: 'Режим кинотеатра по звуку (ПК и Android)',
      f_cinema_body: 'При просмотре YouTube/Netflix/VLC со звуком маскот остаётся в углу с попкорном и пропуском кликов (пауза по Ctrl+Alt+C, 5-тап или плитке). В полноэкранных играх — авто-сон 0% ЦП.',
      f_studio_title: 'Пиксель- и стиль-студия + Офлайн перенос .ZIP между ПК и Android',
      f_studio_body: 'Рисуйте спрайты с Nearest-Neighbor и смещением аксессуаров, а затем переносите .ZIP-пакеты на Android вручную без облака и аккаунтов.',
      audio_play: 'Прослушать микшер', audio_stop: 'Остановить звук',
      studio_title: 'Скриншоты Beta v2.2.1', studio_sub: 'Снято вживую в Beta v2.2.1 (светлая и тёмная темы).',
      pricing_title: 'Честная цена — без подписок', pricing_sub: 'Никакой гачи и скрытых платежей.',
      price_once: 'разовая покупка', price_free: 'Бесплатно', price_adfree: 'навсегда · без рекламы',
      cta_steam_card: 'Steam скоро · Пресс-кит', cta_android_card: 'Скачать APK (Google Drive)',
      patreon_title: 'Поддержка на Patreon', patreon_sub: 'Все функции доступны сразу — донаты помогают создавать новых бесплатных маскотов.',
      cta_patreon: 'Поддержать на Patreon',
      press_title: 'Материалы Steamworks и Пресс-кит', press_sub: 'Готовые капсулы Steam Beta v2.2.1 и логотипы в MinshieMedia/SteamKit.',
      theme_dark: 'Антрацит', theme_light: 'Крем'
    },
    es: {
      nav_mascots: 'Mascotas (8)', nav_features: 'Funciones', nav_studio: 'Estudio', nav_pricing: 'Steam y Android', nav_press: 'Press Kit',
      eyebrow: '100% Sin Conexión · Sin Cuentas · Sin Telemetría',
      hero_title: 'Un compañero acogedor que ve películas contigo.',
      hero_lead: '8 mascotas pixeladas, Modo Cine con palomitas automático, sonidos de lluvia y chimenea sin conexión, juguetes interactivos y Estudio de Píxeles. Pago único en Steam y gratis en Android.',
      cta_steam: 'Steam PC · $6.99 (Próximamente)', cta_android: 'Descargar APK Android (Gratis)',
      trust_cpu: '0% CPU en juegos pantalla completa', trust_perm: '0 permisos de Internet', trust_lang: '10 idiomas de Steam',
      pose_roam: 'Explorar', pose_cinema: 'Cine Palomitas', pose_music: 'Música', pose_sleep: 'Siesta',
      toy_yarn: 'Lanzar Ovillo', toy_boba: 'Dar Boba', toy_pet: 'Acariciar (+XP)',
      roster_title: '8 Mascotas Artesanales — Sin DLC de Pago', roster_sub: 'Haz clic en cualquier compañero para probarlo en el escritorio interactivo.',
      feat_title: 'Hecho para Concentración, Cine y Arte', feat_sub: 'Rendimiento nativo y diseño acogedor.',
      f_cinema_title: 'Modo Cine por Audio (PC y Android)',
      f_cinema_body: 'Con YouTube/Netflix/VLC reproduciendo audio, tu mascota se queda en la esquina sin bloquear clics (pausa temporal con Ctrl+Alt+C, 5 toques o Quick Tile). En juegos a pantalla completa pasa a 0% CPU.',
      f_studio_title: 'Estudio Pixel y Estilo + Transferencia Offline .ZIP PC ↔ Android',
      f_studio_body: 'Crea sprites con Nearest-Neighbor y ajusta accesorios para transferir paquetes .ZIP manualmente sin nube ni cuentas.',
      audio_play: 'Probar Sonido', audio_stop: 'Detener Sonido',
      studio_title: 'Capturas Reales Beta v2.2.1', studio_sub: 'Temas Crema y Antracita incluidos en Beta v2.2.1.',
      pricing_title: 'Precio Justo — Sin Suscripciones', pricing_sub: 'Sin gacha ni muros de pago.',
      price_once: 'pago único', price_free: 'Gratis', price_adfree: 'siempre · sin anuncios',
      cta_steam_card: 'Steam Próximamente · Press Kit', cta_android_card: 'Descargar APK (Google Drive)',
      patreon_title: 'Apoyo Ético en Patreon', patreon_sub: 'Todo permanece desbloqueado para toda la comunidad.',
      cta_patreon: 'Apoyar en Patreon',
      press_title: 'Cápsulas Steamworks y Press Kit', press_sub: 'Arte de alta resolución Beta v2.2.1 listo para Steam.',
      theme_dark: 'Antracita', theme_light: 'Crema'
    },
    pt: {
      nav_mascots: 'Mascotes (8)', nav_features: 'Recursos', nav_studio: 'Estúdio', nav_pricing: 'Steam e Android', nav_press: 'Press Kit',
      eyebrow: '100% Offline · Sem Contas · Sem Telemetria',
      hero_title: 'Um companheiro fofo que assiste filmes com você.',
      hero_lead: '8 mascotes pixelados, Modo Cinema com pipoca automático, sons offline de chuva e lareira, brinquedos e Estúdio Pixel. Compra única no Steam e grátis no Android.',
      cta_steam: 'Steam PC · $6.99 (Em breve)', cta_android: 'Baixar APK Android (Grátis)',
      trust_cpu: '0% CPU em jogos tela cheia', trust_perm: '0 permissões de Internet', trust_lang: '10 idiomas do Steam',
      pose_roam: 'Passear', pose_cinema: 'Cinema Pipoca', pose_music: 'Música', pose_sleep: 'Soneca',
      toy_yarn: 'Jogar Novelo', toy_boba: 'Dar Boba', toy_pet: 'Fazer Carinho (+XP)',
      roster_title: '8 Mascotes Feitos à Mão — Sem DLC Pago', roster_sub: 'Clique em qualquer mascote para testar no palco acima.',
      feat_title: 'Feito para Foco, Filmes e Criatividade', feat_sub: 'Desempenho nativo e design aconchegante.',
      f_cinema_title: 'Modo Cinema por Áudio (PC e Android)',
      f_cinema_body: 'No YouTube/Netflix/VLC com áudio ativo, o mascote fica no canto sem bloquear cliques (pausa rápida com Ctrl+Alt+C, 5 toques ou Quick Tile). Em jogos tela cheia dorme com 0% CPU.',
      f_studio_title: 'Estúdio Pixel & Estilo + Transferência Offline .ZIP PC ↔ Android',
      f_studio_body: 'Desenhe sprites com Nearest-Neighbor e transfira pacotes .ZIP manualmente sem nuvem ou conta.',
      audio_play: 'Ouvir Ambiente', audio_stop: 'Parar Som',
      studio_title: 'Capturas Reais Beta v2.2.1', studio_sub: 'Temas Creme e Antracite integrados no Beta v2.2.1.',
      pricing_title: 'Preço Único Justo', pricing_sub: 'Sem assinaturas, sem gacha.',
      price_once: 'compra única', price_free: 'Grátis', price_adfree: 'para sempre · sem anúncios',
      cta_steam_card: 'Steam Em Breve · Press Kit', cta_android_card: 'Baixar APK (Google Drive)',
      patreon_title: 'Apoio da Comunidade (Patreon)', patreon_sub: 'Todos os recursos permanecem liberados para todos.',
      cta_patreon: 'Apoiar no Patreon',
      press_title: 'Kit Steamworks e Imprensa', press_sub: 'Cápsulas prontas Beta v2.2.1 em MinshieMedia/SteamKit.',
      theme_dark: 'Antracite', theme_light: 'Creme'
    },
    de: {
      nav_mascots: 'Maskottchen (8)', nav_features: 'Funktionen', nav_studio: 'Studio', nav_pricing: 'Steam & Android', nav_press: 'Pressekit',
      eyebrow: '100% Offline · Kein Konto · Keine Telemetrie',
      hero_title: 'Ein gemütlicher Desktop-Gefährte für Filmabende.',
      hero_lead: '8 animierte Pixel-Maskottchen, automatischer Popcorn-Kinomodus, Offline-Klangwelten (Regen & Kamin), Desktop-Spielzeug und Pixel-Studio. Einmalig auf Steam, kostenlos auf Android.',
      cta_steam: 'Steam PC · $6.99 (Bald)', cta_android: 'Android APK laden (Kostenlos)',
      trust_cpu: '0% CPU in Vollbildspielen', trust_perm: '0 Internetberechtigungen', trust_lang: '10 Steam-Sprachen',
      pose_roam: 'Streifen', pose_cinema: 'Kino-Popcorn', pose_music: 'Musik', pose_sleep: 'Nickerchen',
      toy_yarn: 'Wollknäuel', toy_boba: 'Boba-Snack', toy_pet: 'Streicheln (+XP)',
      roster_title: '8 Handgefertigte Maskottchen', roster_sub: 'Klicke ein Maskottchen an, um es oben live auszuprobieren.',
      feat_title: 'Für Fokus, Filme und Pixel-Kunst', feat_sub: 'Native Geschwindigkeit, klare Fibonacci-Proportionen.',
      f_cinema_title: 'Audio-gesteuerter Kinomodus (PC & Android)',
      f_cinema_body: 'Bei YouTube/Netflix/VLC mit Ton bleibt dein Maskottchen klickdurchlässig in der Ecke (Schlummer via Ctrl+Alt+C, 5-Tap oder Quick Tile). Vollbildspiele schlafen bei 0% CPU.',
      f_studio_title: 'Pixel- & Stil-Studio + Offline-.ZIP-Transfer PC ↔ Android',
      f_studio_body: 'Erstelle Pixel-Sprites mit Nearest-Neighbor und übertrage .ZIP-Pakete manuell & offline nach Android.',
      audio_play: 'Klangwelt testen', audio_stop: 'Ton stoppen',
      studio_title: 'Echte Beta v2.2.1 Screenshots', studio_sub: 'Hell (Creme) und Dunkel (Anthrazit) aus Beta v2.2.1.',
      pricing_title: 'Fairer Einmalpreis — Keine Abos', pricing_sub: 'Kein Gacha, keine Paywalls.',
      price_once: 'Einmalkauf', price_free: 'Kostenlos', price_adfree: 'dauerhaft · werbefrei',
      cta_steam_card: 'Steam Bald · Pressekit', cta_android_card: 'APK laden (Google Drive)',
      patreon_title: 'Faire Unterstützung (Patreon)', patreon_sub: 'Alle Funktionen bleiben für alle freigeschaltet.',
      cta_patreon: 'Auf Patreon unterstützen',
      press_title: 'Steamworks-Kapseln & Pressekit', press_sub: 'Hochauflösende Beta v2.2.1 Store-Assets in MinshieMedia/SteamKit.',
      theme_dark: 'Anthrazit', theme_light: 'Creme'
    },
    fr: {
      nav_mascots: 'Mascottes (8)', nav_features: 'Fonctions', nav_studio: 'Studio', nav_pricing: 'Steam & Android', nav_press: 'Kit Presse',
      eyebrow: '100% Hors-ligne · Sans Compte · Zéro Télémétrie',
      hero_title: 'Un compagnon cosy qui regarde des films avec vous.',
      hero_lead: '8 mascottes pixelisées, Mode Cinéma pop-corn automatique, ambiances pluie & cheminée hors-ligne, jouets interactifs et Studio Pixel. Achat unique sur Steam, gratuit sur Android.',
      cta_steam: 'Steam PC · $6.99 (Bientôt)', cta_android: 'Télécharger APK Android (Gratuit)',
      trust_cpu: '0% CPU en jeu plein écran', trust_perm: '0 permission Internet', trust_lang: '10 langues Steam',
      pose_roam: 'Balade', pose_cinema: 'Cinéma Pop-corn', pose_music: 'Musique', pose_sleep: 'Sieste',
      toy_yarn: 'Pelote de laine', toy_boba: 'Offrir un Boba', toy_pet: 'Caresser (+XP)',
      roster_title: '8 Mascottes Originales — Sans DLC Payant', roster_sub: 'Cliquez sur une mascotte pour la tester sur la scène en direct.',
      feat_title: 'Conçu pour le Focus, le Cinéma et la Création', feat_sub: 'Performances natives et design harmonieux.',
      f_cinema_title: 'Mode Cinéma par Audio (PC & Android)',
      f_cinema_body: 'Sous YouTube/Netflix/VLC avec son actif, la mascotte reste en coin sans bloquer les clics (pause via Ctrl+Alt+C, 5-tap ou Quick Tile). En jeu plein écran : veille 0% CPU.',
      f_studio_title: 'Studio Pixel & Style + Transfert .ZIP Hors-ligne PC ↔ Android',
      f_studio_body: 'Dessinez en Nearest-Neighbor et transférez vos packs .ZIP hors-ligne vers Android sans cloud ni compte.',
      audio_play: 'Écouter l’ambiance', audio_stop: 'Arrêter le son',
      studio_title: 'Captures Réelles Beta v2.2.1', studio_sub: 'Thèmes Crème et Anthracite inclus dans Beta v2.2.1.',
      pricing_title: 'Prix Unique Équitable', pricing_sub: 'Sans abonnement ni microtransactions.',
      price_once: 'achat unique', price_free: 'Gratuit', price_adfree: 'toujours · sans pub',
      cta_steam_card: 'Steam Bientôt · Kit Presse', cta_android_card: 'Télécharger APK (Google Drive)',
      patreon_title: 'Soutien Communautaire (Patreon)', patreon_sub: 'Chaque fonction reste ouverte à tous.',
      cta_patreon: 'Soutenir sur Patreon',
      press_title: 'Kit Steamworks & Presse', press_sub: 'Capsules haute définition Beta v2.2.1 dans MinshieMedia/SteamKit.',
      theme_dark: 'Anthracite', theme_light: 'Crème'
    },
    ja: {
      nav_mascots: 'マスコット (8)', nav_features: '機能', nav_studio: 'スタジオ', nav_pricing: 'Steam・Android', nav_press: 'プレスキット',
      eyebrow: '100% オフライン · アカウント不要 · 追跡ゼロ',
      hero_title: '一緒に映画を観てくれる、やさしいデスクトップの相棒。',
      hero_lead: '8体のピクセルアニメーション相棒、自動ポップコーンシネマモード、オフライン雨音＆暖炉ミキサー、デスクトップおもちゃ、内蔵ピクセルスタジオ。Steam買い切り、Android完全無料。',
      cta_steam: 'Steam PC · $6.99 (近日公開)', cta_android: 'Android APK ダウンロード (無料)',
      trust_cpu: 'フルスクリーンゲーム中 0% CPU', trust_perm: 'ネット権限ゼロ (Android)', trust_lang: 'Steam人気10言語対応',
      pose_roam: 'お散歩', pose_cinema: 'シネマ鑑賞', pose_music: '音楽ノリノリ', pose_sleep: 'お昼寝',
      toy_yarn: '毛糸玉を投げる', toy_boba: 'タピオカを置く', toy_pet: 'なでる (+XP)',
      roster_title: '8体のオリジナルマスコット — 追加課金なし', roster_sub: 'クリックして上のライブステージで試せます。Shimeji .ZIPにも対応。',
      feat_title: '集中・映画・創作のための心地よい設計', feat_sub: 'ネイティブ動作とフィボナッチ比率の洗練されたUI。',
      f_cinema_title: '音声連動シネマモード (PC・Android対応)',
      f_cinema_body: 'YouTube・Netflix・VLC再生中は画面隅でクリック透過のまま待機（Ctrl+Alt+C・5タップ・クイックタイルで一時停止）。フルスクリーンゲーム中は自動で0% CPU休止します。',
      f_studio_title: '内蔵ピクセル＆スタイル工房 ＋ PC ↔ Android オフライン .ZIP 転送',
      f_studio_body: 'Nearest-Neighbor対応ドット工房で作った.ZIPパックをクラウド不要でAndroidへ手動オフライン転送できます。',
      audio_play: '環境音を試聴', audio_stop: '停止',
      studio_title: 'Beta v2.2.1 実機スクリーンショット', studio_sub: 'Beta v2.2.1 クリーム＆アンスラサイト両テーマ対応。',
      pricing_title: '公正な買い切り価格', pricing_sub: 'ガチャ・月額課金・アカウント強制なし。',
      price_once: '買い切り', price_free: '無料', price_adfree: 'ずっと無料 · 広告なし',
      cta_steam_card: 'Steam 近日公開 · プレスキット', cta_android_card: 'APK ダウンロード (Google Drive)',
      patreon_title: 'Patreon コミュニティ支援', patreon_sub: '全機能は全員に開放。支援は新しい無料マスコット制作に充てられます。',
      cta_patreon: 'Patreon で応援する',
      press_title: 'Steamworks 素材＆プレスキット', press_sub: 'Beta v2.2.1 高解像度ストアカプセルをローカル同梱。',
      theme_dark: 'ダーク', theme_light: 'クリーム'
    },
    ko: {
      nav_mascots: '마스코트 (8)', nav_features: '기능', nav_studio: '스튜디오', nav_pricing: 'Steam & Android', nav_press: '프레스킷',
      eyebrow: '100% 오프라인 · 계정 불필요 · 추적 없음',
      hero_title: '함께 영화를 봐주는 포근한 데스크톱 친구.',
      hero_lead: '8종의 픽셀 애니메이션 마스코트, 자동 팝콘 시네마 모드, 오프라인 빗소리·벽난로 믹서, 데스크톱 장난감, 내장 픽셀 스튜디오까지 — Steam 단회 구매, Android 완전 무료.',
      cta_steam: 'Steam PC · $6.99 (출시 예정)', cta_android: 'Android APK 다운로드 (무료)',
      trust_cpu: '전체화면 게임 시 0% CPU', trust_perm: '인터넷 권한 0개 (Android)', trust_lang: 'Steam 인기 10개 언어',
      pose_roam: '산책', pose_cinema: '시네마 팝콘', pose_music: '음악 리듬', pose_sleep: '낮잠',
      toy_yarn: '털실 공 던지기', toy_boba: '버블티 간식', toy_pet: '쓰다듬기 (+XP)',
      roster_title: '8종의 오리지널 마스코트 — 유료 DLC 없음', roster_sub: '마스코트를 클릭해 위 무대에서 바로 체험해 보세요.',
      feat_title: '집중, 영화 감상, 픽셀 창작을 위한 설계', feat_sub: '네이티브 성능과 피보나치 비율의 편안한 UI.',
      f_cinema_title: '오디오 감지 시네마 모드 (PC & Android)',
      f_cinema_body: 'YouTube·Netflix·VLC 오디오 재생 중에는 클릭 통과 상태로 모서리에서 팝콘을 먹습니다(Ctrl+Alt+C·5회 탭·빠른 타일로 일시 중지). 전체화면 게임에서는 자동으로 0% CPU 절전됩니다.',
      f_studio_title: '내장 픽셀·스타일 스튜디오 + PC ↔ Android 오프라인 .ZIP 전송',
      f_studio_body: 'Nearest-Neighbor 도트 편집기와 액세서리 오프셋으로 만든 .ZIP 팩을 클라우드 없이 오프라인으로 Android에 전송하세요.',
      audio_play: '환경음 미리듣기', audio_stop: '소리 끄기',
      studio_title: 'Beta v2.2.1 실제 앱 스크린샷', studio_sub: 'Beta v2.2.1 크림 라이트 & 앤트러사이트 다크 테마 지원.',
      pricing_title: '투명한 단회 결제 — 구독 없음', pricing_sub: '가챠·강제 로그인·페이월이 없습니다.',
      price_once: '단회 구매', price_free: '무료', price_adfree: '평생 무료 · 광고 없음',
      cta_steam_card: 'Steam 출시 예정 · 프레스킷', cta_android_card: 'APK 다운로드 (Google Drive)',
      patreon_title: '윤리적 커뮤니티 후원 (Patreon)', patreon_sub: '모든 기능은 모두에게 열려 있으며 후원금은 새 무료 마스코트 제작에 쓰입니다.',
      cta_patreon: 'Patreon에서 후원하기',
      press_title: 'Steamworks 캡슐 & 프레스킷', press_sub: 'Beta v2.2.1 고해상도 스토어 이미지를 로컬에 제공합니다.',
      theme_dark: '다크', theme_light: '크림'
    }
  };

  const SCREEN_META = {
    modes: { title: 'Cinema Mode, Pomodoro & Offline Ambient Soundscape Mixer', light: 'beta_light_modes.png', dark: 'beta_dark_modes.png' },
    mascots: { title: '8-Mascot Gallery with Live Sandbox & Roster Counter', light: 'beta_light_mascots.png', dark: 'beta_dark_mascots.png' },
    pixel: { title: 'Pixel & Animation Studio — Checkerboard Grid, Onion Skin & Filmstrip', light: 'beta_light_pixel.png', dark: 'beta_dark_pixel.png' },
    style: { title: 'Style Studio — Accessories, Hats, Eyewear & Live Hue Presets', light: 'beta_light_style.png', dark: 'beta_dark_style.png' },
    behavior: { title: 'Behavior, XP & 7 Cozy Offline Milestone Badges', light: 'beta_dark_behavior.png', dark: 'beta_dark_behavior.png' }
  };

  // State
  let lang = 'en';
  let theme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  let activeMascot = MASCOTS[0];
  let activePose = 'roam';
  let activeScreen = 'modes';
  let xp = 0;
  let frameTick = 0;
  let actorX = 50; // percentage 14..86
  let actorDir = 1;
  let toy = null; // { el, x, y, vx, vy, type }
  let happyUntil = 0;

  // DOM refs
  const htmlEl = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');
  const langSelect = document.getElementById('lang-select');
  const stage = document.getElementById('stage');
  const actor = document.getElementById('actor');
  const actorImg = document.getElementById('actor-img');
  const stageStatus = document.getElementById('stage-status');
  const xpCounter = document.getElementById('xp-counter');
  const rosterGrid = document.getElementById('roster-grid');
  const screenImg = document.getElementById('screen-img');
  const screenTitle = document.getElementById('screen-title');
  const steamModal = document.getElementById('steam-modal');
  const steamModalClose = document.getElementById('steam-modal-close');

  function applyTheme(next) {
    theme = next;
    htmlEl.setAttribute('data-theme', theme);
    themeBtn.setAttribute('aria-pressed', String(theme === 'dark'));
    const dict = I18N[lang] || I18N.en;
    themeBtn.textContent = theme === 'dark' ? dict.theme_light : dict.theme_dark;
    updateScreenshot();
  }

  function applyLanguage(next) {
    lang = I18N[next] ? next : 'en';
    htmlEl.lang = lang;
    const dict = I18N[lang];
    const fallback = I18N.en;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = dict[key] || fallback[key];
      if (val) el.textContent = val;
    });
    themeBtn.textContent = theme === 'dark' ? dict.theme_light : dict.theme_dark;
    const audioBtn = document.getElementById('audio-toggle');
    if (audioBtn) {
      audioBtn.textContent = audioRunning ? dict.audio_stop : dict.audio_play;
    }
  }

  function updateScreenshot() {
    const meta = SCREEN_META[activeScreen] || SCREEN_META.modes;
    const file = theme === 'dark' ? meta.dark : meta.light;
    screenImg.src = `assets/screens/${file}`;
    screenImg.alt = `Minshie Beta v2.2.1 — ${meta.title}`;
    screenTitle.textContent = meta.title;
  }

  function buildRoster() {
    rosterGrid.innerHTML = '';
    MASCOTS.forEach((m) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mascot-card';
      btn.setAttribute('aria-pressed', String(m.id === activeMascot.id));
      btn.innerHTML = `
        <img class="mascot-thumb" src="${resolveSprite(`assets/mascots/${m.id}/frame_01.png`)}" alt="${m.name}" style="image-rendering:pixelated">
        <div class="mascot-meta">
          <h3>${m.name}${m.tag ? `<span class="new-tag">${m.tag}</span>` : ''}</h3>
          <p>${m.blurb}</p>
        </div>
      `;
      btn.addEventListener('click', () => {
        activeMascot = m;
        rosterGrid.querySelectorAll('.mascot-card').forEach((c) => c.setAttribute('aria-pressed', 'false'));
        btn.setAttribute('aria-pressed', 'true');
        updateStatusLabel();
        renderActorFrame();
      });
      rosterGrid.appendChild(btn);
    });
  }

  function updateStatusLabel() {
    const poseNames = { roam: 'Roaming', cinema: 'Cinema Popcorn', music: 'Music Vibe', sleep: 'Cozy Nap' };
    stageStatus.textContent = `${activeMascot.name} · ${poseNames[activePose] || 'Active'}`;
  }

  function awardXp(delta, xPct) {
    xp += delta;
    const lvl = 1 + Math.floor(xp / 50);
    xpCounter.textContent = `Lv. ${lvl} · ${xp} XP · Streak 1d`;
    const floater = document.createElement('span');
    floater.className = 'xp-float';
    floater.textContent = `+${delta} XP`;
    floater.style.left = `${Math.max(10, Math.min(86, xPct))}%`;
    floater.style.bottom = '126px';
    stage.appendChild(floater);
    setTimeout(() => floater.remove(), 920);
  }

  function renderActorFrame() {
    const now = performance.now();
    const key = now < happyUntil ? 'happy' : activePose;
    const seq = activeMascot.frames[key] || ['frame_01'];
    const fname = seq[frameTick % seq.length];
    actorImg.src = resolveSprite(`assets/mascots/${activeMascot.id}/${fname}.png`);
    actorImg.alt = `${activeMascot.name} (${key})`;
  }

  function spawnToy(type) {
    if (toy && toy.el) toy.el.remove();
    const el = document.createElement('div');
    el.className = `toy-item ${type === 'yarn' ? 'toy-yarn' : 'toy-boba'}`;
    el.textContent = type === 'yarn' ? 'Y' : 'B';
    const startX = type === 'yarn' ? 22 : 76;
    el.style.left = `${startX}%`;
    el.style.bottom = '210px';
    stage.appendChild(el);
    toy = { el, x: startX, y: 210, vx: (type === 'yarn' ? 0.55 : -0.45), vy: 0, type };
  }

  // Smooth stage physics tick (lightweight, pauses on reduced motion for roaming jitter)
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  setInterval(() => {
    frameTick += 1;
    renderActorFrame();
  }, 340);

  function tickPhysics() {
    if (toy) {
      toy.vy -= 0.45;
      toy.y += toy.vy;
      toy.x += toy.vx;
      if (toy.y <= 38) {
        toy.y = 38;
        toy.vy = Math.abs(toy.vy) > 1.8 ? -toy.vy * 0.58 : 0;
        toy.vx *= 0.94;
      }
      if (toy.x < 8) { toy.x = 8; toy.vx = Math.abs(toy.vx); }
      if (toy.x > 88) { toy.x = 88; toy.vx = -Math.abs(toy.vx); }
      toy.el.style.left = `${toy.x}%`;
      toy.el.style.bottom = `${toy.y}px`;

      // Mascot chases the toy!
      const dx = toy.x - actorX;
      if (Math.abs(dx) > 4) {
        actorX += Math.sign(dx) * 0.72;
        actorDir = Math.sign(dx);
      } else if (toy.y < 52) {
        // Caught toy!
        const caughtX = toy.x;
        const pts = toy.type === 'boba' ? 20 : 12;
        toy.el.remove();
        toy = null;
        happyUntil = performance.now() + 1400;
        awardXp(pts, caughtX);
      }
    } else if (activePose === 'cinema') {
      // Smoothly glide to bottom-right cinema popcorn corner
      actorX += (78 - actorX) * 0.08;
      actorDir = -1;
    } else if (activePose === 'roam' && !reduceMotion) {
      actorX += actorDir * 0.22;
      if (actorX > 82) actorDir = -1;
      if (actorX < 18) actorDir = 1;
    }

    actor.style.left = `${actorX}%`;
    actorImg.style.transform = actorDir < 0 ? 'scaleX(-1)' : 'scaleX(1)';
    requestAnimationFrame(tickPhysics);
  }

  // Procedural Web Audio API Cozy Ambient Mixer (100% offline, mirrors desktop DSP)
  let audioCtx = null;
  let audioRunning = false;
  let gains = {};
  let chimeTimer = null;

  function makeNoiseBuffer(ctx, pink) {
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const out = buf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      if (pink) {
        b0 = 0.997 * b0 + w * 0.029;
        b1 = 0.985 * b1 + w * 0.032;
        b2 = 0.950 * b2 + w * 0.048;
        out[i] = (b0 + b1 + b2 + w * 0.015) * 1.4;
      } else {
        out[i] = w * 0.45;
      }
    }
    return buf;
  }

  function startAudio() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    audioCtx = new AudioCtx();
    const master = audioCtx.createGain();
    master.gain.value = 0.35;
    master.connect(audioCtx.destination);

    // Rain (bandpassed white/pink blend)
    const rainSrc = audioCtx.createBufferSource();
    rainSrc.buffer = makeNoiseBuffer(audioCtx, false);
    rainSrc.loop = true;
    const rainFilter = audioCtx.createBiquadFilter();
    rainFilter.type = 'bandpass';
    rainFilter.frequency.value = 1150;
    rainFilter.Q.value = 0.65;
    gains.rain = audioCtx.createGain();
    rainSrc.connect(rainFilter).connect(gains.rain).connect(master);
    rainSrc.start();

    // Fireplace (warm lowpass pink noise)
    const fireSrc = audioCtx.createBufferSource();
    fireSrc.buffer = makeNoiseBuffer(audioCtx, true);
    fireSrc.loop = true;
    const fireFilter = audioCtx.createBiquadFilter();
    fireFilter.type = 'lowpass';
    fireFilter.frequency.value = 280;
    gains.fire = audioCtx.createGain();
    fireSrc.connect(fireFilter).connect(gains.fire).connect(master);
    fireSrc.start();

    // Cafe Hum (soft midrange rumble)
    const cafeSrc = audioCtx.createBufferSource();
    cafeSrc.buffer = makeNoiseBuffer(audioCtx, true);
    cafeSrc.loop = true;
    const cafeFilter = audioCtx.createBiquadFilter();
    cafeFilter.type = 'bandpass';
    cafeFilter.frequency.value = 480;
    cafeFilter.Q.value = 1.2;
    gains.cafe = audioCtx.createGain();
    cafeSrc.connect(cafeFilter).connect(gains.cafe).connect(master);
    cafeSrc.start();

    // Lofi Chimes (pentatonic sine plucks)
    gains.chimes = audioCtx.createGain();
    gains.chimes.connect(master);
    const notes = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];
    chimeTimer = setInterval(() => {
      if (!audioCtx || !audioRunning) return;
      const lvl = Number(document.getElementById('mix-chimes').value) / 100;
      if (lvl <= 0.02) return;
      const osc = audioCtx.createOscillator();
      const env = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.value = notes[Math.floor(Math.random() * notes.length)];
      const t = audioCtx.currentTime;
      env.gain.setValueAtTime(0.001, t);
      env.gain.exponentialRampToValueAtTime(0.16 * lvl, t + 0.04);
      env.gain.exponentialRampToValueAtTime(0.0008, t + 1.8);
      osc.connect(env).connect(gains.chimes);
      osc.start(t);
      osc.stop(t + 1.85);
    }, 1700);

    audioRunning = true;
    syncMixerGains();
  }

  function stopAudio() {
    if (chimeTimer) { clearInterval(chimeTimer); chimeTimer = null; }
    if (audioCtx) { audioCtx.close().catch(() => {}); audioCtx = null; }
    gains = {};
    audioRunning = false;
  }

  function syncMixerGains() {
    const r = Number(document.getElementById('mix-rain').value);
    const f = Number(document.getElementById('mix-fire').value);
    const c = Number(document.getElementById('mix-cafe').value);
    const ch = Number(document.getElementById('mix-chimes').value);
    document.getElementById('val-rain').textContent = `${r}%`;
    document.getElementById('val-fire').textContent = `${f}%`;
    document.getElementById('val-cafe').textContent = `${c}%`;
    document.getElementById('val-chimes').textContent = `${ch}%`;
    if (audioRunning && gains.rain) {
      gains.rain.gain.value = (r / 100) * 0.42;
      gains.fire.gain.value = (f / 100) * 0.65;
      gains.cafe.gain.value = (c / 100) * 0.55;
      gains.chimes.gain.value = (ch / 100) * 0.6;
    }
  }

  function openSteamModal() {
    if (!steamModal) return;
    steamModal.hidden = false;
    if (steamModalClose) steamModalClose.focus();
  }

  function closeSteamModal() {
    if (!steamModal) return;
    steamModal.hidden = true;
  }

  // Event wiring
  themeBtn.addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark'));
  langSelect.addEventListener('change', (e) => applyLanguage(e.target.value));

  document.querySelectorAll('[data-open-steam-modal]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openSteamModal();
    });
  });
  if (steamModalClose) steamModalClose.addEventListener('click', closeSteamModal);
  if (steamModal) {
    steamModal.addEventListener('click', (e) => {
      if (e.target === steamModal) closeSteamModal();
    });
    steamModal.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', closeSteamModal);
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && steamModal && !steamModal.hidden) {
      closeSteamModal();
    }
  });

  document.querySelectorAll('.pose-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activePose = btn.getAttribute('data-pose');
      stage.setAttribute('data-pose', activePose);
      document.querySelectorAll('.pose-btn').forEach((b) => b.setAttribute('aria-pressed', 'false'));
      btn.setAttribute('aria-pressed', 'true');
      updateStatusLabel();
      renderActorFrame();
    });
  });

  document.getElementById('btn-yarn').addEventListener('click', () => spawnToy('yarn'));
  document.getElementById('btn-boba').addEventListener('click', () => spawnToy('boba'));
  const petAction = () => {
    happyUntil = performance.now() + 1200;
    awardXp(10, actorX);
    renderActorFrame();
  };
  document.getElementById('btn-pet').addEventListener('click', petAction);
  actor.addEventListener('click', petAction);
  actor.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      petAction();
    }
  });

  document.querySelectorAll('.screen-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      activeScreen = tab.getAttribute('data-screen');
      document.querySelectorAll('.screen-tab').forEach((t) => t.setAttribute('aria-selected', 'false'));
      tab.setAttribute('aria-selected', 'true');
      updateScreenshot();
    });
  });

  const audioBtn = document.getElementById('audio-toggle');
  audioBtn.addEventListener('click', () => {
    if (audioRunning) stopAudio(); else startAudio();
    audioBtn.setAttribute('aria-pressed', String(audioRunning));
    const dict = I18N[lang] || I18N.en;
    audioBtn.textContent = audioRunning ? dict.audio_stop : dict.audio_play;
  });

  ['mix-rain', 'mix-fire', 'mix-cafe', 'mix-chimes'].forEach((id) => {
    document.getElementById(id).addEventListener('input', syncMixerGains);
  });

  const PRESETS = {
    rainy: [72, 15, 0, 28],
    hearth: [18, 82, 0, 20],
    cafe: [25, 10, 74, 32],
    silence: [0, 0, 0, 0]
  };
  document.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const vals = PRESETS[btn.getAttribute('data-preset')] || [0, 0, 0, 0];
      ['mix-rain', 'mix-fire', 'mix-cafe', 'mix-chimes'].forEach((id, i) => {
        document.getElementById(id).value = String(vals[i]);
      });
      syncMixerGains();
    });
  });

  // Boot
  buildRoster();
  applyTheme(theme);
  applyLanguage('en');
  updateStatusLabel();
  renderActorFrame();
  syncMixerGains();
  requestAnimationFrame(tickPhysics);
})();
