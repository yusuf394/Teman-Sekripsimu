// Pomodoro Timer Functionality
let timerInterval = null;
let timeLeft = 25 * 60; // 25 minutes in seconds
let isRunning = false;
let isBreak = false;
let focusTime = 25;
let breakTime = 5;

const timerMinutes = document.getElementById('timer-minutes');
const timerSeconds = document.getElementById('timer-seconds');
const timerStatus = document.getElementById('timer-status');
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');
const focusTimeInput = document.getElementById('focus-time');
const breakTimeInput = document.getElementById('break-time');

// Update timer display
function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerMinutes.textContent = minutes.toString().padStart(2, '0');
    timerSeconds.textContent = seconds.toString().padStart(2, '0');
}

// Start timer
function startTimer() {
    if (!isRunning) {
        isRunning = true;
        timerInterval = setInterval(() => {
            if (timeLeft > 0) {
                timeLeft--;
                updateTimerDisplay();
            } else {
                clearInterval(timerInterval);
                isRunning = false;
                
                // Switch between focus and break
                if (!isBreak) {
                    isBreak = true;
                    timeLeft = breakTime * 60;
                    timerStatus.textContent = 'Waktu istirahat! Ambil napas sejenak.';
                    alert('Waktu fokus selesai! Sekarang waktu istirahat.');
                } else {
                    isBreak = false;
                    timeLeft = focusTime * 60;
                    timerStatus.textContent = 'Waktu istirahat selesai! Siap fokus lagi?';
                    alert('Waktu istirahat selesai! Siap untuk sesi fokus berikutnya?');
                }
                updateTimerDisplay();
            }
        }, 1000);
        
        timerStatus.textContent = isBreak ? 'Sedang istirahat...' : 'Sedang fokus, tetap semangat!';
        startBtn.textContent = 'Berjalan...';
    }
}

// Pause timer
function pauseTimer() {
    if (isRunning) {
        clearInterval(timerInterval);
        isRunning = false;
        timerStatus.textContent = 'Timer dijeda';
        startBtn.textContent = 'Lanjutkan';
    }
}

// Reset timer
function resetTimer() {
    clearInterval(timerInterval);
    isRunning = false;
    isBreak = false;
    focusTime = parseInt(focusTimeInput.value) || 25;
    breakTime = parseInt(breakTimeInput.value) || 5;
    timeLeft = focusTime * 60;
    updateTimerDisplay();
    timerStatus.textContent = 'Siap untuk fokus?';
    startBtn.textContent = 'Mulai';
}

// Event listeners for Pomodoro
startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);

focusTimeInput.addEventListener('change', () => {
    if (!isRunning && !isBreak) {
        focusTime = parseInt(focusTimeInput.value) || 25;
        timeLeft = focusTime * 60;
        updateTimerDisplay();
    }
});

breakTimeInput.addEventListener('change', () => {
    breakTime = parseInt(breakTimeInput.value) || 5;
});

// Initialize timer display
updateTimerDisplay();

// Checklist Functionality
const checklist = document.getElementById('checklist');
const newItemInput = document.getElementById('new-item');
const addBtn = document.getElementById('add-btn');
const clearBtn = document.getElementById('clear-btn');

// Load checklist from localStorage
function loadChecklist() {
    const savedItems = localStorage.getItem('skripsiChecklist');
    if (savedItems) {
        const items = JSON.parse(savedItems);
        items.forEach(item => {
            addChecklistItem(item.text, item.completed);
        });
    }
}

// Save checklist to localStorage
function saveChecklist() {
    const items = [];
    checklist.querySelectorAll('.checklist-item').forEach(item => {
        const text = item.querySelector('label').textContent;
        const completed = item.classList.contains('completed');
        items.push({ text, completed });
    });
    localStorage.setItem('skripsiChecklist', JSON.stringify(items));
}

