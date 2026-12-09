// ==========================================
// MATRIX CALCULATOR - LOGIKA INTERAKSI
// ==========================================

// Data soal latihan interaktif (Ordo 2x2 dan 3x3)
const soalLatihan = [
    {
        id: 1,
        ordo: 2,
        pertanyaan: "1. Hitunglah determinan dari matriks $A = \begin{bmatrix} 4 & 2 \\ 3 & 5 \end{bmatrix}$:",
        jawaban: 14,
        pembahasan: "Gunakan rumus $\det(A) = ad - bc$.<br>$\det(A) = (4 \times 5) - (2 \times 3) = 20 - 6 = \mathbf{14}$."
    },
    {
        id: 2,
        ordo: 2,
        pertanyaan: "2. Tentukan nilai determinan dari matriks $B = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$:",
        jawaban: -2,
        pembahasan: "Gunakan rumus $\det(B) = ad - bc$.<br>$\det(B) = (1 \times 4) - (2 \times 3) = 4 - 6 = \mathbf{-2}$."
    },
    {
        id: 3,
        ordo: 3,
        pertanyaan: "3. Hitunglah determinan dari matriks $C = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 3 \end{bmatrix}$:",
        jawaban: 6,
        pembahasan: "Gunakan ekspansi baris pertama:<br>$\det(C) = 1(2 \cdot 3 - 0 \cdot 0) - 0(0 \cdot 3 - 0 \cdot 0) + 0(0 \cdot 0 - 2 \cdot 0) = 1(6) - 0 + 0 = \mathbf{6}$."
    },
    {
        id: 4,
        ordo: 3,
        pertanyaan: "4. Hitunglah determinan dari matriks $D = \begin{bmatrix} 1 & 2 & 3 \\ 0 & 1 & 4 \\ 5 & 6 & 0 \end{bmatrix}$:",
        jawaban: 1,
        pembahasan: "Gunakan ekspansi baris pertama:<br>$\det(D) = 1(1 \cdot 0 - 4 \cdot 6) - 2(0 \cdot 0 - 4 \cdot 5) + 3(0 \cdot 6 - 1 \cdot 5)$<br>$= 1(-24) - 2(-20) + 3(-5) = -24 + 40 - 15 = \mathbf{1}$."
    }
];

// Elemen DOM
const ordoSelect = document.getElementById("ordo-select");
const matrixGrid = document.getElementById("matrix-grid");
const btnHitung = document.getElementById("btn-hitung");
const btnReset = document.getElementById("btn-reset");
const errorMessage = document.getElementById("error-message");
const resultPanel = document.getElementById("result-panel");
const stepOutput = document.getElementById("step-output");

const quizContainer = document.getElementById("quiz-container");
const btnPeriksa = document.getElementById("btn-periksa");
const btnResetLatihan = document.getElementById("btn-reset-latihan");
const quizSummary = document.getElementById("quiz-summary");

// ==========================================
// 1. FUNGSI INPUT & RENDER MATRIKS
// ==========================================
function renderInputMatriks(ordo) {
    matrixGrid.innerHTML = "";
    matrixGrid.className = `matrix-grid grid-${ordo}`;

    const labelHuruf2 = ["a", "b", "c", "d"];
    const labelHuruf3 = ["a", "b", "c", "d", "e", "f", "g", "h", "i"];
    const labels = ordo === 2 ? labelHuruf2 : labelHuruf3;

    for (let i = 0; i < ordo * ordo; i++) {
        const input = document.createElement("input");
        input.type = "text";
        input.inputMode = "decimal";
        input.className = "matrix-cell";
        input.placeholder = labels[i];
        input.setAttribute("aria-label", `Elemen ${labels[i]}`);
        input.dataset.index = i;

        // Hapus status error saat pengguna mengetik ulang
        input.addEventListener("input", () => {
            input.classList.remove("invalid");
        });

        matrixGrid.appendChild(input);
    }
}

