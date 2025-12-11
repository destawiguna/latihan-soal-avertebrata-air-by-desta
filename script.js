const questions = [
    { q: "Porifera memiliki sistem saluran air yang esensial untuk makan dan pernapasan. Struktur utama Porifera yang berfungsi menciptakan aliran air dan menyaring partikel makanan adalah:", options: ["Amebosit", "Skleroblas", "Koanosit", "Porosit"], answer: "Koanosit" },
    { q: "Spons diklasifikasikan berdasarkan komposisi spikula. Kelas Porifera yang memiliki spikula silika heksa-axon (enam sumbu) dan sering disebut 'spons kaca' adalah:", options: ["Calcarea", "Demospongiae", "Hexactinellida", "Porifera non-axon"], answer: "Hexactinellida" },
    { q: "Reproduksi aseksual pada Porifera di air tawar sering melibatkan pembentukan struktur resisten yang dapat bertahan dalam kondisi kering. Struktur ini disebut:", options: ["Planula", "Gemmula", "Medusa", "Tunik"], answer: "Gemmula" },
    { q: "Mengapa Porifera secara taksonomi diklasifikasikan sebagai Parazoa?", options: ["Karena tidak memiliki sel penyengat (nematocyst).", "Karena seluruh selnya bersifat motil dan tidak membentuk koloni sejati.", "Karena tidak memiliki lapisan jaringan sejati (diploblastik atau triploblastik).", "Karena sistem sirkulasi airnya sangat sederhana."], answer: "Karena tidak memiliki lapisan jaringan sejati (diploblastik atau triploblastik)." },
    { q: "Dalam sistem saluran Porifera (Asconoid, Syconoid, Leuconoid), tipe sistem yang paling kompleks dan memiliki volume air dan efisiensi penyaringan tertinggi adalah:", options: ["Asconoid", "Syconoid", "Leuconoid", "Radial"], answer: "Leuconoid" },
    { q: "Karang batu pembentuk terumbu termasuk dalam Ordo Scleractinia. Mereka sangat bergantung pada simbiosis dengan Zooxanthellae. Zooxanthellae adalah alga bersel tunggal dari genus:", options: ["Chlorella", "Symbiodinium", "Euglena", "Dinoflagellata non-simbiotik"], answer: "Symbiodinium" },
    { q: "Proses kalsifikasi karang paling efisien terjadi pada lapisan jaringan polip yang bersentuhan langsung dengan kerangka $\\text{CaCO}_3$, yaitu:", options: ["Mesoglea", "Epidermis basal", "Gastrodermis", "Koelenteron"], answer: "Epidermis basal" },
    { q: "Apa dampak langsung Pengasaman Laut (Ocean Acidification) terhadap karang batu?", options: ["Mempercepat laju pemutihan karang.", "Meningkatkan aktivitas nematocyst.", "Menurunkan ketersediaan ion karbonat ($\\text{CO}_3^{2-}$), menghambat kalsifikasi.", "Menghambat reproduksi aseksual."], answer: "Menurunkan ketersediaan ion karbonat ($\\text{CO}_3^{2-}$), menghambat kalsifikasi." },
    { q: "Cnidaria dibagi menjadi Kelas Anthozoa (hanya polip), Hydrozoa, dan Scyphozoa (medusa dominan). Ciri khas Kelas Anthozoa (tempat karang berada) yang membedakannya dari kelas lain adalah:", options: ["Tidak memiliki nematocyst.", "Memiliki simetri tubuh bilateral.", "Tidak memiliki fase medusa dalam siklus hidupnya.", "Hidup hanya di perairan dalam (Ahermatifik)."], answer: "Tidak memiliki fase medusa dalam siklus hidupnya." },
    { q: "Pemutihan Karang (Coral Bleaching) secara fisiologis terjadi ketika:", options: ["Polip karang berhenti mencari makan (heterotrof).", "Zooxanthellae dikeluarkan dari jaringan polip karena stres termal.", "Terjadi peningkatan kadar Kalsium dalam air laut.", "Karang mulai melakukan reproduksi massal (spawning)."], answer: "Zooxanthellae dikeluarkan dari jaringan polip karena stres termal." },
    { q: "Kelas Mollusca yang ditandai dengan cangkang berlapis delapan (delapan lempeng) yang tersusun di sepanjang punggungnya adalah:", options: ["Gastropoda", "Bivalvia", "Polyplacophora", "Cephalopoda"], answer: "Polyplacophora" },
    { q: "Cumi-cumi dan Gurita (Cephalopoda) memiliki sistem sirkulasi yang lebih efisien dan kompleks dibandingkan Mollusca lain (Gastropoda dan Bivalvia). Karakteristik sistem sirkulasi Cephalopoda adalah:", options: ["Memiliki sistem sirkulasi terbuka.", "Memiliki tiga jantung dan sistem sirkulasi tertutup.", "Menggunakan haemolymph sebagai cairan sirkulasi utama.", "Tidak memiliki pembuluh darah sejati."], answer: "Memiliki tiga jantung dan sistem sirkulasi tertutup." },
    { q: "Organ unik pada sebagian besar Mollusca yang berfungsi seperti parutan untuk mengikis makanan (kecuali pada Bivalvia) adalah:", options: ["Sifon", "Mantel", "Kaki", "Radula"], answer: "Radula" },
    { q: "Bivalvia seperti kerang dan tiram adalah filter feeder. Bagaimana Mollusca kelas ini memperoleh oksigen dan makanan secara bersamaan?", options: ["Menggunakan sifon untuk menyuntikkan racun ke mangsa.", "Melalui insang yang dilapisi lendir dan juga berfungsi menyaring partikel makanan.", "Melalui proses difusi langsung ke seluruh permukaan tubuh.", "Menggunakan lidah bermata (radula) yang termodifikasi."], answer: "Melalui insang yang dilapisi lendir dan juga berfungsi menyaring partikel makanan." },
    { q: "Torsion adalah proses perkembangan unik yang terjadi pada Gastropoda. Hasil utama dari proses torsion adalah:", options: ["Pemisahan kepala dan kaki.", "Pelipatan cangkang menjadi dua katup.", "Perputaran massa viseral dan cangkang sebesar 180° relatif terhadap kaki dan kepala.", "Transformasi menjadi simetri bilateral sempurna."], answer: "Perputaran massa viseral dan cangkang sebesar 180° relatif terhadap kaki dan kepala." },
    { q: "Anggota Kelas Polychaeta (cacing beruas banyak) paling menonjol dibandingkan Annelida lain adalah karena mereka memiliki sepasang struktur berdaging pada setiap segmennya yang disebut:", options: ["Setae", "Klitelum", "Parapodia", "Tentakel"], answer: "Parapodia" },
    { q: "Polychaeta dapat dikelompokkan menjadi Polychaeta Sessile (menetap/pembuat liang) dan Polychaeta Errant (berkeliaran). Polychaeta Errant umumnya memiliki:", options: ["Rahang yang kuat dan kepala yang jelas.", "Tabung kapur untuk melindungi diri.", "Klitelum yang permanen.", "Parapodia yang tereduksi dan tidak berguna."], answer: "Rahang yang kuat dan kepala yang jelas." },
    { q: "Proses pertukaran gas (pernapasan) pada Polychaeta utamanya terjadi melalui:", options: ["Insang sejati yang terletak di kepala.", "Melalui seluruh permukaan tubuh.", "Melalui parapodia, yang kaya akan pembuluh darah.", "Melalui tabung pencernaan."], answer: "Melalui parapodia, yang kaya akan pembuluh darah." },
    { q: "Salah satu bentuk reproduksi aseksual unik pada Polychaeta adalah Epitoki. Epitoki melibatkan:", options: ["Pemotongan segmen ekor yang akan tumbuh menjadi individu baru.", "Transformasi bagian posterior cacing dewasa (atok) menjadi bentuk reproduktif (epitok) yang berenang ke permukaan.", "Pembentukan telur yang tidak dibuahi yang berkembang menjadi individu baru.", "Pembentukan kista resisten terhadap kekeringan."], answer: "Transformasi bagian posterior cacing dewasa (atok) menjadi bentuk reproduktif (epitok) yang berenang ke permukaan." },
    { q: "Kelas Polychaeta tidak memiliki klitelum, yang merupakan ciri khas Oligochaeta dan Hirudinea. Klitelum adalah struktur yang berperan dalam:", options: ["Penyerapan makanan.", "Ekskresi limbah.", "Reproduksi (pembentukan kokon).", "Pertukaran gas."], answer: "Reproduksi (pembentukan kokon)." },
    { q: "Ciri khas yang mendefinisikan Filum Echinodermata adalah:", options: ["Sistem sirkulasi terbuka.", "Simetri bilateral pada tahap dewasa.", "Simetri pentaradial (lima jari-jari) pada tahap dewasa dan Sistem Pembuluh Air (Water Vascular System).", "Eksoskeleton dari kitin."], answer: "Simetri pentaradial (lima jari-jari) pada tahap dewasa dan Sistem Pembuluh Air (Water Vascular System)." },
    { q: "Fungsi utama dari Sistem Pembuluh Air (Water Vascular System) pada bintang laut (Asteroidea) adalah:", options: ["Pencernaan dan distribusi nutrisi.", "Sirkulasi darah dan pernapasan.", "Pergerakan, penangkapan mangsa, dan pernapasan (menggunakan kaki tabung).", "Pembentukan spikula."], answer: "Pergerakan, penangkapan mangsa, dan pernapasan (menggunakan kaki tabung)." },
    { q: "Organ yang berfungsi sebagai pintu masuk air laut ke dalam Sistem Pembuluh Air pada Echinodermata adalah:", options: ["Kaki tabung (tube feet)", "Madreporit (madreporite)", "Pediselaria (pedicellariae)", "Ampula"], answer: "Madreporit (madreporite)" },
    { q: "Kelas Echinodermata yang ditandai dengan tidak adanya lengan, bentuk tubuh globuler (bulat), dan memiliki 'lentera Aristoteles' untuk mengikis makanan adalah:", options: ["Asteroidea (Bintang Laut)", "Ophiuroidea (Bintang Ular)", "Echinoidea (Landak Laut)", "Holothuroidea (Teripang)"], answer: "Echinoidea (Landak Laut)" },
    { q: "Teripang (Holothuroidea) memiliki mekanisme pertahanan diri yang unik di mana mereka dapat mengeluarkan sebagian organ internalnya saat merasa terancam. Proses ini disebut:", options: ["Eviserasi", "Fragmentasi", "Regenerasi", "Autotomi"], answer: "Eviserasi" },
    { q: "Bintang Laut, setelah menangkap mangsa (misalnya Bivalvia), dapat mengeluarkan organ pencernaannya keluar dari tubuh untuk mencerna mangsanya di luar. Organ ini adalah:", options: ["Usus depan (foregut)", "Jantung", "Perut kardia (cardiac stomach)", "Gonad"], answer: "Perut kardia (cardiac stomach)" },
    { q: "Mengapa Echinodermata dianggap lebih maju secara evolusi dibandingkan Mollusca dan Annelida, meskipun memiliki simetri radial?", options: ["Karena mereka adalah Deuterostom, sedangkan Mollusca dan Annelida adalah Protostom.", "Karena mereka tidak memiliki otak sejati.", "Karena mereka mampu melakukan regenerasi tinggi.", "Karena mereka memiliki sistem pembuluh darah tertutup."], answer: "Karena mereka adalah Deuterostom, sedangkan Mollusca dan Annelida adalah Protostom." },
    { q: "Struktur kecil seperti penjepit yang terdapat pada permukaan tubuh Asteroidea dan Echinoidea, berfungsi untuk membersihkan permukaan dan melindungi dari parasit, adalah:", options: ["Papula", "Kaki tabung", "Madreporit", "Pediselaria"], answer: "Pediselaria" },
    { q: "Urochordata (Tunikata/Ascidians) adalah Avertebrata, tetapi dikelompokkan ke dalam Filum Chordata karena:", options: ["Memiliki notokord di sepanjang hidupnya.", "Memiliki notokord, tali saraf dorsal berongga, dan celah faring pada tahap larva.", "Memiliki sel penyengat.", "Memiliki simetri pentaradial."], answer: "Memiliki notokord, tali saraf dorsal berongga, dan celah faring pada tahap larva." },
    { q: "Tubuh Urochordata dewasa diselubungi oleh lapisan pelindung yang terbuat dari polisakarida yang mirip selulosa. Lapisan ini disebut:", options: ["Mantel", "Tunik", "Eksoskeleton", "Kutikula"], answer: "Tunik" },
    { q: "Pada Urochordata dewasa (Ascidian), notokord dan tali saraf dorsal berongga:", options: ["Terus berkembang menjadi tulang belakang.", "Mengalami degenerasi atau tereduksi.", "Berubah fungsi menjadi kaki tabung.", "Menjadi basis organ jantung."], answer: "Mengalami degenerasi atau tereduksi." },
    { q: "Urochordata dewasa memperoleh makanan melalui:", options: ["Menangkap ikan kecil dengan tentakel.", "Filtrasi air melalui sifon incurrent menuju keranjang faring berlendir.", "Simbiosis dengan alga.", "Mengikis alga di substrat menggunakan radula."], answer: "Filtrasi air melalui sifon incurrent menuju keranjang faring berlendir." },
    { q: "Larva Urochordata sering disebut 'berudu' karena:", options: ["Memiliki insang.", "Mirip ikan kecil dan memiliki notokord yang terbatas pada ekor.", "Mampu bergerak dengan kaki tabung.", "Hidup di perairan tawar."], answer: "Mirip ikan kecil dan memiliki notokord yang terbatas pada ekor." },
    { q: "Polychaeta (Annelida) dan Bivalvia (Mollusca) sama-sama memiliki strategi makan sebagai:", options: ["Predator aktif", "Simbion", "Parasit", "Filter Feeder"], answer: "Filter Feeder" },
    { q: "Hewan avertebrata yang hanya memiliki fase polip dan secara struktural adalah organisme diploblastik adalah:", options: ["Teripang (Echinodermata)", "Karang (Cnidaria)", "Kerang (Mollusca)", "Bunga Karang (Porifera)"], answer: "Karang (Cnidaria)" },
    { q: "Manakah dari filum berikut yang menunjukkan simetri pentaradial pada tahap dewasanya?", options: ["Mollusca", "Porifera", "Urochordata", "Echinodermata"], answer: "Echinodermata" },
    { q: "Struktur tubuh yang memiliki ostia dan osculum yang berfungsi sebagai pintu air masuk dan keluar pada sistem saluran adalah karakteristik dari:", options: ["Polychaeta", "Porifera", "Karang", "Mollusca"], answer: "Porifera" },
    { q: "Spesies Nereis virens (Polychaeta Errant) dapat dengan mudah dibedakan dari Aplysia californica (Gastropoda) berdasarkan ciri berikut:", options: ["Nereis memiliki cangkang keras.", "Nereis tidak memiliki segmen tubuh.", "Nereis memiliki parapodia dan segmentasi tubuh yang jelas.", "Nereis tidak memiliki sistem saraf."], answer: "Nereis memiliki parapodia dan segmentasi tubuh yang jelas." },
    { q: "Jika Anda menemukan kerangka kapur (testa) yang keras, tidak berlengan, dan memiliki banyak duri yang menonjol, kemungkinan besar hewan ini termasuk dalam Kelas:", options: ["Asteroidea", "Holothuroidea", "Echinoidea", "Cephalopoda"], answer: "Echinoidea" },
    { q: "Filum Avertebrata manakah yang secara evolusi paling primitif dan tidak memiliki simetri tubuh yang pasti (asimmetri)?", options: ["Cnidaria", "Porifera", "Mollusca", "Polychaeta"], answer: "Porifera" },
    { q: "Dalam evolusi, karakteristik Protostom (mulut berkembang dari blastopore) dapat ditemukan pada:", options: ["Echinodermata", "Urochordata", "Mollusca", "Seluruh jawaban di atas"], answer: "Mollusca" },
    { q: "Sel nematocyst (sel penyengat) berfungsi untuk pertahanan dan penangkapan mangsa. Nematocyst adalah ciri khas dari Filum:", options: ["Porifera", "Mollusca", "Cnidaria", "Polychaeta"], answer: "Cnidaria" },
    { q: "Sistem Pembuluh Air (Water Vascular System) menggunakan cairan yang hampir sama dengan air laut. Tekanan di dalamnya diatur oleh kontraksi organ kecil berbentuk bola di atas kaki tabung yang disebut:", options: ["Kaki tabung", "Ampula", "Madreporit", "Pediselaria"], answer: "Ampula" },
    { q: "Cangkang Mollusca (terutama Bivalvia dan Gastropoda) terdiri dari tiga lapisan. Lapisan terluar yang berfungsi sebagai perlindungan dari erosi dan asam disebut:", options: ["Lapisan prismatik", "Lapisan nakre (mutiara)", "Lapisan periostrakum", "Lapisan kalsium"], answer: "Lapisan periostrakum" },
    { q: "Proses Reproduksi Karang yang melepaskan telur dan sperma ke kolom air secara serentak disebut:", options: ["Brooding", "Fragmentasi", "Spawning", "Partenogenesis"], answer: "Spawning" },
    { q: "Organ pernapasan utama yang dikembangkan oleh Mollusca dan Polychaeta di lingkungan laut adalah:", options: ["Paru-paru buku", "Insang (ctenidia atau insang yang dimodifikasi)", "Trakea", "Difusi permukaan melalui klitelum"], answer: "Insang (ctenidia atau insang yang dimodifikasi)" },
    { q: "Mengapa karang batu (Karang Hermatifik) jarang ditemukan di kedalaman lebih dari 100 meter?", options: ["Karena tekanan air terlalu tinggi.", "Karena suhu air terlalu rendah.", "Karena tidak ada cukup cahaya untuk fotosintesis Zooxanthellae.", "Karena konsentrasi garam terlalu tinggi."], answer: "Karena tidak ada cukup cahaya untuk fotosintesis Zooxanthellae." },
    { q: "Fungsi utama dari struktur dermal branchiae (papula) pada Bintang Laut adalah:", options: ["Pergerakan cepat.", "Distribusi makanan.", "Pertukaran gas dan ekskresi.", "Pembentukan duri."], answer: "Pertukaran gas dan ekskresi." },
    { q: "Karakteristik paling primitif yang dimiliki oleh Bunga Karang (Porifera) dalam hal organisasi adalah:", options: ["Tidak adanya sistem pencernaan dan saraf yang terdefinisi.", "Memiliki simetri radial.", "Mampu mensekresikan $\\text{CaCO}_3$.", "Hanya hidup sebagai filter feeder."], answer: "Tidak adanya sistem pencernaan dan saraf yang terdefinisi." },
    { q: "Urochordata merupakan kelompok yang menarik karena mengawali garis keturunan Vertebrata. Kekerabatan ini paling jelas terlihat pada fase:", options: ["Dewasa yang sesil.", "Larva yang memiliki notokord dan ekor post-anal.", "Reproduksi aseksual.", "Kemampuan mengeluarkan tunik."], answer: "Larva yang memiliki notokord dan ekor post-anal." }
];