// Add new checklist item
function addChecklistItem(text, completed = false) {
    if (!text.trim()) return;
    
    const li = document.createElement('li');
    li.className = 'checklist-item' + (completed ? ' completed' : '');
    
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = completed;
    checkbox.addEventListener('change', () => {
        li.classList.toggle('completed', checkbox.checked);
        saveChecklist();
    });
    
    const label = document.createElement('label');
    label.textContent = text;
    label.addEventListener('click', () => {
        checkbox.checked = !checkbox.checked;
        li.classList.toggle('completed', checkbox.checked);
        saveChecklist();
    });
    
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Hapus';
    deleteBtn.addEventListener('click', () => {
        li.remove();
        saveChecklist();
    });
    
    li.appendChild(checkbox);
    li.appendChild(label);
    li.appendChild(deleteBtn);
    checklist.appendChild(li);
}

// Add item button
addBtn.addEventListener('click', () => {
    const text = newItemInput.value.trim();
    if (text) {
        addChecklistItem(text);
        newItemInput.value = '';
        saveChecklist();
    }
});

// Enter key to add item
newItemInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addBtn.click();
    }
});

// Clear all items
clearBtn.addEventListener('click', () => {
    if (confirm('Yakin ingin menghapus semua item?')) {
        checklist.innerHTML = '';
        saveChecklist();
    }
});

// Load checklist on page load
loadChecklist();

// Quotes Functionality
const quotes = [
    "Setiap langkah kecil yang kamu ambil hari ini membawamu lebih dekat ke tujuanmu. Semangat!",
    "Skripsi bukan tentang kesempurnaan, tapi tentang kemajuan. Teruslah bergerak maju!",
    "Hari ini adalah kesempatan baru untuk membuat kemajuan. Percayalah pada dirimu sendiri!",
    "Setiap halaman yang kamu tulis adalah kemenangan kecil. Kamu lebih kuat dari yang kamu pikirkan!",
    "Jangan menyerah sekarang. Kamu sudah datang sejauh ini, dan kamu bisa menyelesaikannya!",
    "Fokus pada satu tugas pada satu waktu. Kamu tidak perlu menyelesaikan semuanya hari ini.",
    "Ingat, setiap ahli pernah menjadi pemula. Kamu sedang dalam proses menjadi yang terbaik!",
    "Hari ini mungkin terasa berat, tapi besok kamu akan bersyukur karena tidak menyerah hari ini.",
    "Skripsi adalah perjalanan, bukan tujuan. Nikmati prosesnya dan belajar dari setiap langkah.",
    "Kamu memiliki semua yang dibutuhkan untuk menyelesaikan skripsi ini. Percayalah pada kemampuanmu!",
    "Setiap revisi membuat skripsimu lebih baik. Jangan takut dengan feedback, itu adalah hadiah!",
    "Waktu terbaik untuk memulai adalah kemarin. Waktu terbaik kedua adalah sekarang. Mulai sekarang!",
    "Konsistensi mengalahkan kesempurnaan. Lebih baik menulis sedikit setiap hari daripada menunggu inspirasi.",
    "Kamu tidak perlu melihat seluruh tangga, cukup naik satu anak tangga pada satu waktu.",
    "Hari ini adalah hari yang sempurna untuk membuat kemajuan. Mulai dengan langkah kecil!",
    "Setiap kali kamu merasa lelah, ingatlah mengapa kamu memulai. Tujuanmu menunggu di ujung perjalanan ini.",
    "Skripsi adalah bukti bahwa kamu bisa menyelesaikan sesuatu yang sulit. Kamu lebih kuat dari yang kamu tahu!",
    "Jangan bandingkan perjalananmu dengan orang lain. Setiap orang memiliki timeline sendiri.",
    "Kamu tidak perlu sempurna untuk memulai, tapi kamu perlu memulai untuk menjadi lebih baik.",
    "Setiap kata yang kamu tulis adalah investasi untuk masa depanmu. Teruslah menulis!"
];

const quoteText = document.getElementById('quote-text');
const newQuoteBtn = document.getElementById('new-quote-btn');
let currentQuoteIndex = -1;

// Get random quote
function getRandomQuote() {
    let newIndex;
    do {
        newIndex = Math.floor(Math.random() * quotes.length);
    } while (newIndex === currentQuoteIndex && quotes.length > 1);
    
    currentQuoteIndex = newIndex;
    return quotes[currentQuoteIndex];
}

// Display quote
function displayQuote() {
    quoteText.textContent = getRandomQuote();
}

// New quote button
newQuoteBtn.addEventListener('click', displayQuote);

// Display initial quote
displayQuote();