// ==========================================
// 2. FUNGSI VALIDASI INPUT
// ==========================================
function ambilDanValidasiInput(ordo) {
    const inputs = matrixGrid.querySelectorAll(".matrix-cell");
    const nilaiMatriks = [];
    let valid = true;
    let pesanError = "";

    inputs.forEach((input) => {
        // Mendukung koma atau titik sebagai pemisah desimal
        const rawVal = input.value.trim().replace(",", ".");
        if (rawVal === "") {
            input.classList.add("invalid");
            valid = false;
            pesanError = "Semua elemen matriks harus diisi sebelum menghitung determinan.";
        } else if (isNaN(Number(rawVal))) {
            input.classList.add("invalid");
            valid = false;
            pesanError = "Input tidak valid! Pastikan seluruh elemen hanya berisi angka (bilangan bulat atau desimal).";
        } else {
            input.classList.remove("invalid");
            nilaiMatriks.push(Number(rawVal));
        }
    });

    if (!valid) {
        return { valid: false, pesan: pesanError, data: null };
    }

    // Ubah array 1D menjadi matriks 2D
    const matriks2D = [];
    for (let r = 0; r < ordo; r++) {
        matriks2D.push(nilaiMatriks.slice(r * ordo, (r + 1) * ordo));
    }

    return { valid: true, pesan: "", data: matriks2D };
}

// ==========================================
// 3. FUNGSI PERHITUNGAN ORDO 2x2
// ==========================================
function hitungDeterminan2x2(m) {
    const a = m[0][0], b = m[0][1];
    const c = m[1][0], d = m[1][1];

    const kaliAD = roundAngka(a * d);
    const kaliBC = roundAngka(b * c);
    const hasil = roundAngka(kaliAD - kaliBC);

    return {
        ordo: 2,
        matriks: m,
        elemen: { a, b, c, d },
        kaliAD,
        kaliBC,
        hasil
    };
}

// ==========================================
// 4. FUNGSI PERHITUNGAN ORDO 3x3
// ==========================================
function hitungDeterminan3x3(m) {
    const [a, b, c] = m[0];
    const [d, e, f] = m[1];
    const [g, h, i] = m[2];

    // Perkalian dalam kurung minor
    const ei = roundAngka(e * i);
    const fh = roundAngka(f * h);
    const minor1 = roundAngka(ei - fh);

    const di = roundAngka(d * i);
    const fg = roundAngka(f * g);
    const minor2 = roundAngka(di - fg);

    const dh = roundAngka(d * h);
    const eg = roundAngka(e * g);
    const minor3 = roundAngka(dh - eg);

    // Perkalian dengan elemen baris pertama (memperhatikan tanda + - +)
    const suku1 = roundAngka(a * minor1);
    const suku2 = roundAngka(b * minor2); // akan dikurangkan: - b(minor2)
    const suku3 = roundAngka(c * minor3);

    const hasil = roundAngka(suku1 - suku2 + suku3);

    return {
        ordo: 3,
        matriks: m,
        elemen: { a, b, c, d, e, f, g, h, i },
        minor1, minor2, minor3,
        ei, fh, di, fg, dh, eg,
        suku1, suku2, suku3,
        hasil
    };
}

// Helper untuk menghindari galat floating point JavaScript (misal 0.1 + 0.2)
function roundAngka(num) {
    const rounded = Math.round((num + Number.EPSILON) * 1000000) / 1000000;
    return Object.is(rounded, -0) ? 0 : rounded;
}

// Helper format angka negatif dalam kurung saat substitusi
function fmt(num) {
    return num < 0 ? `(${num})` : `${num}`;
}

