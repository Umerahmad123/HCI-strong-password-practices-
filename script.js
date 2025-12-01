window.onload = () => showHome();

function showHome() {
    const tips = [
        "Use a unique password for every account.",
        "Enable Two-Factor Authentication (2FA) to block 99% of automated hacks.",
        "Never reuse passwords—one breach can affect all your accounts.",
        "Use a password manager to generate and store secure passwords.",
        "Avoid clicking suspicious links or email attachments."
    ];

    const tipOfDay = tips[Math.floor(Math.random() * tips.length)];

    const facts = [
        "Hackers can try billions of password combinations per second.",
        "80% of breaches involve weak or reused passwords.",
        "Long passphrases are exponentially harder to crack.",
        "Password managers reduce your risk by eliminating reuse.",
        "Phishing is the #1 method attackers use to steal passwords."
    ];

    let didYouKnowIndex = 0;

    document.getElementById("content").innerHTML = `

        <!-- HERO SECTION stays full width -->
        <div class="hero-banner fade">
            <h1>Protect Your Digital Life</h1>
            <p>Learn strong password habits with interactive tools and quick lessons.</p>
        </div>

        <!-- GRID LAYOUT FOR 1–4 -->
        <div class="home-grid">

            <!-- TIP OF THE DAY -->
            <div class="lesson-card fade">
                <h2>🔐 Tip of the Day</h2>
                <p>${tipOfDay}</p>
            </div>

            <!-- PASSWORD TESTER -->
            <div class="lesson-card fade">
                <h2>Password Strength Tester</h2>
                <input type="password" id="passTest" placeholder="Type a password..." oninput="checkStrength()">
                <div id="strength-meter"><div id="strength-bar"></div></div>
                <p id="strength-text"></p>
            </div>

            <!-- CYBERSECURITY FACTS -->
            <div class="lesson-card fade">
                <h2>Cybersecurity Facts</h2>
                <ul>
                    ${facts.map(f => `<li>${f}</li>`).join("")}
                </ul>
            </div>

            <!-- DID YOU KNOW -->
            <div class="lesson-card fade">
                <h2>💡 Did You Know?</h2>
                <p id="didYouKnowText">${facts[0]}</p>
            </div>
        </div>
    `;

    // Rotate the DID YOU KNOW text
    setInterval(() => {
        didYouKnowIndex = (didYouKnowIndex + 1) % facts.length;
        document.getElementById("didYouKnowText").textContent = facts[didYouKnowIndex];
    }, 4000);
}


function showLessons() {
    let html = `<h2 class="fade">Lessons</h2>`;
    lessons.forEach(l => {
        html += `
            <div class="lesson-card fade">
                <img src="${lessonIcons[l.id]}" class="lesson-icon">
                <h3 style="display:inline-block;">${l.title}</h3>
                <button class="next-btn" onclick="openLesson(${l.id})">Open Lesson</button>
            </div>
        `;
    });
    document.getElementById("content").innerHTML = html;
}


function openLesson(id) {
    const l = lessons[id - 1];
    document.getElementById("content").innerHTML = `
        <div class="lesson-card">
            <h2>${l.title}</h2>
            <p>${l.content}</p>
            <button class="quiz-btn" onclick="startQuiz(${id})">Start Quiz</button>
        </div>
    `;
}

function startQuiz(id) {
    const quizData = lessons[id - 1].quiz;
    showQuiz(id, 0, 0, quizData);
}

function showQuiz(lessonId, index, score, quizArr) {
    if (index >= quizArr.length) {
        quizFinished(lessonId, score, quizArr.length);
        return;
    }

    const q = quizArr[index];

    const modal = document.getElementById("quiz-modal");
    modal.classList.remove("hidden");
    modal.style.display = "flex";

    modal.innerHTML = `
        <div class="quiz-box">
            <h3>${q.q}</h3>
            ${q.choices.map((c, i) => `
                <button class="quiz-choice"
                    onclick="submitAnswer(${lessonId}, ${index}, ${score}, ${i})">
                    ${c}
                </button>
            `).join("")}
        </div>
    `;
}

