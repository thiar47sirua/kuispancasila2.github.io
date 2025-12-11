const quizData = [
    { question: "Bunyi sila pertama Pancasila adalah...", options: { A: "Kemanusiaan yang Adil dan Beradab", B: "Ketuhanan Yang Maha Esa", C: "Persatuan Indonesia", D: "Kerakyatan yang Dipimpin" }, answer: "B" },
    { question: "Simbol yang melambangkan sila 'Kemanusiaan yang Adil dan Beradab' adalah...", options: { A: "Bintang", B: "Rantai", C: "Pohon Beringin", D: "Kepala Banteng" }, answer: "B" },
    { question: "Contoh pengamalan sila ketiga Pancasila di lingkungan sekolah adalah...", options: { A: "Membagi tugas kelompok secara adil", B: "Beribadah sesuai agama masing-masing", C: "Mengikuti upacara bendera dengan khidmat", D: "Menjenguk teman yang sakit" }, answer: "C" },
    { question: "Kepala Banteng adalah simbol dari sila ke...", options: { A: "Kedua", B: "Ketiga", C: "Keempat", D: "Kelima" }, answer: "C" },
    { question: "Sila kelima Pancasila berbunyi...", options: { A: "Persatuan Indonesia", B: "Kerakyatan yang Dipimpin...", C: "Keadilan Sosial bagi Seluruh Rakyat Indonesia", D: "Ketuhanan Yang Maha Esa" }, answer: "C" },
    { question: "Nilai dasar yang terkandung dalam sila pertama adalah...", options: { A: "Kerja Sama", B: "Tanggung Jawab", C: "Religius", D: "Musyawarah" }, answer: "C" },
    { question: "Perilaku gotong royong menunjukkan pengamalan sila ke...", options: { A: "Tiga", B: "Empat", C: "Lima", D: "Dua" }, answer: "A" },
    { question: "Keputusan bersama yang dicapai melalui musyawarah adalah cerminan sila ke...", options: { A: "Kedua", B: "Keempat", C: "Kelima", D: "Pertama" }, answer: "B" },
    { question: "Tokoh yang dikenal sebagai perumus Pancasila adalah...", options: { A: "Moh. Hatta", B: "Soepomo", C: "Ir. Soekarno", D: "A.A. Maramis" }, answer: "C" },
    { question: "Pohon Beringin melambangkan sila ke...", options: { A: "Satu", B: "Dua", C: "Tiga", D: "Empat" }, answer: "C" },
    { question: "Sikap adil terhadap sesama tanpa membeda-bedakan adalah pengamalan sila ke...", options: { A: "Satu", B: "Dua", C: "Empat", D: "Lima" }, answer: "D" },
    { question: "Padi dan Kapas adalah simbol dari sila ke...", options: { A: "Satu", B: "Dua", C: "Empat", D: "Lima" }, answer: "D" },
    { question: "Lembaga tertinggi yang mengesahkan Pancasila sebagai Dasar Negara adalah...", options: { A: "BPUPKI", B: "PPKI", C: "KNIP", D: "MPR" }, answer: "B" },
    { question: "Kata 'Bhineka Tunggal Ika' memiliki arti...", options: { A: "Bersatu Kita Teguh", B: "Berbeda-beda tetapi Tetap Satu Jua", C: "Merdeka atau Mati", D: "Pangkal Kebaikan" }, answer: "B" },
    { question: "Lambang negara Indonesia adalah...", options: { A: "Bendera Merah Putih", B: "Burung Garuda", C: "Peta Indonesia", D: "Tugu Monas" }, answer: "B" },
    // Soal Tambahan (Total 20)
    { question: "Setiap warga negara wajib menghargai agama orang lain, ini pengamalan sila ke...", options: { A: "Satu", B: "Dua", C: "Tiga", D: "Empat" }, answer: "A" },
    { question: "Contoh sikap rela berkorban demi bangsa dan negara adalah pengamalan sila ke...", options: { A: "Satu", B: "Dua", C: "Tiga", D: "Lima" }, answer: "C" },
    { question: "Tidak memaksakan kehendak saat rapat adalah contoh penerapan sila ke...", options: { A: "Dua", B: "Tiga", C: "Empat", D: "Lima" }, answer: "C" },
    { question: "Memberikan bantuan kepada korban bencana alam adalah contoh pengamalan sila ke...", options: { A: "Satu dan Dua", B: "Dua dan Tiga", C: "Dua dan Lima", D: "Empat dan Lima" }, answer: "C" },
    { question: "Pencerminan sikap bangga menjadi bangsa Indonesia adalah pengamalan sila ke...", options: { A: "Satu", B: "Dua", C: "Tiga", D: "Empat" }, answer: "C" }
];

