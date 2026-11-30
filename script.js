
const AI_WORKER_URL = "";

const hiragana = [
["あ","a"],["い","i"],["う","u"],["え","e"],["お","o"],
["か","ka"],["き","ki"],["く","ku"],["け","ke"],["こ","ko"],
["さ","sa"],["し","shi"],["す","su"],["せ","se"],["そ","so"],
["た","ta"],["ち","chi"],["つ","tsu"],["て","te"],["と","to"],
["な","na"],["に","ni"],["ぬ","nu"],["ね","ne"],["の","no"],
["は","ha"],["ひ","hi"],["ふ","fu"],["へ","he"],["ほ","ho"],
["ま","ma"],["み","mi"],["む","mu"],["め","me"],["も","mo"],
["や","ya"],["ゆ","yu"],["よ","yo"],
["ら","ra"],["り","ri"],["る","ru"],["れ","re"],["ろ","ro"],
["わ","wa"],["を","wo"],["ん","n"]
];

const katakana = [
["ア","a"],["イ","i"],["ウ","u"],["エ","e"],["オ","o"],
["カ","ka"],["キ","ki"],["ク","ku"],["ケ","ke"],["コ","ko"],
["サ","sa"],["シ","shi"],["ス","su"],["セ","se"],["ソ","so"],
["タ","ta"],["チ","chi"],["ツ","tsu"],["テ","te"],["ト","to"],
["ナ","na"],["ニ","ni"],["ヌ","nu"],["ネ","ne"],["ノ","no"],
["ハ","ha"],["ヒ","hi"],["フ","fu"],["ヘ","he"],["ホ","ho"],
["マ","ma"],["ミ","mi"],["ム","mu"],["メ","me"],["モ","mo"],
["ヤ","ya"],["ユ","yu"],["ヨ","yo"],
["ラ","ra"],["リ","ri"],["ル","ru"],["レ","re"],["ロ","ro"],
["ワ","wa"],["ヲ","wo"],["ン","n"]
];

const kanji = [
["日","にち / ひ","Hari"],
["月","げつ / つき","Bulan"],
["火","か / ひ","Api"],
["水","すい / みず","Air"],
["木","もく / き","Pohon"],
["金","きん / かね","Uang"],
["土","ど / つち","Tanah"],
["山","さん / やま","Gunung"],
["川","せん / かわ","Sungai"],
["人","じん / ひと","Orang"],
["大","だい / おお","Besar"],
["小","しょう / ちい","Kecil"],
["中","ちゅう / なか","Tengah"],
["上","じょう / うえ","Atas"],
["下","か / した","Bawah"],
["学","がく","Belajar"],
["校","こう","Sekolah"],
["生","せい","Hidup"],
["先","せん","Sebelum"],
["年","ねん / とし","Tahun"]
];

const words = [
["こんにちは","konnichiwa","Halo","1",1],
["おはよう","ohayou","Selamat pagi","1",1],
["こんばんは","konbanwa","Selamat malam","1",1],
["ありがとう","arigatou","Terima kasih","1",1],
["さようなら","sayounara","Selamat tinggal","1",1],
["すみません","sumimasen","Permisi","1",1],
["はい","hai","Ya","1",1],
["いいえ","iie","Tidak","1",1],
["わたし","watashi","Saya","1",1],
["あなた","anata","Kamu","1",1],
["がくせい","gakusei","Pelajar","2",1],
["せんせい","sensei","Guru","2",1],
["がっこう","gakkou","Sekolah","2",1],
["ともだち","tomodachi","Teman","2",1],
["にほん","nihon","Jepang","2",1],
["なまえ","namae","Nama","2",1],
["ほん","hon","Buku","2",1],
["えんぴつ","enpitsu","Pensil","2",1],
["みず","mizu","Air","3",2],
["ごはん","gohan","Nasi","3",2],
["おちゃ","ocha","Teh","3",2],
["りんご","ringo","Apel","3",2],
["さかな","sakana","Ikan","3",2],
["にく","niku","Daging","3",2],
["やさい","yasai","Sayuran","3",2],
["たまご","tamago","Telur","3",2],
["いぬ","inu","Anjing","4",2],
["ねこ","neko","Kucing","4",2],
["とり","tori","Burung","4",2],
["うま","uma","Kuda","4",2],
["やま","yama","Gunung","4",2],
["かわ","kawa","Sungai","4",2],
["うみ","umi","Laut","4",2],
["そら","sora","Langit","4",2],
["たべます","tabemasu","Makan","5",3],
["のみます","nomimasu","Minum","5",3],
["いきます","ikimasu","Pergi","5",3],
["きます","kimasu","Datang","5",3],
["みます","mimasu","Melihat","5",3],
["よみます","yomimasu","Membaca","5",3],
["かきます","kakimasu","Menulis","5",3],
["ねます","nemasu","Tidur","5",3]
];

// ======================================
// PENGATURAN DAN PENYIMPANAN
// ======================================

let selectedUnit = "1";
let selectedLevel = 1;
let selectedKana = "hiragana";

let learned = [];

try {
  learned = JSON.parse(localStorage.getItem("yudaLearned")) || [];
} catch {
  learned = [];
}

