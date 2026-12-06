const CARD_VERSION = "1.1.1";

const TRANSLATIONS = {"af":{"title":"Taal","search_placeholder":"Soek {count} tale...","switch_tooltip":"Wissel Tuisassistent-taal","editor_title":"Titel","editor_quick":"Vinnige tale (kommageskeide kodes)","editor_show_search":"Wys soek- en alle tale-aftreklys","editor_compact":"Kompakte uitleg"},"ar":{"title":"اللغة","search_placeholder":"بحث في {count} لغة...","switch_tooltip":"تبديل لغة المساعد المنزلي","editor_title":"العنوان","editor_quick":"اللغات السريعة (رموز مفصولة بفواصل)","editor_show_search":"إظهار القائمة المنسدلة للبحث وجميع اللغات","editor_compact":"تصميم مدمج"},"bg":{"title":"език","search_placeholder":"Търсене на {count} езика...","switch_tooltip":"Превключете езика на Home Assistant","editor_title":"Заглавие","editor_quick":"Бързи езици (кодове, разделени със запетая)","editor_show_search":"Показване на падащото меню за търсене и всички езици","editor_compact":"Компактно оформление"},"bn":{"title":"ভাষা","search_placeholder":"17টি ভাষায় অনুসন্ধান করুন... {count}","switch_tooltip":"হোম সহকারী ভাষা পরিবর্তন করুন","editor_title":"শিরোনাম","editor_quick":"দ্রুত ভাষা (কমা দ্বারা পৃথক করা কোড)","editor_show_search":"সার্চ এবং সব-ভাষা ড্রপডাউন দেখান","editor_compact":"কমপ্যাক্ট লেআউট"},"ca":{"title":"Llengua","search_placeholder":"Cerca en {count} idiomes...","switch_tooltip":"Canvia l'idioma de Home Assistant","editor_title":"Títol","editor_quick":"Idiomes ràpids (codis separats per comes)","editor_show_search":"Mostra la cerca i el desplegable en tots els idiomes","editor_compact":"Disseny compacte"},"cs":{"title":"Jazyk","search_placeholder":"Hledat v {count} jazycích...","switch_tooltip":"Přepnout jazyk Home Assistant","editor_title":"Název","editor_quick":"Rychlé jazyky (kódy oddělené čárkami)","editor_show_search":"Zobrazit rozbalovací nabídku vyhledávání a všechny jazyky","editor_compact":"Kompaktní uspořádání"},"cy":{"title":"Iaith","search_placeholder":"Chwilio {count} iaith...","switch_tooltip":"Newid iaith Cynorthwyydd Cartref","editor_title":"Teitl","editor_quick":"Ieithoedd Cyflym (codau wedi'u gwahanu gan goma)","editor_show_search":"Dangos y gwymplen chwilio a phob iaith","editor_compact":"Cynllun compact"},"da":{"title":"Sprog","search_placeholder":"Søg på {count} sprog...","switch_tooltip":"Skift Home Assistant-sprog","editor_title":"Titel","editor_quick":"Hurtige sprog (kommaseparerede koder)","editor_show_search":"Vis rullemenuen Søg og alle sprog","editor_compact":"Kompakt layout"},"de":{"title":"Sprache","search_placeholder":"Suche {count} Sprachen...","switch_tooltip":"Sprache des Home Assistant wechseln","editor_title":"Titel","editor_quick":"Quick Languages (durch Kommas getrennte Codes)","editor_show_search":"Suche und Dropdown-Liste für alle Sprachen anzeigen","editor_compact":"Kompaktes Layout"},"el":{"title":"Γλώσσα","search_placeholder":"Αναζήτηση {count} γλωσσών...","switch_tooltip":"Εναλλαγή γλώσσας Βοηθού Οικίας","editor_title":"Τίτλος","editor_quick":"Γρήγορες γλώσσες (κωδικοί διαχωρισμένοι με κόμματα)","editor_show_search":"Εμφάνιση αναπτυσσόμενου μενού αναζήτησης και όλων των γλωσσών","editor_compact":"Συμπαγής διάταξη"},"en-GB":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"en":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"eo":{"title":"Lingvo","search_placeholder":"Serĉu {count} lingvojn...","switch_tooltip":"Ŝaltu la lingvon de la Hejma Asistanto","editor_title":"Titolo","editor_quick":"Rapidaj Lingvoj (kodoj disigitaj per komoj)","editor_show_search":"Montru serĉon kaj tutlingvajn menurubandojn","editor_compact":"Kompakta aranĝo"},"es-419":{"title":"Idioma","search_placeholder":"Buscar en {count} idiomas...","switch_tooltip":"Cambiar el idioma del asistente de inicio","editor_title":"Título","editor_quick":"Idiomas rápidos (códigos separados por comas)","editor_show_search":"Mostrar menú desplegable de búsqueda y de todos los idiomas","editor_compact":"Diseño compacto"},"es":{"title":"Idioma","search_placeholder":"Buscar en {count} idiomas...","switch_tooltip":"Cambiar el idioma del asistente de inicio","editor_title":"Título","editor_quick":"Idiomas rápidos (códigos separados por comas)","editor_show_search":"Mostrar menú desplegable de búsqueda y de todos los idiomas","editor_compact":"Diseño compacto"},"et":{"title":"Keel","search_placeholder":"Otsi {count} keelest...","switch_tooltip":"Vahetage koduabilise keelt","editor_title":"Pealkiri","editor_quick":"Kiired keeled (komadega eraldatud koodid)","editor_show_search":"Kuva otsingu ja kõigi keelte rippmenüü","editor_compact":"Kompaktne paigutus"},"eu":{"title":"Hizkuntza","search_placeholder":"Bilatu {count} hizkuntzan...","switch_tooltip":"Aldatu Home Assistant-en hizkuntza","editor_title":"Izenburua","editor_quick":"Hizkuntza azkarrak (komaz bereizitako kodeak)","editor_show_search":"Erakutsi bilaketak eta hizkuntza guztietan goitibeherako goitibehitza","editor_compact":"Diseinu trinkoa"},"fa":{"title":"زبان","search_placeholder":"جستجوی {count} زبان...","switch_tooltip":"زبان «دستیار خانه» را تغییر دهید","editor_title":"عنوان","editor_quick":"زبان های سریع (کدهای جدا شده با کاما)","editor_show_search":"نمایش کشویی جستجو و همه زبان‌ها","editor_compact":"چیدمان فشرده"},"fi":{"title":"Kieli","search_placeholder":"Hae {count} kielellä...","switch_tooltip":"Vaihda Home Assistantin kieltä","editor_title":"Otsikko","editor_quick":"Pikakielet (pilkuilla erotetut koodit)","editor_show_search":"Näytä avattava haku ja kaikki kielet","editor_compact":"Kompakti asettelu"},"fr":{"title":"Langue","search_placeholder":"Rechercher {count} langues...","switch_tooltip":"Changer la langue de Home Assistant","editor_title":"Titre","editor_quick":"Langues rapides (codes séparés par des virgules)","editor_show_search":"Afficher la liste déroulante de recherche et de toutes les langues","editor_compact":"Disposition compacte"},"fy":{"title":"Taal","search_placeholder":"Sykje {count} talen...","switch_tooltip":"Switch Home Assistant-taal","editor_title":"Titel","editor_quick":"Snelle talen (komma-skieden koades)","editor_show_search":"Lit sykjen en alle talen dropdown sjen","editor_compact":"Kompakte yndieling"},"ga":{"title":"Teanga","search_placeholder":"Cuardaigh {count} dteanga...","switch_tooltip":"Athraigh teanga Home Assistant","editor_title":"Teideal","editor_quick":"Teangacha Tapa (cóid scartha le camóg)","editor_show_search":"Taispeáin cuardaigh & gach teanga anuas","editor_compact":"Leagan amach dlúth"},"gl":{"title":"Linguaxe","search_placeholder":"Busca en {count} idiomas...","switch_tooltip":"Cambia o idioma do Home Assistant","editor_title":"Título","editor_quick":"Idiomas rápidos (códigos separados por comas)","editor_show_search":"Mostra o menú despregable de busca e todos os idiomas","editor_compact":"Disposición compacta"},"gsw":{"title":"Sprache","search_placeholder":"Suche {count} Sprachen...","switch_tooltip":"Sprache des Home Assistant wechseln","editor_title":"Titel","editor_quick":"Quick Languages (durch Kommas getrennte Codes)","editor_show_search":"Suche und Dropdown-Liste für alle Sprachen anzeigen","editor_compact":"Kompaktes Layout"},"he":{"title":"שפה","search_placeholder":"חפש ב-{count} שפות...","switch_tooltip":"החלף שפת Home Assistant","editor_title":"כותרת","editor_quick":"שפות מהירות (קודים מופרדים בפסיק)","editor_show_search":"הצג את התפריט הנפתח של חיפוש וכל השפות","editor_compact":"פריסה קומפקטית"},"hi":{"title":"भाषा","search_placeholder":"{count} भाषाएँ खोजें...","switch_tooltip":"गृह सहायक भाषा बदलें","editor_title":"शीर्षक","editor_quick":"त्वरित भाषाएँ (अल्पविराम से अलग किए गए कोड)","editor_show_search":"खोज और सभी भाषाएँ ड्रॉपडाउन दिखाएँ","editor_compact":"कॉम्पैक्ट लेआउट"},"hr":{"title":"Jezik","search_placeholder":"Pretraži {count} jezika...","switch_tooltip":"Promjena jezika kućnog pomoćnika","editor_title":"Naslov","editor_quick":"Brzi jezici (kodovi odvojeni zarezima)","editor_show_search":"Prikaži padajući izbornik za pretraživanje i sve jezike","editor_compact":"Kompaktan raspored"},"hu":{"title":"Nyelv","search_placeholder":"Keresés {count} nyelven...","switch_tooltip":"Váltsa át az Otthoni asszisztens nyelvét","editor_title":"Cím","editor_quick":"Gyors nyelvek (vesszővel elválasztott kódok)","editor_show_search":"Keresés és minden nyelv legördülő menü megjelenítése","editor_compact":"Kompakt elrendezés"},"hy":{"title":"Լեզու","search_placeholder":"Որոնել {count} լեզու...","switch_tooltip":"Փոխել Home Assistant լեզուն","editor_title":"Վերնագիր","editor_quick":"Արագ լեզուներ (ստորակետերով բաժանված կոդեր)","editor_show_search":"Ցույց տալ որոնման և բոլոր լեզուների բացվող ցանկը","editor_compact":"Կոմպակտ դասավորություն"},"id":{"title":"Bahasa","search_placeholder":"Cari {count} bahasa...","switch_tooltip":"Ganti bahasa Asisten Rumah","editor_title":"Judul","editor_quick":"Bahasa Cepat (kode yang dipisahkan koma)","editor_show_search":"Tampilkan tarik-turun penelusuran & semua bahasa","editor_compact":"Tata letak yang ringkas"},"is":{"title":"Tungumál","search_placeholder":"Leita í {count} tungumálum...","switch_tooltip":"Skiptu um tungumál heimaaðstoðar","editor_title":"Titill","editor_quick":"Quick Languages (kóðar aðskildir með kommum)","editor_show_search":"Sýna fellilistann fyrir leit og öll tungumál","editor_compact":"Fyrirferðarlítið skipulag"},"it":{"title":"Lingua","search_placeholder":"Cerca in {count} lingue...","switch_tooltip":"Cambia la lingua dell'Assistente Domestico","editor_title":"Titolo","editor_quick":"Lingue veloci (codici separati da virgole)","editor_show_search":"Mostra il menu a discesa di ricerca e di tutte le lingue","editor_compact":"Disposizione compatta"},"ja":{"title":"言語","search_placeholder":"{count} 言語を検索...","switch_tooltip":"ホームアシスタントの言語を切り替える","editor_title":"タイトル","editor_quick":"クイック言語 (カンマ区切りコード)","editor_show_search":"検索とすべての言語のドロップダウンを表示","editor_compact":"コンパクトなレイアウト"},"ka":{"title":"ენა","search_placeholder":"მოძებნეთ {count} ენაზე...","switch_tooltip":"სახლის ასისტენტის ენის შეცვლა","editor_title":"სათაური","editor_quick":"სწრაფი ენები (მძიმით გამოყოფილი კოდები)","editor_show_search":"ძებნის და ყველა ენის ჩამოსაშლელი მენიუს ჩვენება","editor_compact":"კომპაქტური განლაგება"},"ko":{"title":"언어","search_placeholder":"17개 언어 검색... {count}","switch_tooltip":"홈어시스턴트 언어 전환","editor_title":"제목","editor_quick":"빠른 언어(쉼표로 구분된 코드)","editor_show_search":"검색 및 모든 언어 드롭다운 표시","editor_compact":"컴팩트한 레이아웃"},"lb":{"title":"Sprooch","search_placeholder":"Sich {count} Sproochen ...","switch_tooltip":"Wiesselt Home Assistant Sprooch","editor_title":"Titel","editor_quick":"Quick Sproochen (komma-getrennt Coden)","editor_show_search":"Show Sich & All-Sprooch Dropdown","editor_compact":"Kompakt Layout"},"lt":{"title":"Kalba","search_placeholder":"Ieškoti {count} kalbų...","switch_tooltip":"Perjunkite namų asistento kalbą","editor_title":"Pavadinimas","editor_quick":"Greitos kalbos (kableliais atskirti kodai)","editor_show_search":"Rodyti paieškos ir visų kalbų išskleidžiamąjį meniu","editor_compact":"Kompaktiškas išdėstymas"},"lv":{"title":"Valoda","search_placeholder":"Meklēt {count} valodās...","switch_tooltip":"Pārslēdziet mājas palīga valodu","editor_title":"Nosaukums","editor_quick":"Ātrās valodas (komatatdalīti kodi)","editor_show_search":"Rādīt meklēšanas un visu valodu nolaižamo izvēlni","editor_compact":"Kompakts izkārtojums"},"mk":{"title":"Јазик","search_placeholder":"Пребарајте {count} јазици...","switch_tooltip":"Променете го јазикот на „Помошникот во домот“.","editor_title":"Наслов","editor_quick":"Брзи јазици (шифри разделени со запирки)","editor_show_search":"Прикажи го паѓачкото мени за пребарување и сите јазици","editor_compact":"Компактен распоред"},"ml":{"title":"ഭാഷ","search_placeholder":"{count} ഭാഷകൾ തിരയുക...","switch_tooltip":"ഹോം അസിസ്റ്റൻ്റ് ഭാഷ മാറുക","editor_title":"തലക്കെട്ട്","editor_quick":"ദ്രുത ഭാഷകൾ (കോമയാൽ വേർതിരിച്ച കോഡുകൾ)","editor_show_search":"തിരയലും എല്ലാ ഭാഷകളും ഡ്രോപ്പ്ഡൗൺ കാണിക്കുക","editor_compact":"കോംപാക്റ്റ് ലേഔട്ട്"},"nb":{"title":"Språk","search_placeholder":"Søk på {count} språk...","switch_tooltip":"Bytt språk for Home Assistant","editor_title":"Tittel","editor_quick":"Quick Languages (kommaseparerte koder)","editor_show_search":"Vis rullegardinmenyen for søk og alle språk","editor_compact":"Kompakt layout"},"nl":{"title":"Taal","search_placeholder":"Zoek in {count} talen...","switch_tooltip":"Wijzig de taal van de Home Assistant","editor_title":"Titel","editor_quick":"Snelle talen (door komma's gescheiden codes)","editor_show_search":"Vervolgkeuzelijst Zoeken en alle talen tonen","editor_compact":"Compacte indeling"},"nn":{"title":"Language","search_placeholder":"Search {count} languages...","switch_tooltip":"Switch Home Assistant language","editor_title":"Title","editor_quick":"Quick Languages (comma-separated codes)","editor_show_search":"Show search & all-languages dropdown","editor_compact":"Compact layout"},"pl":{"title":"Język","search_placeholder":"Wyszukaj w {count} językach...","switch_tooltip":"Zmień język Asystenta Home","editor_title":"Tytuł","editor_quick":"Szybkie języki (kody oddzielone przecinkami)","editor_show_search":"Pokaż menu wyszukiwania i wszystkich języków","editor_compact":"Kompaktowy układ"},"pt-BR":{"title":"Idioma","search_placeholder":"Pesquise {count} idiomas...","switch_tooltip":"Mudar o idioma do Home Assistant","editor_title":"Título","editor_quick":"Idiomas rápidos (códigos separados por vírgula)","editor_show_search":"Mostrar menu suspenso de pesquisa e todos os idiomas","editor_compact":"Layout compacto"},"pt":{"title":"Idioma","search_placeholder":"Pesquise {count} idiomas...","switch_tooltip":"Mudar o idioma do Home Assistant","editor_title":"Título","editor_quick":"Idiomas rápidos (códigos separados por vírgula)","editor_show_search":"Mostrar menu suspenso de pesquisa e todos os idiomas","editor_compact":"Layout compacto"},"ro":{"title":"Limba","search_placeholder":"Căutați în {count} limbi...","switch_tooltip":"Schimbați limba Asistentului de acasă","editor_title":"Titlu","editor_quick":"Limbi rapide (coduri separate prin virgulă)","editor_show_search":"Afișați meniul drop-down de căutare și în toate limbile","editor_compact":"Aspect compact"},"ru":{"title":"Язык","search_placeholder":"Поиск на {count} языках...","switch_tooltip":"Переключить язык Home Assistant","editor_title":"Название","editor_quick":"Быстрые языки (коды, разделенные запятыми)","editor_show_search":"Показать поиск и раскрывающийся список всех языков","editor_compact":"Компактная планировка"},"sk":{"title":"Jazyk","search_placeholder":"Hľadaj v {count} jazykoch...","switch_tooltip":"Prepnúť jazyk domáceho asistenta","editor_title":"Názov","editor_quick":"Rýchle jazyky (kódy oddelené čiarkami)","editor_show_search":"Zobraziť rozbaľovaciu ponuku vyhľadávania a všetkých jazykov","editor_compact":"Kompaktné rozloženie"},"sl":{"title":"Jezik","search_placeholder":"Išči v {count} jezikih ...","switch_tooltip":"Preklop jezika domačega pomočnika","editor_title":"Naslov","editor_quick":"Hitri jeziki (kode, ločene z vejicami)","editor_show_search":"Prikaži spustni meni za iskanje in vse jezike","editor_compact":"Kompaktna postavitev"},"sr-Latn":{"title":"Језик","search_placeholder":"Претражи {count} језика...","switch_tooltip":"Промените језик Хоме Ассистант-а","editor_title":"Наслов","editor_quick":"Брзи језици (кодови раздвојени зарезима)","editor_show_search":"Прикажи падајући мени за претрагу и све језике","editor_compact":"Компактан распоред"},"sr":{"title":"Језик","search_placeholder":"Претражи {count} језика...","switch_tooltip":"Промените језик Хоме Ассистант-а","editor_title":"Наслов","editor_quick":"Брзи језици (кодови раздвојени зарезима)","editor_show_search":"Прикажи падајући мени за претрагу и све језике","editor_compact":"Компактан распоред"},"sv":{"title":"Språk","search_placeholder":"Sök på {count} språk...","switch_tooltip":"Byt språk för Home Assistant","editor_title":"Titel","editor_quick":"Snabbspråk (kommaseparerade koder)","editor_show_search":"Visa rullgardinsmenyn för sök och alla språk","editor_compact":"Kompakt layout"},"ta":{"title":"மொழி","search_placeholder":"{count} மொழிகளில் தேடு...","switch_tooltip":"வீட்டு உதவியாளர் மொழியை மாற்றவும்","editor_title":"தலைப்பு","editor_quick":"விரைவு மொழிகள் (கமாவால் பிரிக்கப்பட்ட குறியீடுகள்)","editor_show_search":"தேடல் & அனைத்து மொழிகளின் கீழ்தோன்றும் காட்டு","editor_compact":"சிறிய தளவமைப்பு"},"te":{"title":"భాష","search_placeholder":"{count} భాషలను శోధించండి...","switch_tooltip":"హోమ్ అసిస్టెంట్ భాషను మార్చండి","editor_title":"శీర్షిక","editor_quick":"త్వరిత భాషలు (కామాతో వేరు చేయబడిన కోడ్‌లు)","editor_show_search":"శోధన & అన్ని భాషల డ్రాప్‌డౌన్‌ను చూపు","editor_compact":"కాంపాక్ట్ లేఅవుట్"},"th":{"title":"ภาษา","search_placeholder":"ค้นหา {count} ภาษา...","switch_tooltip":"สลับภาษาของผู้ช่วยในบ้าน","editor_title":"ชื่อเรื่อง","editor_quick":"ภาษาด่วน (รหัสคั่นด้วยเครื่องหมายจุลภาค)","editor_show_search":"แสดงเมนูแบบเลื่อนลงการค้นหาและทุกภาษา","editor_compact":"รูปแบบกะทัดรัด"},"tr":{"title":"Dil","search_placeholder":"{count} dilde arama yapın...","switch_tooltip":"Ev Asistanı dilini değiştir","editor_title":"Başlık","editor_quick":"Hızlı Diller (virgülle ayrılmış kodlar)","editor_show_search":"Arama ve tüm diller açılır menüsünü göster","editor_compact":"Kompakt düzen"},"uk":{"title":"Мова","search_placeholder":"Пошук {count} мовами...","switch_tooltip":"Змінити мову домашнього помічника","editor_title":"Назва","editor_quick":"Швидкі мови (коди, розділені комами)","editor_show_search":"Показати спадне меню пошуку та всіх мов","editor_compact":"Компактне планування"},"ur":{"title":"زبان","search_placeholder":"{count} زبانیں تلاش کریں...","switch_tooltip":"ہوم اسسٹنٹ کی زبان سوئچ کریں۔","editor_title":"عنوان","editor_quick":"فوری زبانیں (کوما سے الگ کردہ کوڈز)","editor_show_search":"تلاش اور تمام زبانوں کا ڈراپ ڈاؤن دکھائیں۔","editor_compact":"کومپیکٹ لے آؤٹ"},"vi":{"title":"Ngôn ngữ","search_placeholder":"Tìm kiếm {count} ngôn ngữ...","switch_tooltip":"Chuyển đổi ngôn ngữ Trợ lý gia đình","editor_title":"Tiêu đề","editor_quick":"Ngôn ngữ nhanh (mã được phân tách bằng dấu phẩy)","editor_show_search":"Hiển thị menu thả xuống tìm kiếm và tất cả ngôn ngữ","editor_compact":"Bố cục nhỏ gọn"},"zh-Hans":{"title":"语言","search_placeholder":"搜索 {count} 种语言...","switch_tooltip":"切换家庭助理语言","editor_title":"标题","editor_quick":"快速语言（逗号分隔代码）","editor_show_search":"显示搜索和所有语言下拉列表","editor_compact":"布局紧凑"},"zh-Hant":{"title":"語言","search_placeholder":"搜尋 {count} 種語言...","switch_tooltip":"切換家庭助理語言","editor_title":"標題","editor_quick":"快速語言（逗號分隔代碼）","editor_show_search":"顯示搜尋和所有語言下拉列表","editor_compact":"佈局緊湊"}};
export function localize(key, lang = "en", params = {}) {
  const raw = String(lang || "en");
  const base = raw.split("-")[0];
  const dict = TRANSLATIONS[raw] || TRANSLATIONS[base] || TRANSLATIONS.en;
  let text = dict?.[key] ?? TRANSLATIONS.en[key] ?? key;
  for (const [k, v] of Object.entries(params || {})) {
    text = text.replaceAll(`{${k}}`, String(v));
  }
  return text;
}