// Variabel Global
const TOTAL_QUESTIONS_PER_PLAYER = 10;
const TIME_LIMIT = 30; // DIUBAH MENJADI 30 DETIK

let playerState = {
    1: { score: 0, qCount: 0, currentQ: null, startTime: null, timerInterval: null, answered: false },
    2: { score: 0, qCount: 0, currentQ: null, startTime: null, timerInterval: null, answered: false }
};

let availableQuestions = [...quizData]; 

// Referensi Audio
const audioCorrect = document.getElementById('audio-correct');
const audioIncorrect = document.getElementById('audio-incorrect');

// --- Fungsi Audio ---
function playSound(type) {
    if (type === 'correct') {
        audioCorrect.currentTime = 0; // Reset jika sudah dimainkan
        audioCorrect.play();
    } else if (type === 'incorrect') {
        audioIncorrect.currentTime = 0; // Reset jika sudah dimainkan
        audioIncorrect.play();
    }
}

// --- Fungsi Utilitas ---

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function getUniqueRandomQuestion() {
    if (availableQuestions.length === 0) {
        return null; 
    }
    
    const randomIndex = Math.floor(Math.random() * availableQuestions.length);
    const question = availableQuestions[randomIndex];
    
    availableQuestions.splice(randomIndex, 1);
    
    return question;
}

// --- Fungsi Utama Game ---

function startGame() {
    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('quiz-area').classList.remove('hidden');
    document.getElementById('score-display-bar').classList.remove('hidden'); 

    // Reset State
    playerState = {
        1: { score: 0, qCount: 0, currentQ: null, startTime: null, timerInterval: null, answered: false },
        2: { score: 0, qCount: 0, currentQ: null, startTime: null, timerInterval: null, answered: false }
    };
    availableQuestions = [...quizData]; 
    shuffleArray(availableQuestions); 

    updateScoreBoard();
    loadNewQuestion(1);
    loadNewQuestion(2);
}

function loadNewQuestion(playerId) {
    if (playerState[playerId].qCount >= TOTAL_QUESTIONS_PER_PLAYER) {
        stopTimer(playerId);
        document.getElementById(`question-text-${playerId}`).textContent = "SELESAI!";
        document.getElementById(`feedback-${playerId}`).textContent = "";
        disableButtons(playerId);
        checkGameCompletion();
        return;
    }

    const currentQuestion = getUniqueRandomQuestion();
    if (!currentQuestion) {
        checkGameCompletion();
        return;
    }

    playerState[playerId].currentQ = currentQuestion;
    playerState[playerId].answered = false;
    
    // Reset Tampilan
    const qText = document.getElementById(`question-text-${playerId}`);
    const feedback = document.getElementById(`feedback-${playerId}`);
    feedback.textContent = "";
    feedback.className = 'feedback-text';

    // Tampilkan Soal
    qText.textContent = currentQuestion.question;
    document.getElementById(`opt${playerId}A`).textContent = `A. ${currentQuestion.options.A}`;
    document.getElementById(`opt${playerId}B`).textContent = `B. ${currentQuestion.options.B}`;
    document.getElementById(`opt${playerId}C`).textContent = `C. ${currentQuestion.options.C}`;
    document.getElementById(`opt${playerId}D`).textContent = `D. ${currentQuestion.options.D}`;
    
    enableButtons(playerId);
    startTimer(playerId);
}

function startTimer(playerId) {
    stopTimer(playerId); 
    playerState[playerId].startTime = Date.now();
    const timerBar = document.getElementById(`timer-bar-${playerId}`);
    const timerText = document.getElementById(`timer-text-${playerId}`);
    
    timerBar.style.width = '100%';
    timerText.textContent = `${TIME_LIMIT}s`;

    playerState[playerId].timerInterval = setInterval(() => {
        const elapsedTime = (Date.now() - playerState[playerId].startTime) / 1000;
        let timeLeft = TIME_LIMIT - elapsedTime;

        if (timeLeft <= 0) {
            stopTimer(playerId);
            timerBar.style.width = '0%';
            timerText.textContent = '0s';
            // Panggil checkAnswer dengan jawaban null (timeout)
            checkAnswer(playerId, null); 
        } else {
            timerText.textContent = `${Math.ceil(timeLeft)}s`;
            timerBar.style.width = `${(timeLeft / TIME_LIMIT) * 100}%`;
        }
    }, 100);
}

function stopTimer(playerId) {
    clearInterval(playerState[playerId].timerInterval);
    playerState[playerId].timerInterval = null;
}

function disableButtons(playerId) {
    document.querySelectorAll(`.player-${playerId}-col .option-btn`).forEach(btn => {
        btn.disabled = true;
        btn.style.backgroundColor = '#6c757d'; 
    });
}