const quizContainer = document.getElementById('quiz-container');
const resultsSection = document.getElementById('results');
const scoreSpan = document.getElementById('score');
const percentageSpan = document.getElementById('percentage');

// Fungsi untuk me-render soal ke dalam HTML
function renderQuiz() {
    let html = '';
    questions.forEach((q, index) => {
        html += `
            <div class="question-block">
                <p class="question-title">${index + 1}. ${q.q}</p>
                <div class="options">
        `;
        q.options.forEach((option, optionIndex) => {
            const id = `q${index}-opt${optionIndex}`;
            html += `
                <label for="${id}" class="option-label">
                    <input type="radio" id="${id}" name="question${index}" value="${option}">
                    ${option}
                </label>
            `;
        });
        html += `
                </div>
            </div>
        `;
    });

    html += `<button id="submit-button" onclick="submitQuiz()">Submit Jawaban</button>`;
    quizContainer.innerHTML = html;
}

// Fungsi untuk memproses jawaban dan menghitung skor
function submitQuiz() {
    let score = 0;
    const totalQuestions = questions.length;

    questions.forEach((q, index) => {
        const questionName = `question${index}`;
        const selectedOption = document.querySelector(`input[name="${questionName}"]:checked`);
        
        // Ambil elemen blok soal untuk highlight
        const questionBlock = document.querySelector(`.question-block:nth-child(${index + 1})`);
        
        // Reset warna
        if (questionBlock) {
            questionBlock.style.backgroundColor = '#f9f9f9';
        }
        
        // Dapatkan semua label opsi untuk highlight
        const optionLabels = questionBlock.querySelectorAll('.option-label');
        optionLabels.forEach(label => {
            label.style.border = '1px solid #ddd'; // Reset border
            label.style.backgroundColor = '#f9f9f9'; // Reset background
        });

        // Cek jawaban
        if (selectedOption) {
            const userAnswer = selectedOption.value;
            const correctAnswer = q.answer;

            // Cari label opsi yang benar
            const correctLabel = Array.from(optionLabels).find(label => label.textContent.trim() === correctAnswer.trim());

            if (userAnswer.trim() === correctAnswer.trim()) {
                score++;
                if (questionBlock) questionBlock.style.backgroundColor = '#e8f5e9'; // Hijau muda untuk benar
                if (correctLabel) correctLabel.style.border = '2px solid #4caf50'; // Border hijau untuk jawaban benar
            } else {
                if (questionBlock) questionBlock.style.backgroundColor = '#ffebee'; // Merah muda untuk salah
                
                // Highlight jawaban user yang salah
                const userLabel = selectedOption.closest('.option-label');
                if (userLabel) userLabel.style.border = '2px solid #f44336'; // Border merah untuk jawaban salah user
                
                // Highlight jawaban benar
                if (correctLabel) correctLabel.style.backgroundColor = '#c8e6c9'; // Background hijau untuk menunjukkan yang benar
            }
        } else {
            // Jika tidak dijawab, highlight blok sebagai tidak dijawab dan tunjukkan jawaban benar
            const correctAnswer = q.answer;
            const correctLabel = Array.from(optionLabels).find(label => label.textContent.trim() === correctAnswer.trim());

            if (questionBlock) questionBlock.style.backgroundColor = '#fff3e0'; // Kuning muda untuk tidak dijawab
            if (correctLabel) correctLabel.style.backgroundColor = '#c8e6c9'; // Background hijau untuk menunjukkan yang benar
        }
    });

    // Hitung dan tampilkan hasil
    const percentage = (score / totalQuestions) * 100;
    scoreSpan.textContent = score;
    percentageSpan.textContent = percentage.toFixed(2) + '%';
    
    // Sembunyikan kuis, tampilkan hasil
    quizContainer.classList.add('hidden');
    resultsSection.classList.remove('hidden');

    // Scroll ke atas ke bagian hasil
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Inisialisasi kuis saat halaman dimuat
renderQuiz();