const FALLBACK_LANGUAGES = [
  { code: "de", nativeName: "Deutsch" },
  { code: "en", nativeName: "English" },
  { code: "id", nativeName: "Bahasa Indonesia" },
  { code: "fr", nativeName: "Français" },
  { code: "es", nativeName: "Español" },
  { code: "it", nativeName: "Italiano" },
  { code: "nl", nativeName: "Nederlands" },
];

export function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/**
 * Extract sorted language list from hass.translationMetadata.translations.
 * Falls back to a compact built-in list when metadata is unavailable.
 */
export function extractLanguages(hass) {
  const meta = hass?.translationMetadata?.translations;
  if (!meta || typeof meta !== "object") {
    return FALLBACK_LANGUAGES;
  }
  const list = Object.entries(meta)
    .map(([code, info]) => ({
      code,
      nativeName: info?.nativeName || code,
    }))
    .sort((a, b) => a.nativeName.localeCompare(b.nativeName));
  return list.length > 0 ? list : FALLBACK_LANGUAGES;
}

export function filterLanguages(languages, query) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) return languages;
  return languages.filter(
    (lang) =>
      lang.code.toLowerCase().includes(q) ||
      lang.nativeName.toLowerCase().includes(q)
  );
}

/**
 * Merge the new language code into existing frontend user language settings.
 */