function saveLearned() {
  localStorage.setItem("yudaLearned", JSON.stringify(learned));
}

// ======================================
// NAVIGASI
// ======================================

const pageTitles = {
  home: "Dashboard",
  kana: "Hiragana & Katakana",
  vocabulary: "Vocabulary",
  kanji: "Kanji",
  progress: "Learning Progress",
  achievements: "Achievements",
  preferences: "Preferences",
  ai: "AI Japanese Tutor"
};

function showPage(id) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  document.getElementById(id)?.classList.add("active");

  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.page === id);
  });

  const title = document.getElementById("pageTitle");
  if (title) title.textContent = pageTitles[id] || id;

  const unitBar = document.getElementById("unitBar");
  if (unitBar) {
    unitBar.style.display = id === "vocabulary" ? "flex" : "none";
  }
}

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => showPage(link.dataset.page));
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => showPage(button.dataset.go));
});

// ======================================
// PILIHAN UNIT DAN LEVEL
// ======================================

document.querySelectorAll(".unit").forEach(button => {
  button.addEventListener("click", () => {
    selectedUnit = button.dataset.unit;

    document.querySelectorAll(".unit").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    renderWords();
  });
});

document.querySelectorAll(".level").forEach(button => {
  button.addEventListener("click", () => {
    selectedLevel = Number(button.dataset.level);

    document.querySelectorAll(".level").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    renderWords();
  });
});

// ======================================
// SUARA BAHASA JEPANG
// ======================================

function speakJapanese(word) {
  if (!("speechSynthesis" in window)) return;

  speechSynthesis.cancel();

  const speech = new SpeechSynthesisUtterance(word);
  speech.lang = "ja-JP";
  speech.rate = 0.85;

  speechSynthesis.speak(speech);
}

// ======================================
// KOSAKATA
// ======================================

function renderWords() {
  const grid = document.getElementById("vocabularyGrid");
  if (!grid) return;

  const search = document.getElementById("searchWord");
  const keyword = search ? search.value.toLowerCase() : "";

  const filtered = words.filter(word =>
    word[3] === selectedUnit &&
    word[4] === selectedLevel &&
    word.join(" ").toLowerCase().includes(keyword)
  );

  grid.innerHTML = "";

  if (filtered.length === 0) {
    grid.textContent = "Kosakata tidak ditemukan.";
    return;
  }

  filtered.forEach(word => {
    const card = document.createElement("div");
    card.className = "word-card";

    const isLearned = learned.includes(word[0]);

    card.innerHTML = `
      <div>
        <strong>${word[0]}</strong>
        <p>${word[1]}</p>
        <span>${word[2]}</span>
        <div class="word-actions">
          <button class="speak-btn">🔊</button>
          <button class="learn-btn">
            ${isLearned ? "✓ Learned" : "+ Learn"}
          </button>
        </div>
      </div>
    `;

    card.querySelector(".speak-btn").onclick = () => {
      speakJapanese(word[0]);
    };

    card.querySelector(".learn-btn").onclick = () => {
      if (learned.includes(word[0])) {
        learned = learned.filter(item => item !== word[0]);
      } else {
        learned.push(word[0]);
      }

      saveLearned();
      renderWords();
      updateStats();
    };

    grid.appendChild(card);
  });
}

document.getElementById("searchWord")?.addEventListener("input", renderWords);

// ======================================
// HIRAGANA DAN KATAKANA
// ======================================

function renderKana() {
  const grid = document.getElementById("kanaGrid");
  if (!grid) return;

  const data = selectedKana === "hiragana" ? hiragana : katakana;
  grid.innerHTML = "";

  data.forEach(item => {
    const card = document.createElement("button");
    card.className = "alphabet-card";

    card.innerHTML = `
      <strong>${item[0]}</strong>
      <span>${item[1]}</span>
    `;

    card.onclick = () => speakJapanese(item[0]);
    grid.appendChild(card);
  });
}

document.querySelectorAll("[data-kana]").forEach(button => {
  button.addEventListener("click", () => {
    selectedKana = button.dataset.kana;

    document.querySelectorAll("[data-kana]").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    renderKana();
  });
});

// ======================================
// KANJI
// ======================================

function renderKanji() {
  const grid = document.getElementById("kanjiGrid");
  if (!grid) return;

  grid.innerHTML = "";

  kanji.forEach(item => {
    const card = document.createElement("div");
    card.className = "kanji-card";

    card.innerHTML = `
      <strong>${item[0]}</strong>
      <span>${item[1]}</span>
      <small>${item[2]}</small>
    `;

    card.onclick = () => speakJapanese(item[0]);
    grid.appendChild(card);
  });
}

// ======================================
// STATISTIK DAN PROGRES
// ======================================

function updateStats() {
  const total = words.length;
  const count = learned.length;
  const percent = Math.round(count / total * 100);

  const setText = (id, value) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  };

  setText("homeWords", total);
  setText("homeLearned", count);
  setText("homeProgress", percent + "%");
  setText("progressPercent", percent + "%");

  const fill = document.getElementById("progressFill");
  if (fill) fill.style.width = percent + "%";
}

// ======================================
// JALANKAN WEBSITE
// ======================================

renderWords();
renderKana();
renderKanji();
updateStats();
showPage("vocabulary");
