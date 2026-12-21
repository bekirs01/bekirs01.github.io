// The invite stays in this page. It is the part after "#", which no browser
// sends to a server, and nothing here loads, stores or reports anything.
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var agent = navigator.userAgent;
  var android = /Android/i.test(agent);
  var ios = /iPhone|iPad|iPod/i.test(agent) ||
    (/Macintosh/.test(agent) && navigator.maxTouchPoints > 1);

  // The visitor's own language, English when we do not have it.
  var TEXTS = {
    "en": {
      "title": "You are invited to StillYours",
      "heading": "Someone made a nest for you two",
      "lead": "StillYours is a small home for a couple: one companion to care for, one room, one private chat.",
      "open": "Open in StillYours",
      "or": "No app yet? It is free to install.",
      "ios": "Get it on the App Store",
      "android": "Get it on Google Play",
      "badTitle": "This link is not complete",
      "badLead": "Please open the whole link from your chat, or ask your partner to send it again.",
      "afterAndroid": "After installing, open StillYours. Your invite is already there.",
      "afterIos": "After installing, open the link in your chat again.",
      "phone": "Please open this link on your phone."
    },
    "tr": {
      "title": "StillYours’a davetlisin",
      "heading": "Biri ikiniz için bir yuva kurdu",
      "lead": "StillYours, çiftler için küçük bir ev: birlikte bakacağınız bir dost, tek bir oda, size özel bir sohbet.",
      "open": "StillYours’ta aç",
      "or": "Uygulama henüz yok mu? Ücretsiz yüklenir.",
      "ios": "App Store’dan indir",
      "android": "Google Play’den indir",
      "badTitle": "Bu bağlantı eksik",
      "badLead": "Sohbetindeki bağlantının tamamını aç ya da partnerinden yeniden göndermesini iste.",
      "afterAndroid": "Yükledikten sonra StillYours’u aç. Davetin orada seni bekliyor.",
      "afterIos": "Yükledikten sonra sohbetindeki bağlantıyı yeniden aç.",
      "phone": "Bu bağlantıyı telefonunda aç."
    },
    "ru": {
      "title": "Приглашение в StillYours",
      "heading": "Кто-то свил гнёздышко для вас двоих",
      "lead": "StillYours — маленький дом для пары: один питомец, о котором вы заботитесь, одна комната и личный чат.",
      "open": "Открыть в StillYours",
      "or": "Ещё нет приложения? Его можно установить бесплатно.",
      "ios": "Загрузить в App Store",
      "android": "Загрузить из Google Play",
      "badTitle": "Ссылка неполная",
      "badLead": "Открой ссылку из чата целиком или попроси свою половинку прислать её ещё раз.",
      "afterAndroid": "После установки открой StillYours. Приглашение уже ждёт там.",
      "afterIos": "После установки снова открой ссылку из чата.",
      "phone": "Открой эту ссылку на телефоне."
    },
    "uk": {
      "title": "Запрошення в StillYours",
      "heading": "Хтось звив гніздечко для вас двох",
      "lead": "StillYours — маленький дім для пари: один улюбленець, про якого ви дбаєте, одна кімната й приватний чат.",
      "open": "Відкрити в StillYours",
      "or": "Ще немає застосунку? Його можна встановити безкоштовно.",
      "ios": "Завантажити в App Store",
      "android": "Завантажити з Google Play",
      "badTitle": "Посилання неповне",
      "badLead": "Відкрий посилання з чату повністю або попроси свою половинку надіслати його ще раз.",
      "afterAndroid": "Після встановлення відкрий StillYours. Запрошення вже чекає там.",
      "afterIos": "Після встановлення знову відкрий посилання з чату.",
      "phone": "Відкрий це посилання на телефоні."
    },
    "pl": {
      "title": "Zaproszenie do StillYours",
      "heading": "Ktoś uwił gniazdko dla was dwojga",
      "lead": "StillYours to mały dom dla pary: jeden pupil do opieki, jeden pokój i prywatny czat.",
      "open": "Otwórz w StillYours",
      "or": "Nie masz jeszcze aplikacji? Instalacja jest darmowa.",
      "ios": "Pobierz z App Store",
      "android": "Pobierz z Google Play",
      "badTitle": "Ten link jest niepełny",
      "badLead": "Otwórz cały link z czatu albo poproś drugą połówkę o ponowne wysłanie.",
      "afterAndroid": "Po instalacji otwórz StillYours. Zaproszenie już tam czeka.",
      "afterIos": "Po instalacji otwórz link z czatu jeszcze raz.",
      "phone": "Otwórz ten link na telefonie."
    },
    "de": {
      "title": "Deine Einladung zu StillYours",
      "heading": "Jemand hat ein Nest für euch zwei gebaut",
      "lead": "StillYours ist ein kleines Zuhause für Paare: ein Gefährte zum Umsorgen, ein Zimmer, ein privater Chat.",
      "open": "In StillYours öffnen",
      "or": "Noch keine App? Die Installation ist kostenlos.",
      "ios": "Im App Store laden",
      "android": "Bei Google Play laden",
      "badTitle": "Dieser Link ist unvollständig",
      "badLead": "Öffne den ganzen Link aus deinem Chat oder bitte deinen Schatz, ihn noch einmal zu schicken.",
      "afterAndroid": "Öffne nach der Installation StillYours. Deine Einladung ist schon da.",
      "afterIos": "Öffne nach der Installation den Link in deinem Chat noch einmal.",
      "phone": "Bitte öffne diesen Link auf deinem Handy."
    },
    "nl": {
      "title": "Je bent uitgenodigd voor StillYours",
      "heading": "Iemand heeft een nestje voor jullie twee gemaakt",
      "lead": "StillYours is een klein thuis voor een stel: één maatje om voor te zorgen, één kamer, één privéchat.",
      "open": "Openen in StillYours",
      "or": "Nog geen app? Installeren is gratis.",
      "ios": "Download in de App Store",
      "android": "Download via Google Play",
      "badTitle": "Deze link is niet compleet",
      "badLead": "Open de hele link uit je chat, of vraag je lief om hem opnieuw te sturen.",
      "afterAndroid": "Open StillYours na het installeren. Je uitnodiging staat al klaar.",
      "afterIos": "Open na het installeren de link in je chat opnieuw.",
      "phone": "Open deze link op je telefoon."
    },
    "fr": {
      "title": "Tu as une invitation StillYours",
      "heading": "Quelqu’un a fait un nid pour vous deux",
      "lead": "StillYours est un petit chez-vous pour un couple : un compagnon à chouchouter, une pièce, une discussion privée.",
      "open": "Ouvrir dans StillYours",
      "or": "Pas encore l’appli ? Elle s’installe gratuitement.",
      "ios": "Télécharger dans l’App Store",
      "android": "Disponible sur Google Play",
      "badTitle": "Ce lien est incomplet",
      "badLead": "Ouvre le lien entier depuis ta discussion, ou demande à ta moitié de le renvoyer.",
      "afterAndroid": "Après l’installation, ouvre StillYours. Ton invitation t’y attend.",
      "afterIos": "Après l’installation, rouvre le lien dans ta discussion.",
      "phone": "Ouvre ce lien sur ton téléphone."
    },
    "it": {
      "title": "Hai un invito a StillYours",
      "heading": "Qualcuno ha preparato un nido per voi due",
      "lead": "StillYours è una piccola casa per la coppia: un piccolo amico da accudire, una stanza, una chat privata.",
      "open": "Apri in StillYours",
      "or": "Non hai ancora l’app? Si installa gratis.",
      "ios": "Scarica su App Store",
      "android": "Disponibile su Google Play",
      "badTitle": "Questo link non è completo",
      "badLead": "Apri il link intero dalla chat, oppure chiedi alla tua metà di rimandarlo.",
      "afterAndroid": "Dopo l’installazione apri StillYours. Il tuo invito è già lì.",
      "afterIos": "Dopo l’installazione riapri il link dalla chat.",
      "phone": "Apri questo link sul telefono."
    },
    "es": {
      "title": "Tienes una invitación a StillYours",
      "heading": "Alguien ha hecho un nido para vosotros dos",
      "lead": "StillYours es un pequeño hogar para parejas: una mascota que cuidar, una habitación y un chat privado.",
      "open": "Abrir en StillYours",
      "or": "¿Aún no tienes la app? Se instala gratis.",
      "ios": "Descargar en el App Store",
      "android": "Disponible en Google Play",
      "badTitle": "Este enlace está incompleto",
      "badLead": "Abre el enlace entero desde tu chat o pide a tu pareja que lo envíe otra vez.",
      "afterAndroid": "Cuando la instales, abre StillYours. Tu invitación ya está ahí.",
      "afterIos": "Cuando la instales, vuelve a abrir el enlace desde tu chat.",
      "phone": "Abre este enlace en tu móvil."
    },
    "pt": {
      "title": "Você recebeu um convite do StillYours",
      "heading": "Alguém fez um ninho para vocês dois",
      "lead": "O StillYours é um cantinho para casais: um bichinho para cuidar, um quarto e um chat só de vocês.",
      "open": "Abrir no StillYours",
      "or": "Ainda não tem o app? É grátis para instalar.",
      "ios": "Baixar na App Store",
      "android": "Disponível no Google Play",
      "badTitle": "Este link está incompleto",
      "badLead": "Abra o link inteiro pela conversa ou peça ao seu amor para enviar de novo.",
      "afterAndroid": "Depois de instalar, abra o StillYours. Seu convite já está lá.",
      "afterIos": "Depois de instalar, abra o link da conversa de novo.",
      "phone": "Abra este link no celular."
    },
    "ja": {
      "title": "StillYoursへの招待",
      "heading": "ふたりのための巣が用意されています",
      "lead": "StillYoursはふたりの小さなおうち。一緒にお世話する相棒と、ひとつの部屋と、ふたりだけのチャット。",
      "open": "StillYoursで開く",
      "or": "アプリがまだですか？無料でインストールできます。",
      "ios": "App Storeで入手",
      "android": "Google Playで入手",
      "badTitle": "リンクが途中で切れています",
      "badLead": "チャットのリンク全体を開くか、パートナーにもう一度送ってもらってください。",
      "afterAndroid": "インストールしたらStillYoursを開いてください。招待が待っています。",
      "afterIos": "インストールしたら、チャットのリンクをもう一度開いてください。",
      "phone": "このリンクはスマートフォンで開いてください。"
    },
    "ko": {
      "title": "StillYours 초대장이 도착했어요",
      "heading": "두 사람을 위한 둥지가 준비됐어요",
      "lead": "StillYours는 커플을 위한 작은 집이에요. 함께 돌보는 친구, 방 하나, 둘만의 채팅.",
      "open": "StillYours에서 열기",
      "or": "아직 앱이 없나요? 무료로 설치할 수 있어요.",
      "ios": "App Store에서 받기",
      "android": "Google Play에서 받기",
      "badTitle": "링크가 완전하지 않아요",
      "badLead": "채팅의 링크 전체를 열거나 상대에게 다시 보내 달라고 하세요.",
      "afterAndroid": "설치한 뒤 StillYours를 열면 초대가 이미 와 있어요.",
      "afterIos": "설치한 뒤 채팅의 링크를 다시 열어 주세요.",
      "phone": "휴대폰에서 이 링크를 열어 주세요."
    },
    "zh-Hans": {
      "title": "邀请你加入 StillYours",
      "heading": "有人为你们俩筑了一个小窝",
      "lead": "StillYours 是情侣的小小的家：一个一起照顾的小伙伴、一个房间、一个私密聊天。",
      "open": "在 StillYours 中打开",
      "or": "还没有应用？可免费安装。",
      "ios": "在 App Store 下载",
      "android": "在 Google Play 下载",
      "badTitle": "链接不完整",
      "badLead": "请从聊天里打开完整链接，或让 TA 再发一次。",
      "afterAndroid": "安装后打开 StillYours，邀请已经在那里等你。",
      "afterIos": "安装后，请再次打开聊天里的链接。",
      "phone": "请在手机上打开此链接。"
    },
    "zh-Hant": {
      "title": "邀請你加入 StillYours",
      "heading": "有人為你們倆築了一個小窩",
      "lead": "StillYours 是情侶的小小的家：一個一起照顧的小夥伴、一個房間、一個私密聊天。",
      "open": "在 StillYours 中打開",
      "or": "還沒有應用程式？可免費安裝。",
      "ios": "在 App Store 下載",
      "android": "在 Google Play 下載",
      "badTitle": "連結不完整",
      "badLead": "請從聊天裡打開完整連結，或請 TA 再傳一次。",
      "afterAndroid": "安裝後打開 StillYours，邀請已經在那裡等你。",
      "afterIos": "安裝後，請再次打開聊天裡的連結。",
      "phone": "請在手機上打開此連結。"
    }
  };
  function language() {
    var list = navigator.languages || [navigator.language || 'en'];
    for (var i = 0; i < list.length; i++) {
      var tag = String(list[i]).toLowerCase();
      var base = tag.split('-')[0];
      if (base === 'zh') return /hant|tw|hk|mo/.test(tag) ? 'zh-Hant' : 'zh-Hans';
      if (TEXTS[base]) return base;
    }
    return 'en';
  }
  var lang = language();
  var t = TEXTS[lang];
  document.documentElement.lang = lang;
  document.title = t.title;
  $('title').textContent = t.heading;
  $('lead').textContent = t.lead;
  $('open').textContent = t.open;
  document.querySelector('.or').textContent = t.or;
  $('ios').textContent = t.ios;
  $('android').textContent = t.android;

  function show() {
    var token = location.hash.slice(1);
    var valid = /^[A-Za-z0-9_-]{32}$/.test(token);
    var play = 'https://play.google.com/store/apps/details?id=com.bekirsucikaran.our_child';

    $('invite').hidden = !valid || !(ios || android);
    $('ios').hidden = android;
    $('android').hidden = ios;
    $('ios').onclick = null;
    $('android').href = play;

    if (!valid) {
      $('title').textContent = t.badTitle;
      $('lead').textContent = t.badLead;
      $('after').textContent = '';
      return;
    }
    $('title').textContent = t.heading;
    $('lead').textContent = t.lead;
    $('open').href = 'ourchild://invite#' + token;
    if (android) {
      $('android').href = play + '&referrer=' + encodeURIComponent('invite=' + token);
      $('after').textContent = t.afterAndroid;
    } else if (ios) {
      $('after').textContent = t.afterIos;
    } else {
      $('after').textContent = t.phone;
    }
  }

  show();
  addEventListener('hashchange', show);
})();