// ==========================================
// 5. FUNGSI TAMPILAN LANGKAH PENYELESAIAN
// ==========================================
function tampilkanLangkah(detail) {
    const m = detail.matriks;
    let html = "";

    // 1. Matriks yang dimasukkan & 2. Ordo matriks
    const latexMatriks = m.map(baris => baris.join(" & ")).join(" \\ ");
    html += `
        <div class="step-item">
            <span class="step-title">1. Matriks yang Dimasukkan & Ordo</span>
            <p>Ordo matriks: <strong>${detail.ordo} × ${detail.ordo}</strong></p>
            <p>$$A = \begin{bmatrix} ${latexMatriks} \end{bmatrix}$$</p>
        </div>
    `;

    if (detail.ordo === 2) {
        const { a, b, c, d } = detail.elemen;
        html += `
            <div class="step-item">
                <span class="step-title">2. Rumus yang Digunakan</span>
                <p>$$\det(A) = ad - bc$$</p>
            </div>
            <div class="step-item">
                <span class="step-title">3. Substitusi Nilai ke dalam Rumus</span>
                <p>$$\det(A) = (${fmt(a)} \times ${fmt(d)}) - (${fmt(b)} \times ${fmt(c)})$$</p>
            </div>
            <div class="step-item">
                <span class="step-title">4. Langkah Operasi Hitung</span>
                <p>• Hasil perkalian diagonal utama ($a \times d$): $${fmt(a)} \times ${fmt(d)} = ${detail.kaliAD}$</p>
                <p>• Hasil perkalian diagonal samping ($b \times c$): $${fmt(b)} \times ${fmt(c)} = ${detail.kaliBC}$</p>
                <p>• Pengurangan kedua hasil: $${detail.kaliAD} - ${fmt(detail.kaliBC)} = ${detail.hasil}$</p>
            </div>
        `;
    } else {
        const { a, b, c, d, e, f, g, h, i } = detail.elemen;
        const tandaSuku2 = detail.suku2 < 0 ? `+ ${Math.abs(detail.suku2)}` : `- ${detail.suku2}`;
        const tandaSuku3 = detail.suku3 < 0 ? `- ${Math.abs(detail.suku3)}` : `+ ${detail.suku3}`;

        html += `
            <div class="step-item">
                <span class="step-title">2. Rumus yang Digunakan (Ekspansi Kofaktor Baris Pertama)</span>
                <p>$$\det(A) = a(ei - fh) - b(di - fg) + c(dh - eg)$$</p>
            </div>
            <div class="step-item">
                <span class="step-title">3. Substitusi Nilai ke dalam Rumus</span>
                <p>$$\det(A) = ${fmt(a)}(${fmt(e)}\cdot${fmt(i)} - ${fmt(f)}\cdot${fmt(h)}) - ${fmt(b)}(${fmt(d)}\cdot${fmt(i)} - ${fmt(f)}\cdot${fmt(g)}) + ${fmt(c)}(${fmt(d)}\cdot${fmt(h)} - ${fmt(e)}\cdot${fmt(g)})$$</p>
            </div>
            <div class="step-item">
                <span class="step-title">4. Langkah Operasi Hitung</span>
                <p>• Hitung perkalian dalam masing-masing minor:</p>
                <p>$$\det(A) = ${fmt(a)}(${detail.ei} - ${fmt(detail.fh)}) - ${fmt(b)}(${detail.di} - ${fmt(detail.fg)}) + ${fmt(c)}(${detail.dh} - ${fmt(detail.eg)})$$</p>
                <p>• Hitung selisih dalam kurung:</p>
                <p>$$\det(A) = ${fmt(a)}(${detail.minor1}) - ${fmt(b)}(${detail.minor2}) + ${fmt(c)}(${detail.minor3})$$</p>
                <p>• Kalikan dengan elemen baris pertama dan jumlahkan secara berurutan:</p>
                <p>$$\det(A) = ${detail.suku1} ${tandaSuku2} ${tandaSuku3} = ${detail.hasil}$$</p>
            </div>
        `;
    }

    // 5. Hasil akhir determinan
    html += `
        <div class="final-answer-box">
            Hasil Akhir: det(A) = ${detail.hasil}
        </div>
    `;

    stepOutput.innerHTML = html;
    resultPanel.classList.remove("hidden");

    if (window.MathJax && window.MathJax.typesetPromise) {
        window.MathJax.typesetPromise([stepOutput]);
    }
}

// ==========================================
// 6. LOGIKA LATIHAN SOAL
// ==========================================
function renderLatihan() {
    quizContainer.innerHTML = "";
    quizSummary.classList.add("hidden");

    soalLatihan.forEach((soal) => {
        const div = document.createElement("div");
        div.className = "quiz-item";
        div.innerHTML = `
            <div class="quiz-question">${soal.pertanyaan}</div>
            <div class="quiz-input-group">
                <label for="jawaban-${soal.id}">Jawaban det = </label>
                <input type="text" inputmode="decimal" id="jawaban-${soal.id}" class="quiz-input" placeholder="Masukkan angka">
            </div>
            <div id="feedback-${soal.id}" class="quiz-feedback hidden"></div>
        `;
        quizContainer.appendChild(div);
    });

    if (window.MathJax && window.MathJax.typesetPromise) {
        window.MathJax.typesetPromise([quizContainer]);
    }
}