function enableButtons(playerId) {
    document.querySelectorAll(`.player-${playerId}-col .option-btn`).forEach(btn => {
        btn.disabled = false;
        btn.style.backgroundColor = '#007bff';
    });
}

function checkAnswer(playerId, selectedOption) {
    if (playerState[playerId].answered) return;
    
    stopTimer(playerId);
    playerState[playerId].answered = true;
    disableButtons(playerId);

    const question = playerState[playerId].currentQ;
    const elapsedTime = (Date.now() - playerState[playerId].startTime) / 1000;
    const feedback = document.getElementById(`feedback-${playerId}`);

    playerState[playerId].qCount++;
    
    if (selectedOption && selectedOption === question.answer) {
        // Jawaban Benar!
        playSound('correct'); // Mainkan suara benar
        
        const baseScore = 150; 
        // Penalti diperlambat karena waktu lebih lama (misal 5 poin per detik)
        const speedPenalty = elapsedTime * 5; 
        let score = Math.max(20, baseScore - speedPenalty); 
        
        playerState[playerId].score += Math.round(score);

        feedback.textContent = `BENAR! +${Math.round(score)} Poin! (${elapsedTime.toFixed(1)}s)`;
        feedback.classList.add('correct');

        // Highlight Jawaban Benar
        const correctButton = document.getElementById(`opt${playerId}${question.answer}`);
        if (correctButton) correctButton.style.backgroundColor = 'green';
        
    } else {
        // Jawaban Salah atau Timeout
        playSound('incorrect'); // Mainkan suara salah
        
        const status = selectedOption ? 'SALAH' : 'TIMEOUT';
        
        // HANYA tampilkan pesan salah/timeout, TIDAK menampilkan jawaban yang benar.
        feedback.textContent = `${status}!`; 
        feedback.classList.add(selectedOption ? 'incorrect' : 'timeout');

        // Highlight Jawaban Yang Dipilih (jika ada)
        const selectedButton = document.getElementById(`opt${playerId}${selectedOption}`);
        if (selectedButton) selectedButton.style.backgroundColor = 'red';
        
        // TIDAK menampilkan jawaban yang benar!
    }

    updateScoreBoard();

    // Lanjut ke soal berikutnya setelah jeda 2 detik
    setTimeout(() => {
        // Hapus highlight warna
        document.querySelectorAll(`.player-${playerId}-col .option-btn`).forEach(btn => {
            btn.style.backgroundColor = '#007bff';
        });
        loadNewQuestion(playerId);
    }, 2000); 
}

function updateScoreBoard() {
    document.getElementById('score1').textContent = playerState[1].score;
    document.getElementById('score2').textContent = playerState[2].score;
    document.getElementById('q-count1').textContent = `${playerState[1].qCount} / ${TOTAL_QUESTIONS_PER_PLAYER}`;
    document.getElementById('q-count2').textContent = `${playerState[2].qCount} / ${TOTAL_QUESTIONS_PER_PLAYER}`;
}

function checkGameCompletion() {
    if (playerState[1].qCount >= TOTAL_QUESTIONS_PER_PLAYER && playerState[2].qCount >= TOTAL_QUESTIONS_PER_PLAYER) {
        endGame();
    }
}

function endGame() {
    document.getElementById('quiz-area').classList.add('hidden');
    document.getElementById('score-display-bar').classList.add('hidden'); 
    document.getElementById('result-screen').classList.remove('hidden');

    const score1 = playerState[1].score;
    const score2 = playerState[2].score;
    let message;

    if (score1 > score2) {
        message = `Pemenangnya adalah **Tim A** dengan total skor **${score1}**! Mengalahkan Tim B (${score2}).`;
    } else if (score2 > score1) {
        message = `Pemenangnya adalah **Tim B** dengan total skor **${score2}**! Mengalahkan Tim A (${score1}).`;
    } else {
        message = `Hasilnya **Seri**! Kedua Tim mendapat skor **${score1}**.`;
    }

    document.getElementById('winner-message').innerHTML = message;
}

function resetGame() {
    document.getElementById('result-screen').classList.add('hidden');
    document.getElementById('start-screen').classList.remove('hidden');
    document.getElementById('score-display-bar').classList.add('hidden'); 
    
    stopTimer(1);
    stopTimer(2);
    
    // Reset tampilan awal
    document.getElementById('question-text-1').textContent = "Tekan Mulai untuk melihat soal...";
    document.getElementById('question-text-2').textContent = "Tekan Mulai untuk melihat soal...";
    document.getElementById('timer-bar-1').style.width = '0%';
    document.getElementById('timer-bar-2').style.width = '0%';
    document.getElementById('timer-text-1').textContent = '30s'; // Update ke 30s
    document.getElementById('timer-text-2').textContent = '30s'; // Update ke 30s
}

disableButtons(1);
disableButtons(2);