function submitAnswer(lessonId, index, score, choice) {
    const q = lessons[lessonId - 1].quiz[index];

    let updatedScore = score;
    let feedback = "";

    if (choice === q.answer) {
        feedback = `<p class='correct'>Correct! ${q.explanation}</p>`;
        updatedScore++;
    } else {
        feedback = `<p class='wrong'>Incorrect. ${q.explanation}</p>`;
    }

    document.querySelector(".quiz-box").innerHTML += feedback;

    setTimeout(() => {
        showQuiz(lessonId, index + 1, updatedScore, lessons[lessonId - 1].quiz);
    }, 1300);
}

function quizFinished(lessonId, score, total) {
    // Close modal
    document.getElementById("quiz-modal").innerHTML = "";
    document.getElementById("quiz-modal").classList.add("hidden");

    // Save progress
    let progress = JSON.parse(localStorage.getItem("progress") || "{}");
    progress["lesson_" + lessonId] = score;
    localStorage.setItem("progress", JSON.stringify(progress));

    // Confetti animation
    startConfetti();

    // Inject result card
    document.getElementById("content").innerHTML = `
        <div class="lesson-card fade" id="score-card">
            <h3>🎉 Quiz complete!</h3>
            <div id="score-animation"></div>
            <p id="final-score-text"></p>
            <button class="next-btn" onclick="showLessons()">Back to Lessons</button>
        </div>
    `;

    // Animated score counter
    animateScore(score, total);

    // Set the final score once animation finishes
    setTimeout(() => {
        document.getElementById("final-score-text").textContent = 
            "Final Score: " + score + "/" + total;
    }, (score + 1) * 150);
}



function showDashboard() {
    let progress = JSON.parse(localStorage.getItem("progress") || "{}");

    let completed = Object.keys(progress).length;
    let total = lessons.length;

    let html = `<div class="dashboard-box fade"><h2>Dashboard</h2>`;

    lessons.forEach(l => {
        let s = progress["lesson_" + l.id];
        let percent = s !== undefined ? (s / 3) * 100 : 0;

        html += `
            <div style="display:flex; align-items:center; margin:15px 0;">
                <div class="progress-circle">
                    <div class="progress-fill" style="clip-path: inset(${100 - percent}% 0 0 0);"></div>
                    <div class="progress-text">${Math.round(percent)}%</div>
                </div>
                <p>&nbsp;&nbsp;&nbsp;Lesson ${l.id}: ${s !== undefined ? s + "/3 correct" : "Not completed"}</p>
            </div>
        `;
    });

    if (completed === total) {
        html += `
            <div id="certificate-box">
                <h3>🎉 All Lessons Complete!</h3>
                <p>You can now download your certificate.</p>
                <button class="cert-btn" onclick="generateCertificate()">Download Certificate</button>
            </div>
        `;
    }

    html += `</div>`;
    document.getElementById("content").innerHTML = html;
}


function generateCertificate() {
    const user = prompt("Enter your name for the certificate:");

    if (!user) return;

    const certificate = `
        Certificate of Completion

        This certificate is awarded to:

            ${user}

        For successfully completing the:
        "Strong Password Practices Interactive Course"

        Date: ${new Date().toLocaleDateString()}
    `;

    const blob = new Blob([certificate], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "Strong_Password_Certificate.txt";
    link.click();
}

function startConfetti() {
    for (let i = 0; i < 40; i++) {
        const div = document.createElement("div");
        div.classList.add("confetti");
        document.body.appendChild(div);

        div.style.left = Math.random() * 100 + "vw";
        div.style.backgroundColor = `hsl(${Math.random() * 360}, 80%, 60%)`;
        div.style.animationDelay = Math.random() * 0.2 + "s";

        setTimeout(() => div.remove(), 3000);
    }
}



function animateScore(finalScore, total) {
    let box = document.getElementById("score-animation");
    let current = 0;

    let timer = setInterval(() => {
        current++;
        box.textContent = `Score: ${current}/${total}`;
        if (current >= finalScore) clearInterval(timer);
    }, 150);
}


function checkStrength() {
    const pass = document.getElementById("passTest").value;
    const bar = document.getElementById("strength-bar");
    const text = document.getElementById("strength-text");

    let score = 0;

    if (pass.length > 6) score++;
    if (pass.length > 10) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[\W_]/.test(pass)) score++;

    let width = (score / 5) * 100;
    bar.style.width = width + "%";

    if (score <= 1) {
        bar.style.background = "red";
        text.textContent = "Very Weak";
    } else if (score == 2) {
        bar.style.background = "orange";
        text.textContent = "Weak";
    } else if (score == 3) {
        bar.style.background = "gold";
        text.textContent = "Medium";
    } else if (score == 4) {
        bar.style.background = "lightgreen";
        text.textContent = "Strong";
    } else {
        bar.style.background = "green";
        text.textContent = "Very Strong";
    }
}