export function buildLanguagePayload(existingValue, newLanguage) {
  const base = existingValue && typeof existingValue === "object" ? { ...existingValue } : {};
  return {
    ...base,
    language: newLanguage,
  };
}

export async function switchHomeAssistantLanguage(hass, language, eventTarget = null) {
  if (!hass?.callWS) {
    throw new Error("Home Assistant WebSocket API is unavailable");
  }
  let current = {};
  try {
    const res = await hass.callWS({ type: "frontend/get_user_data", key: "language" });
    current = res?.value || {};
  } catch {
    current = {};
  }
  const value = buildLanguagePayload(current, language);
  await hass.callWS({
    type: "frontend/set_user_data",
    key: "language",
    value,
  });
  if (eventTarget && typeof CustomEvent !== "undefined") {
    eventTarget.dispatchEvent(
      new CustomEvent("hass-language-selected", {
        bubbles: true,
        composed: true,
        detail: { language },
      })
    );
  }
  return value;
}

if (typeof window !== "undefined" && typeof HTMLElement !== "undefined") {
  class QuickLanguageSwitcherCard extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this._config = {
        title: "Language",
        quick_languages: ["de", "en", "id"],
        show_search: true,
        compact: false,
      };
      this._hass = null;
      this._search = "";
      this._busy = false;
    }

    static getConfigElement() {
      return document.createElement("quick-language-switcher-card-editor");
    }

    static getStubConfig() {
      return {
        title: "Language",
        quick_languages: ["de", "en", "id"],
        show_search: true,
        compact: false,
      };
    }

    set hass(hass) { this._hass = hass; }

    setConfig(config) {
      this._config = {
        title: config?.title ?? "",
        quick_languages: Array.isArray(config?.quick_languages)
          ? config.quick_languages.map((c) => String(c).trim()).filter(Boolean)
          : ["de", "en", "id"],
        show_search: config?.show_search !== false,
        compact: Boolean(config?.compact),
      };
      this._render();
    }

    set hass(hass) {
      const prevLang = this._hass?.language;
      this._hass = hass;
      if (!this.shadowRoot.innerHTML || prevLang !== hass?.language) {
        this._render();
      }
    }

    getCardSize() {
      return this._config.compact ? 1 : 2;
    }

    async _selectLanguage(code) {
      if (!this._hass || this._busy || !code) return;
      this._busy = true;
      this._render();
      try {
        await switchHomeAssistantLanguage(this._hass, code, this);
      } finally {
        this._busy = false;
        this._render();
      }
    }

    _render() {
      const currentLang = this._hass?.locale?.language || this._hass?.language || "en";
      const allLanguages = extractLanguages(this._hass);
      const filtered = filterLanguages(allLanguages, this._search);
      const quickCodes = this._config.quick_languages;

      this.shadowRoot.innerHTML = `
        <style>
          :host { display: block; }
          ha-card {
            padding: ${this._config.compact ? "10px 12px" : "14px 16px"};
          }
          .header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 10px;
            font-weight: 600;
            font-size: 1rem;
          }
          .current-badge {
            font-size: 0.75rem;
            padding: 2px 8px;
            border-radius: 999px;
            background: var(--secondary-background-color, rgba(127,127,127,0.16));
            color: var(--primary-text-color);
            text-transform: uppercase;
          }
          .quick-row {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin-bottom: ${this._config.show_search ? "10px" : "0"};
          }
          button.lang-btn {
            border: 1px solid var(--divider-color, rgba(127,127,127,0.3));
            background: var(--card-background-color, transparent);
            color: var(--primary-text-color);
            border-radius: 8px;
            padding: 6px 12px;
            font-weight: 600;
            font-size: 0.85rem;
            cursor: pointer;
            text-transform: uppercase;
          }
          button.lang-btn.active {
            background: var(--primary-color, #03a9f4);
            color: var(--text-primary-color, #fff);
            border-color: var(--primary-color, #03a9f4);
          }
          button.lang-btn:disabled { opacity: 0.6; cursor: wait; }
          .search-row {
            display: flex;
            gap: 8px;
            flex-wrap: wrap;
          }
          input, select {
            flex: 1;
            min-width: 130px;
            padding: 7px 10px;
            border-radius: 8px;
            border: 1px solid var(--divider-color, rgba(127,127,127,0.3));
            background: var(--secondary-background-color, rgba(127,127,127,0.08));
            color: var(--primary-text-color);
            font-size: 0.88rem;
          }
        </style>
        <ha-card>
          ${this._config.compact && !this._config.title ? "" : `
            <div class="header">
              <span>${escapeHtml(this._config.title || localize("title", currentLang))}</span>
              <span class="current-badge">${escapeHtml(currentLang)}</span>
            </div>
          `}
          <div class="quick-row">
            ${quickCodes.map((code) => `
              <button
                class="lang-btn ${code === currentLang ? "active" : ""}"
                data-lang="${escapeHtml(code)}"
                ${this._busy ? "disabled" : ""}
              >${escapeHtml(code)}</button>
            `).join("")}
          </div>
          ${this._config.show_search ? `
            <div class="search-row">
              <input
                id="langSearch"
                type="search"
                placeholder="${escapeHtml(localize("search_placeholder", currentLang, { count: allLanguages.length }))}"
                value="${escapeHtml(this._search)}"
              />
              <select id="langSelect" ${this._busy ? "disabled" : ""}>
                ${filtered.map((lang) => `
                  <option value="${escapeHtml(lang.code)}" ${lang.code === currentLang ? "selected" : ""}>
                    ${escapeHtml(lang.nativeName)} (${escapeHtml(lang.code)})
                  </option>
                `).join("")}
              </select>
            </div>
          ` : ""}
        </ha-card>
      `;

      this.shadowRoot.querySelectorAll("button.lang-btn").forEach((btn) => {
        btn.addEventListener("click", () => this._selectLanguage(btn.dataset.lang));
      });

      const searchEl = this.shadowRoot.getElementById("langSearch");
      if (searchEl) {
        searchEl.addEventListener("input", (e) => {
          this._search = e.target.value;
          const pos = e.target.selectionStart;
          this._render();
          const refreshed = this.shadowRoot.getElementById("langSearch");
          if (refreshed) {
            refreshed.focus();
            if (typeof pos === "number") refreshed.setSelectionRange(pos, pos);
          }
        });
      }

      const selectEl = this.shadowRoot.getElementById("langSelect");
      if (selectEl) {
        selectEl.addEventListener("change", (e) => this._selectLanguage(e.target.value));
      }
    }
  }

  class QuickLanguageSwitcherCardEditor extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this._config = {};
      this._hass = null;
    }

    setConfig(config) {
      this._config = { ...config };
      this._render();
    }

    _emit(updated) {
      this._config = updated;
      this.dispatchEvent(
        new CustomEvent("config-changed", {
          bubbles: true,
          composed: true,
          detail: { config: this._config },
        })
      );
    }

    _render() {
      const lang = this._hass?.locale?.language || this._hass?.language || "en";
      const quickStr = (this._config.quick_languages || ["de", "en", "id"]).join(", ");
      this.shadowRoot.innerHTML = `
        <style>
          .form { display: flex; flex-direction: column; gap: 12px; padding: 8px 0; }
          label { display: flex; flex-direction: column; gap: 4px; font-size: 0.9rem; font-weight: 500; }
          label.inline { flex-direction: row; align-items: center; gap: 8px; }
          input[type="text"] {
            padding: 8px;
            border-radius: 6px;
            border: 1px solid var(--divider-color, #ccc);
            background: var(--card-background-color, transparent);
            color: var(--primary-text-color);
          }
        </style>
        <div class="form">
          <label>
            ${escapeHtml(localize("editor_title", lang))}
            <input id="title" type="text" value="${escapeHtml(this._config.title ?? "Language")}" />
          </label>
          <label>
            ${escapeHtml(localize("editor_quick", lang))}
            <input id="quick" type="text" value="${escapeHtml(quickStr)}" />
          </label>
          <label class="inline">
            <input id="showSearch" type="checkbox" ${this._config.show_search !== false ? "checked" : ""} />
            ${escapeHtml(localize("editor_show_search", lang))}
          </label>
          <label class="inline">
            <input id="compact" type="checkbox" ${this._config.compact ? "checked" : ""} />
            ${escapeHtml(localize("editor_compact", lang))}
          </label>
        </div>
      `;

      this.shadowRoot.getElementById("title").addEventListener("input", (e) => {
        this._emit({ ...this._config, title: e.target.value });
      });
      this.shadowRoot.getElementById("quick").addEventListener("change", (e) => {
        const list = e.target.value.split(",").map((s) => s.trim()).filter(Boolean);
        this._emit({ ...this._config, quick_languages: list });
      });
      this.shadowRoot.getElementById("showSearch").addEventListener("change", (e) => {
        this._emit({ ...this._config, show_search: e.target.checked });
      });
      this.shadowRoot.getElementById("compact").addEventListener("change", (e) => {
        this._emit({ ...this._config, compact: e.target.checked });
      });
    }
  }

  class QuickLanguageFloatingToggle extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this._open = false;
      this._search = "";
      this._busy = false;
      this._quick = ["de", "en", "id"];
      this._onDocClick = (e) => {
        if (this._open && !e.composedPath().includes(this)) {
          this._open = false;
          this._render();
        }
      };
      this._onLangChanged = () => this._render();
    }

    connectedCallback() {
      document.addEventListener("click", this._onDocClick);
      window.addEventListener("hass-language-selected", this._onLangChanged);
      this._render();
    }

    disconnectedCallback() {
      document.removeEventListener("click", this._onDocClick);
      window.removeEventListener("hass-language-selected", this._onLangChanged);
    }

    _getHassRoot() {
      return document.querySelector("home-assistant");
    }

    async _select(code) {
      const haEl = this._getHassRoot();
      const hass = haEl?.hass;
      if (!hass || this._busy || !code) return;
      this._busy = true;
      this._render();
      try {
        await switchHomeAssistantLanguage(hass, code, haEl);
        this._open = false;
      } finally {
        this._busy = false;
        this._render();
      }
    }

    _render() {
      const haEl = this._getHassRoot();
      const hass = haEl?.hass;
      const currentLang = hass?.locale?.language || hass?.language || "de";
      const allLanguages = extractLanguages(hass);
      const filtered = filterLanguages(allLanguages, this._search);

      this.shadowRoot.innerHTML = `
        <style>
          :host {
            position: fixed;
            right: 18px;
            bottom: 18px;
            z-index: 999;
            font-family: var(--paper-font-body1_-_font-family, Roboto, sans-serif);
          }
          .pill {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 8px 12px;
            border-radius: 999px;
            border: 1px solid var(--divider-color, rgba(127,127,127,0.35));
            background: var(--ha-card-background, var(--card-background-color, rgba(28,36,48,0.88)));
            color: var(--primary-text-color, #e6edf3);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            box-shadow: 0 4px 16px rgba(0,0,0,0.22);
            cursor: pointer;
            font-size: 0.84rem;
            font-weight: 700;
            text-transform: uppercase;
          }
          .pill:hover {
            border-color: var(--primary-color, #03a9f4);
          }
          .popover {
            position: absolute;
            right: 0;
            bottom: 48px;
            width: 260px;
            background: var(--ha-card-background, var(--card-background-color, #1c2430));
            color: var(--primary-text-color, #e6edf3);
            border: 1px solid var(--divider-color, rgba(127,127,127,0.35));
            border-radius: 14px;
            padding: 12px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.35);
            display: ${this._open ? "flex" : "none"};
            flex-direction: column;
            gap: 10px;
          }
          .quick {
            display: flex;
            gap: 6px;
          }
          .quick button {
            flex: 1;
            padding: 6px 8px;
            border-radius: 8px;
            border: 1px solid var(--divider-color, rgba(127,127,127,0.3));
            background: transparent;
            color: inherit;
            font-weight: 700;
            font-size: 0.8rem;
            text-transform: uppercase;
            cursor: pointer;
          }
          .quick button.active {
            background: var(--primary-color, #03a9f4);
            border-color: var(--primary-color, #03a9f4);
            color: var(--text-primary-color, #fff);
          }
          input[type="search"] {
            width: 100%;
            box-sizing: border-box;
            padding: 7px 10px;
            border-radius: 8px;
            border: 1px solid var(--divider-color, rgba(127,127,127,0.3));
            background: var(--secondary-background-color, rgba(127,127,127,0.1));
            color: inherit;
            font-size: 0.84rem;
          }
          .list {
            max-height: 210px;
            overflow-y: auto;
            display: flex;
            flex-direction: column;
            gap: 3px;
          }
          .item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 6px 8px;
            border-radius: 7px;
            border: none;
            background: transparent;
            color: inherit;
            text-align: left;
            font-size: 0.84rem;
            cursor: pointer;
          }
          .item:hover {
            background: var(--secondary-background-color, rgba(127,127,127,0.16));
          }
          .item.active {
            color: var(--primary-color, #03a9f4);
            font-weight: 700;
          }
          .code { opacity: 0.7; font-size: 0.76rem; text-transform: uppercase; }
        </style>
        <div class="popover">
          <div class="quick">
            ${this._quick.map((c) => `
              <button class="${c === currentLang ? "active" : ""}" data-lang="${escapeHtml(c)}" ${this._busy ? "disabled" : ""}>
                ${escapeHtml(c)}
              </button>
            `).join("")}
          </div>
          <input id="fltSearch" type="search" placeholder="${escapeHtml(localize("search_placeholder", currentLang, { count: allLanguages.length }))}" value="${escapeHtml(this._search)}" />
          <div class="list">
            ${filtered.map((l) => `
              <button class="item ${l.code === currentLang ? "active" : ""}" data-lang="${escapeHtml(l.code)}" ${this._busy ? "disabled" : ""}>
                <span>${escapeHtml(l.nativeName)}</span>
                <span class="code">${escapeHtml(l.code)}</span>
              </button>
            `).join("")}
          </div>
        </div>
        <button class="pill" id="toggleBtn" title="${escapeHtml(localize("switch_tooltip", currentLang))}">
          <span>🌐</span>
          <span>${escapeHtml(currentLang)}</span>
        </button>
      `;

      this.shadowRoot.getElementById("toggleBtn").addEventListener("click", (e) => {
        e.stopPropagation();
        this._open = !this._open;
        this._render();
        if (this._open) {
          this.shadowRoot.getElementById("fltSearch")?.focus();
        }
      });

      this.shadowRoot.querySelectorAll("[data-lang]").forEach((btn) => {
        btn.addEventListener("click", () => this._select(btn.dataset.lang));
      });

      const s = this.shadowRoot.getElementById("fltSearch");
      if (s) {
        s.addEventListener("input", (e) => {
          this._search = e.target.value;
          const pos = e.target.selectionStart;
          this._render();
          const refreshed = this.shadowRoot.getElementById("fltSearch");
          if (refreshed) {
            refreshed.focus();
            if (typeof pos === "number") refreshed.setSelectionRange(pos, pos);
          }
        });
      }
    }
  }

  if (!customElements.get("quick-language-switcher-card")) {
    customElements.define("quick-language-switcher-card", QuickLanguageSwitcherCard);
  }
  if (!customElements.get("quick-language-switcher-card-editor")) {
    customElements.define("quick-language-switcher-card-editor", QuickLanguageSwitcherCardEditor);
  }
  if (!customElements.get("quick-language-floating-toggle")) {
    customElements.define("quick-language-floating-toggle", QuickLanguageFloatingToggle);
  }

  if (window.self === window.top && window.QUICK_LANGUAGE_FLOATING !== false) {
    const mountFloating = () => {
      if (document.body && !document.querySelector("quick-language-floating-toggle")) {
        document.body.appendChild(document.createElement("quick-language-floating-toggle"));
      }
    };
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", mountFloating, { once: true });
    } else {
      mountFloating();
    }
  }

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: "quick-language-switcher-card",
    name: "Quick Language Switcher",
    description: "Switch the Home Assistant UI language live across all supported languages.",
  });
  console.info(`%c QUICK-LANGUAGE-SWITCHER %c v${CARD_VERSION} `, "background:#03a9f4;color:#fff;font-weight:700", "background:#1a222d;color:#fff");
}
