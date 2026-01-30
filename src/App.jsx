import React, { useEffect, useState } from "react";
import confetti from "canvas-confetti";

/* ================= APP ================= */
export default function App() {
  const [menu, setMenu] = useState("home");
  const [story, setStory] = useState(null);
  const [audio, setAudio] = useState(null);
  const [muted, setMuted] = useState(false);
  const [started, setStarted] = useState(false);


  useEffect(() => {
    const bgm = new Audio("/music/music.mp3");
    bgm.loop = true;
    bgm.volume = 0.4;
    setAudio(bgm);

    confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
  }, []);

  return (
    <div className="min-h-screen bg-pink-50 text-pink-800 font-body">
      <header className="text-center p-4">
        <h1 className="text-3xl font-title font-semibold text-pink-600">
          Happy Birthday, Sayang 💕
        </h1>
        <p className="text-pink-500 mt-2">
          Website kecil ini aku buat khusus untuk kamu
        </p>

        {/* 🎶 BUTTON MUSIK */}
        <button
          onClick={() => {
            if (!audio) return;

            if (!started) {
              audio.play();
              setStarted(true);
              setMuted(false);
            } else {
              audio.muted = !muted;
              setMuted(!muted);
            }
          }}
          className="mt-3 px-4 py-1 text-sm rounded-full bg-white shadow"
        >
          {!started
            ? "▶️ Play Musik"
            : muted
            ? "🔇 Play Musik"
            : "🔊 Mute Musik"}
        </button>
      </header>

      <nav className="flex flex-wrap justify-center gap-2 px-2">
        {["home","ucapan","wishlist","game","album","surprise"].map(m => (
          <MenuBtn
            key={m}
            label={
              m==="home"?"Home":
              m==="ucapan"?"Ucapan":
              m==="wishlist"?"Wishlist":
              m==="game"?"Mini Game":
              m==="album"?"Album":
              "Surprise 😳"
            }
            active={menu===m}
            onClick={()=>setMenu(m)}
          />
        ))}
      </nav>

      <main className="max-w-4xl mx-auto p-4">
        {menu==="home" && <Home />}
        {menu==="ucapan" && <Ucapan />}
        {menu==="wishlist" && <Wishlist />}
        {menu==="game" && <Crossword audio={audio} />}
        {menu==="album" && <Album setStory={setStory} />}
        {menu==="surprise" && <Surprise audio={audio} />}
      </main>

      {story && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded-xl text-center">
            <h2 className="text-xl font-title text-pink-600">{story.title}</h2>
            <p className="text-pink-500 mt-2">{story.story}</p>
            <button
              onClick={()=>setStory(null)}
              className="mt-4 px-4 py-2 bg-pink-400 text-white rounded"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ================= MENU BTN ================= */
function MenuBtn({ label, onClick, active }) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-2 text-sm rounded-full ${
        active ? "bg-pink-400 text-white" : "bg-white text-pink-600"
      }`}
    >
      {label}
    </button>
  );
}

/* ================= HOME ================= */
function Home() {
  return (
    <div className="bg-white p-5 rounded-xl shadow text-center">
      <p>
        Selamat Ulang Tahun Cintaku 🤍  
        Semoga hari ini kamu merasa dicintai sepenuh hati.
        Aku buat website kecil ini supaya kamu tahu betapa spesialnya kamu untukku.
        Semoga semua impian dan harapanmu tercapai di tahun ini.
        Terima kasih sudah menjadi pribadi yang semakin dewasa.
        Aku mencintaimu lebih dari kata-kata yang bisa kuungkapkan.
        Happy birthday, cintaku Als! 🎉💖
      </p>
    </div>
  );
}

/* ================= UCAPAN ================= */
function Ucapan() {
  return (
    <div className="bg-white p-5 rounded-xl shadow">
      <h2 className="text-xl font-title text-pink-600 mb-3 text-center">
        Ucapan 💌
      </h2>
      <p className="text-pink-600 text-center">
        Selamat ulang tahun ya 🤍 Terima kasih sudah jadi bagian terindah
        dalam hidupku. Aku selalu berdoa untuk kebahagiaan, kesehatan, dan 
        apapun yang kamu usahakan dalam kehidupanmu sayang. Semoga di usiamu yang
        baru ini, semua impianmu bisa tercapai. Aku akan selalu ada di sampingmu dan
        mendukungmu. Happy birthday, cintaku Als! 🎉
      </p>

      <p className="text-pink-600 text-center">
        Aku tau gimana beratnya kamu menjalani program MT disana, banyak tekanan,
        banyak tantangan, banyak orang yang menghujat tapi aku bangga banget sama kamu
        yang gak pernah nyerah dan selalu berusaha jadi lebih baik. Aku yakin kamu bisa melewati semua ini dan meraih kesuksesan yang
        dan nanti akan jadi staff AMIN. Aku akan selalu ada buat kamu, mendengarkan dan menyemangati sayang,
        LOPYU SAYANGGGG. Jangan lupa istirahat ya sayang, jaga kesehatan
        karena aku gak mau kamu sakit. Aku sayang kamu  Als, selamat ulang tahun
        sekali lagi! 🎂🎁
      </p>
    </div>
  );
}

/* ================= WISHLIST ================= */
function Wishlist() {
  return (
    <div className="bg-white p-5 rounded-xl shadow">
      <h2 className="text-xl font-title text-pink-600 mb-3 text-center">
        Wishlist 🎁
      </h2>
      <ul className="list-disc list-inside text-pink-600">
        <li>Liburan Bareng</li>
        <li>Lebih banyak waktu bersama</li>
        <li>Selalu sehat & bahagia</li>
        <li>Punya banyak duit (Trilinuer)</li>
        <li>Penempatan sayang di Medan</li>
        <li>Selalu sayang aku mwehwewehwh</li>
        <li>Lulus MT dan jadi staff</li>
        <li>Nabung bareng untuk masa depan</li>
        <li>Ketemu di bulan 4</li>
        <li>Jalan jalan dan jajan bareng lagi</li>
        <li>Punya asset di tahun ini</li>
        <li>Saling mengasihi💖</li>
      </ul>
    </div>
  );
}

/* ================= CROSSWORD ================= */
function Crossword({ audio }) {
  const questions = [
    { no: 1, q: "Bulan berapa kita jadian?", a: "JUNI" },
    { no: 2, q: "Warna kesukaan els?", a: "BIRU" },
    { no: 3, q: "Ngedate pertama kali dimana?", a: "CARREFOUR" },
    { no: 4, q: "Kota paling ngangenin?", a: "MEDAN" },
    { no: 5, q: "Cemilan favorit els?", a: "REDDOG" },
    { no: 6, q: "Food date terakhir sebelum LDR?", a: "RAMEN" },
    { no: 7, q: "Tempat pertama kali ketemu?", a: "GEKISIA" },
    { no: 8, q: "Warna kesukaan als?", a: "PINK" },
    { no: 9, q: "Kata yang sering muncul di LDR?", a: "RINDU" },
    { no: 10, q: "Persamaan kata rindu?", a: "KANGEN" },
    { no: 11, q: "Karakter anime favorit als?", a: "ANYA" },
    { no: 12, q: "Kegiatan favorit kita?", a: "MAKAN" },
    { no: 13, q: "Tempat paling sering marahan?", a: "SUNPLAZA" },
    { no: 14, q: "Main rumah hantu dimana?", a: "RCW" },
    { no: 15, q: "3 kata ungkapan rasa?", a: "ILOVEYOU" },
    { no: 16, q: "Kado natal pertamaku?", a: "MUG" },
    { no: 17, q: "Kado yang bikin aku terharu?", a: "BUKU" },
    { no: 18, q: "Makanan angkringan favorit kita?", a: "SATE" },
    { no: 19, q: "Kamu kesal kalau aku?", a: "SAKIT" },
    { no: 20, q: "Siapa pacarmu?", a: "JULIO" },
  ];

  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState(false);
  const [showVideo, setShowVideo] = useState(false);

  const isCorrect = (q) =>
    answers[q.no]?.replace(/\s/g, "") === q.a;

  const correctCount = questions.filter(isCorrect).length;

  const handleCheck = () => {
    setChecked(true);
    if (correctCount === questions.length) {
      setShowVideo(true);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-2xl font-title font-semibold text-pink-600 text-center mb-4">
        Mini Game: Seberapa Kenal Kita? 💕
      </h2>

      <p className="text-center text-pink-500 mb-6">
        Jawaban benar: {checked ? correctCount : "?"} / 20
      </p>

      <div className="space-y-4">
        {questions.map((q) => (
          <div key={q.no}>
            <p className="text-sm text-pink-600 mb-1">
              {q.no}. {q.q}
            </p>
            <input
              value={answers[q.no] || ""}
              maxLength={q.a.length}
              placeholder={`(${q.a.length} huruf)`}
              onChange={(e) =>
                setAnswers({
                  ...answers,
                  [q.no]: e.target.value.toUpperCase(),
                })
              }
              className={`w-full border rounded px-3 py-2 text-center tracking-widest
                ${
                  checked
                    ? isCorrect(q)
                      ? "border-green-400 bg-green-50"
                      : "border-red-400 bg-red-50"
                    : ""
                }`}
            />
          </div>
        ))}
      </div>

      <div className="text-center mt-6">
        <button
          onClick={handleCheck}
          className="px-6 py-2 bg-pink-400 text-white rounded-full"
        >
          ✅ CEK JAWABAN
        </button>
      </div>

      {showVideo && (
        <div className="mt-8 text-center">
          <p className="text-pink-600 font-semibold mb-3">
            Kamu berhasil 🥹🤍  
            Ini hadiah kecil buat kamu
          </p>
          <video
            src="/video/1.mp4"
            controls
            autoPlay
            className="w-full max-w-md mx-auto rounded-xl shadow"
            onPlay={() => audio && audio.pause()}
            onEnded={() => audio && audio.play()}
          />
        </div>
      )}
    </div>
  );
}

/* ================= ALBUM ================= */
function Album({ setStory }) {
  const photos = [
    { src: "/album/1.jpeg", title: "Jalan jalan ke Pariban", story: "Ini salah satu momen paling bahagia sih, bisa jalan jalan berdua bareng kamu, kaya satu hal yang wishlist banget jadi kenyataan." },
    { src: "/album/2.jpeg", title: "Foto Pariban", story: "Aku suka aja foto ini, kaya salting tiap lihatnya, apalgi sayang cantik banget di hari itu mwheheheh." },
    { src: "/album/3.jpeg", title: "Ulang Tahun aku", story: "Ini juga moment favorit bareng kamu, kaya ini baru aja terjadi gitu, tapi ga terasa ya, padahal pengen rayain semua hal penting bareng kamu." },
    { src: "/album/4.jpeg", title: "Bahagia Versi Kita", story: "Ini foto random aja tapi lucu wkwkwk, kita dimana ada tempat bagus pasti foto walaupun kadang ga pernah benar fotonya WKKWKWKW" },
    { src: "/album/5.jpeg", title: "Mirror Selfie", story: "Ini juga foto lucu banget wkwk, seingatku ini lagi di sun kita terus kita masuk ke toko langganan kalo lagi gabut wkwk, yap KKV WWKWK." },
    { src: "/album/6.jpeg", title: "Semprot", story: "Ini salah satu momen penting juga, dimana sayang akhirnya semproooo, disitu aku bangga banget liat pacarku sudah sempro, walaupun aku belum si disitu tapi itu jadi motivasi, terimakasih sayanggggg." },
    { src: "/album/7.jpeg", title: "Hari Spesial", story: "Ini ulang tahun kamu di 2025, aku cuma bisa mengenang dari foto ini karna gabisa rayain bareng kamu di tahun ini, maaf ya sayangkuuuu." },
    { src: "/album/8.jpeg", title: "Cerita Kita", story: "Ini foto juga ada kisah lucu wkkwkw, dimana disitu kamu lagi ultah terus aku bikin ulah dan bujuknya pake kue ultah deh jadinya wkwkkw, tapi hitungannya surprisenya berhasill YEYYYY !." },
    { src: "/album/9.jpeg", title: "Momen Berharga", story: "Ini moment favorit aku, sayang sidangggg, tau kah aku bangga bgt sama pencapaian sayang, nilainya bagusss pula, ga sia sia kita belajar barengg WKWKW, itu adalah bukti sebenernya sayang bisa ngomong didepan orang jadi jangan takut ya sayangkuuu." },
    { src: "/album/10.jpeg", title: "Bonus", story: "Sayang di foto ini cantik bangettt, LOPYUUUUUUUUUUUUUUU." },
  ];

  return (
    <div>
      <h2 className="text-2xl font-title font-semibold text-pink-600 text-center mb-6">
        Album Kenangan 📸
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {photos.map((photo, index) => (
          <div
            key={index}
            className="relative cursor-pointer group"
            onClick={() => setStory(photo)}
          >
            <img
              src={photo.src}
              alt={photo.title}
              className="w-full h-40 sm:h-48 object-cover rounded-xl shadow group-hover:opacity-90 transition"
            />
            <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition rounded-xl flex items-center justify-center">
              <p className="text-white text-sm font-semibold text-center px-2">
                {photo.title}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ================= SURPRISE ================= */
function Surprise({ audio }) {
  const [answer, setAnswer] = useState(null);
  const [text, setText] = useState("");
  const [showVideo, setShowVideo] = useState(false);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [showEnding, setShowEnding] = useState(false);


  const fullText =
    "Aku tahu ini mungkin terlihat sederhana… tapi perasaanku ke kamu selalu besar 🤍";

  // Typing effect
  useEffect(() => {
    if (answer === "no") {
      let i = 0;
      const interval = setInterval(() => {
        setText(fullText.slice(0, i));
        i++;
        if (i > fullText.length) clearInterval(interval);
      }, 40);
      return () => clearInterval(interval);
    }
  }, [answer]);

  const fireConfetti = () => {
    confetti({ particleCount: 200, spread: 120, origin: { y: 0.5 } });
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow text-center relative overflow-hidden">
      <h2 className="text-3xl font-title font-semibold text-pink-600 mb-4">
        Aku punya pertanyaan 😳
      </h2>

      <p className="text-pink-500 mb-6">
        Maukah kamu terus berjalan bersamaku ke depannya? 💍
      </p>

      {/* PILIHAN AWAL */}
      {!answer && (
        <div className="relative h-24">
          <button
            onClick={() => {
              setAnswer("yes");
              fireConfetti();
              setTimeout(() => setShowVideo(true), 2500);
            }}
            className="px-6 py-2 bg-pink-400 text-white rounded-full"
          >
            YES 💖
          </button>

          <button
            onMouseEnter={() =>
              setNoPos({
                x: Math.random() * 200 - 100,
                y: Math.random() * 80 - 40,
              })
            }
            onClick={() => setAnswer("no")}
            style={{
              transform: `translate(${noPos.x}px, ${noPos.y}px)`,
            }}
            className="px-6 py-2 bg-gray-200 text-gray-600 rounded-full absolute left-1/2 -translate-x-1/2 top-12 transition-transform duration-300"
          >
            NO 🙈
          </button>
        </div>
      )}

      {/* JIKA NO */}
      {answer === "no" && (
        <div className="mt-6">
          <p className="text-pink-500 min-h-[60px]">{text}</p>

          <button
            onClick={() => {
              setAnswer("yes");
              fireConfetti();
              setTimeout(() => setShowVideo(true), 2500);
            }}
            className="mt-4 px-6 py-2 bg-pink-400 text-white rounded-full"
          >
            Oke… YES 💕
          </button>
        </div>
      )}

      {/* LOADING DRAMATIS */}
      {answer === "yes" && !showVideo && (
        <p className="mt-6 text-pink-500 animate-pulse">
          💓 tunggu sebentar ya…
        </p>
      )}

      {/* VIDEO */}
      {showVideo && (
        <video
          src="/video/2.mp4"
          controls
          autoPlay
          className="w-full max-w-md mx-auto mt-6 rounded-xl shadow"
          onPlay={() => audio && audio.pause()}
          onEnded={() => {audio && audio.play()
            setShowEnding(true);
          }}
        />
      )}
      {showEnding && <EndingScreen />}
    </div>
  );
}

function EndingScreen() {
  return (
    <div className="fixed inset-0 bg-pink-50 flex items-center justify-center z-50">
      <div className="text-center p-8 animate-fade-in">
        <p className="text-2xl font-title text-pink-600 mb-4">
          Terima kasih sudah jadi rumah 🤍
        </p>
        <p className="text-pink-500 leading-relaxed">
          Sekali lagi selamat ulang Tahun sayang,<br />
          semoga cita cita dan harapanmu tercapai di Tahun ini sayang 💖✨.
        </p>
      </div>
    </div>
  );
}