/* ----------------------------------------
   NEW: GAME PAGE (DEDICATED SCREEN)
---------------------------------------- */
function showGame() {
    document.getElementById("content").innerHTML = `
        <div class="game-container fade">
            <div class="hacker-bg"></div>
            <div class="game-inner">
                <h2>🔓 Crack-the-Password Simulator</h2>

                <input 
                    type="text" 
                    id="crackInput" 
                    placeholder="Enter a password to test..." 
                    class="crack-input"
                />

                <button class="gen-btn" onclick="generateStrongPassword()">
                    🔧 Generate Strong Password
                </button>

                <div id="crackProgress" class="crack-progress">Waiting for input...</div>
                <div id="crackTime" class="crack-time"></div>
                <div id="crackAdvice" class="crack-advice"></div>
            </div>
        </div>
    `;

    document.getElementById("crackInput").addEventListener("input", crackPassword);
}

/* FAKE CRACKING ANIMATION */
function fakeCrackingAnimation(textElement, callback) {
    const frames = [
        "Cracking…",
        "Cracking… █░░░░░ 10%",
        "Cracking… ██░░░░ 25%",
        "Cracking… ████░░ 50%",
        "Cracking… █████░ 80%",
        "Cracking… ██████ 100%"
    ];

    let i = 0;
    const interval = setInterval(() => {
        textElement.textContent = frames[i];
        i++;
        if (i >= frames.length) {
            clearInterval(interval);
            callback();
        }
    }, 180);
}

/* ENTROPY ENGINE */
function entropyEstimate(password) {
    let charset = 0;

    if (/[a-z]/.test(password)) charset += 26;
    if (/[A-Z]/.test(password)) charset += 26;
    if (/[0-9]/.test(password)) charset += 10;
    if (/[^A-Za-z0-9]/.test(password)) charset += 33;

    const entropy = Math.log2(Math.pow(charset, password.length));
    return entropy;
}

function entropyToCrackTime(entropy) {
    const guesses = Math.pow(2, entropy);
    const perSecond = 1e10; // 10 billion guesses/sec

    const seconds = guesses / perSecond;

    if (seconds < 1) return "Instantly";
    if (seconds < 60) return "A few seconds";
    if (seconds < 3600) return "Minutes";
    if (seconds < 86400) return "Hours";
    if (seconds < 2592000) return "Days";
    if (seconds < 31536000) return "Months";
    if (seconds < 31536000 * 100) return "Years";
    return "Centuries+";
}

/* MAIN GAME LOGIC */
function crackPassword() {
    const pwd = document.getElementById("crackInput").value;
    const progress = document.getElementById("crackProgress");
    const crackTime = document.getElementById("crackTime");
    const advice = document.getElementById("crackAdvice");

    if (pwd.length === 0) {
        progress.textContent = "Waiting for input...";
        crackTime.textContent = "";
        advice.textContent = "";
        return;
    }

    progress.textContent = "Starting cracking attempt…";
    crackTime.textContent = "";
    advice.textContent = "";

    fakeCrackingAnimation(progress, () => {
        const entropy = entropyEstimate(pwd);
        const time = entropyToCrackTime(entropy);

        crackTime.textContent = "Estimated crack time: " + time;

        if (entropy < 40) {
            advice.innerHTML = "<b>Weak:</b> Add more length, numbers, and symbols.";
        } else if (entropy < 60) {
            advice.innerHTML = "<b>Medium:</b> Good start! Try making it longer.";
        } else {
            advice.innerHTML = "<b>Strong:</b> This password has high entropy!";
        }
    });
}

/* STRONG PASSWORD GENERATOR */
function generateStrongPassword() {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=";
    let pass = "";
    for (let i = 0; i < 16; i++) {
        pass += chars[Math.floor(Math.random() * chars.length)];
    }
    document.getElementById("crackInput").value = pass;
    crackPassword();
}