function periksaLatihan() {
    let jumlahBenar = 0;

    soalLatihan.forEach((soal) => {
        const inputEl = document.getElementById(`jawaban-${soal.id}`);
        const feedbackEl = document.getElementById(`feedback-${soal.id}`);
        const rawVal = inputEl.value.trim().replace(",", ".");

        feedbackEl.classList.remove("hidden", "feedback-correct", "feedback-wrong");

        if (rawVal === "" || isNaN(Number(rawVal))) {
            feedbackEl.classList.add("feedback-wrong");
            feedbackEl.innerHTML = `
                <strong>Belum dijawab atau input tidak valid.</strong> Silakan masukkan angka yang valid.
                <div class="quiz-explanation"><strong>Pembahasan:</strong><br>${soal.pembahasan}</div>
            `;
        } else {
            const userAns = roundAngka(Number(rawVal));
            if (userAns === soal.jawaban) {
                jumlahBenar++;
                feedbackEl.classList.add("feedback-correct");
                feedbackEl.innerHTML = `
                    <strong>Benar!</strong> Jawabanmu tepat (${soal.jawaban}).
                    <div class="quiz-explanation"><strong>Pembahasan:</strong><br>${soal.pembahasan}</div>
                `;
            } else {
                feedbackEl.classList.add("feedback-wrong");
                feedbackEl.innerHTML = `
                    <strong>Belum tepat.</strong> Jawabanmu: ${userAns}, sedangkan jawaban yang benar adalah <strong>${soal.jawaban}</strong>.
                    <div class="quiz-explanation"><strong>Pembahasan:</strong><br>${soal.pembahasan}</div>
                `;
            }
        }
    });

    quizSummary.textContent = `Hasil Latihan: Kamu menjawab benar ${jumlahBenar} dari ${soalLatihan.length} soal. Periksa pembahasan di atas untuk memahami setiap langkahnya.`;
    quizSummary.classList.remove("hidden");

    if (window.MathJax && window.MathJax.typesetPromise) {
        window.MathJax.typesetPromise([quizContainer]);
    }
}

// ==========================================
// 7. EVENT LISTENERS & INISIALISASI
// ==========================================
ordoSelect.addEventListener("change", () => {
    const ordo = Number(ordoSelect.value);
    errorMessage.classList.add("hidden");
    resultPanel.classList.add("hidden");
    renderInputMatriks(ordo);
});

btnHitung.addEventListener("click", () => {
    const ordo = Number(ordoSelect.value);
    if (ordo !== 2 && ordo !== 3) {
        errorMessage.textContent = "Ordo matriks belum didukung. Pilih ordo 2 × 2 atau 3 × 3.";
        errorMessage.classList.remove("hidden");
        return;
    }

    const hasilValidasi = ambilDanValidasiInput(ordo);
    if (!hasilValidasi.valid) {
        errorMessage.textContent = hasilValidasi.pesan;
        errorMessage.classList.remove("hidden");
        resultPanel.classList.add("hidden");
        return;
    }

    errorMessage.classList.add("hidden");
    const detailHasil = ordo === 2
        ? hitungDeterminan2x2(hasilValidasi.data)
        : hitungDeterminan3x3(hasilValidasi.data);

    tampilkanLangkah(detailHasil);
});

btnReset.addEventListener("click", () => {
    const ordo = Number(ordoSelect.value);
    errorMessage.classList.add("hidden");
    resultPanel.classList.add("hidden");
    stepOutput.innerHTML = "";
    renderInputMatriks(ordo);
});

btnPeriksa.addEventListener("click", periksaLatihan);
btnResetLatihan.addEventListener("click", renderLatihan);

// Jalankan saat halaman dimuat
document.addEventListener("DOMContentLoaded", () => {
    renderInputMatriks(2);
    renderLatihan();
});
