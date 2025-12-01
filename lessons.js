const lessonIcons = {
    1: "https://cdn-icons-png.flaticon.com/512/2889/2889676.png",
    2: "https://cdn-icons-png.flaticon.com/512/1828/1828884.png",
    3: "https://cdn-icons-png.flaticon.com/512/3064/3064197.png",
    4: "https://cdn-icons-png.flaticon.com/512/891/891399.png",
    5: "https://cdn-icons-png.flaticon.com/512/860/860760.png",
    6: "https://cdn-icons-png.flaticon.com/512/942/942748.png",
    7: "https://cdn-icons-png.flaticon.com/512/1040/1040234.png",
    8: "https://cdn-icons-png.flaticon.com/512/1828/1828911.png",
    9: "https://cdn-icons-png.flaticon.com/512/1048/1048949.png",
    10: "https://cdn-icons-png.flaticon.com/512/190/190411.png"
};


const lessons = [
    {
        id: 1,
        title: "Why Strong Passwords Matter",
        content: `
            Weak passwords are the number one reason accounts get hacked. 
            Attackers today use powerful tools that try millions of combinations per second.
            <br><br>
            <b>Common attacks include:</b><br>
            • <b>Brute force</b> – bots try passwords until they find the right one.<br>
            • <b>Password spraying</b> – testing very common passwords like "password123".<br>
            • <b>Credential stuffing</b> – using leaked passwords from hacked websites to break into your accounts.<br><br>
            A strong password protects your email, bank accounts, and personal data from attackers.
        `,
        quiz: [
            { q: "Is 'password123' strong?", choices: ["Yes", "No"], answer: 1, explanation: "It’s extremely common and predictable." },
            { q: "What is credential stuffing?", choices: ["Reusing leaked passwords", "Using a password manager"], answer: 0, explanation: "Attackers test leaked passwords on multiple sites." },
            { q: "Which is safer?", choices: ["Unique passwords per site", "Same password everywhere"], answer: 0, explanation: "Reusing passwords is extremely dangerous." }
        ]
    },

    {
        id: 2,
        title: "Passphrases vs Passwords",
        content: `
            A passphrase is a long password made of several random words. 
            It’s easier to remember and much harder for attackers to crack.
            <br><br>
            <b>Example:</b> “correct horse battery staple”
            <br><br>
            <b>Why passphrases are better:</b><br>
            • Longer = stronger<br>
            • Easier to memorize<br>
            • More randomness (entropy)<br><br>
            Short passwords like “G7$d!2” appear complex but are actually weak against modern cracking tools.
        `,
        quiz: [
            { q: "Which is stronger?", choices: ["Th!s1sG00d", "Correct horse battery staple"], answer: 1, explanation: "Length increases entropy." },
            { q: "How many words should a passphrase include?", choices: ["1–2", "4–5"], answer: 1, explanation: "Longer passphrases are harder to crack." },
            { q: "Do spaces increase strength?", choices: ["Yes", "No"], answer: 0, explanation: "Spaces add randomness and length." }
        ]
    },

    {
        id: 3,
        title: "Avoiding Password Reuse",
        content: `
            Using the same password everywhere is extremely dangerous. 
            If one website is breached, attackers will try your password on:
            <br><br>
            • Email<br>
            • Social media<br>
            • Banking apps<br>
            • Work accounts<br><br>
            Always use a <b>unique password</b> for every website. A password manager helps store them safely.
        `,
        quiz: [
            { q: "Reusing passwords is…", choices: ["Safe", "Dangerous"], answer: 1, explanation: "One breach can expose all your accounts." },
            { q: "Password managers help by…", choices: ["Storing unique passwords", "Sharing passwords"], answer: 0, explanation: "Managers generate and store secure passwords." },
            { q: "Which should you use?", choices: ["One password for all", "Unique passwords"], answer: 1, explanation: "Every site should have its own password." }
        ]
    },

    {
        id: 4,
        title: "Understanding Two-Factor Authentication (2FA)",
        content: `
            Two-Factor Authentication adds a second layer of protection. 
            Even if your password gets stolen, attackers cannot log in without the second code.
            <br><br>
            <b>Common 2FA methods:</b><br>
            • SMS codes<br>
            • Authenticator apps<br>
            • Hardware security keys<br><br>
            Always enable 2FA on important accounts like email, bank, and social media.
        `,
        quiz: [
            { q: "Which is strongest?", choices: ["SMS", "Authenticator app"], answer: 1, explanation: "Apps can’t be intercepted like SMS." },
            { q: "Should you enable 2FA?", choices: ["Yes", "No"], answer: 0, explanation: "It greatly increases account security." },
            { q: "2FA makes hacking…", choices: ["Harder", "Easier"], answer: 0, explanation: "It adds another barrier to attackers." }
        ]
    },

    {
        id: 5,
        title: "Spotting Phishing Attempts",
        content: `
            Phishing is when attackers pretend to be trusted companies, trying to steal your password.
            <br><br>
            <b>Warning signs include:</b><br>
            • Urgent “login now” messages<br>
            • Suspicious links<br>
            • Misspelled domains<br>
            • Poor grammar or strange formatting<br><br>
            Always type the website manually instead of clicking unknown links.
        `,
        quiz: [
            { q: "You get a ‘login now’ email. What do you do?", choices: ["Click it", "Go to the website manually"], answer: 1, explanation: "Always visit the site directly." },
            { q: "Are official-looking emails always safe?", choices: ["Yes", "No"], answer: 1, explanation: "Attackers can fake logos and designs." },
            { q: "A phishing warning sign is…", choices: ["Correct domain", "Mismatched domain"], answer: 1, explanation: "Attackers use fake look-alike URLs." }
        ]
    },

    {
        id: 6,
        title: "Password Recovery Safety",
        content: `
            Attackers often target recovery routes, not just passwords. 
            If they access your recovery email or security questions, they can reset your password.
            <br><br>
            <b>Best practices:</b><br>
            • Use a private backup email you never share.<br>
            • Avoid real answers for security questions.<br>
            • Update recovery information regularly.<br><br>
            Fake answers stored in a password manager offer greater protection.
        `,
        quiz: [
            { q: "Which is safer?", choices: ["Public info", "Private backup email"], answer: 1, explanation: "Backup emails should be private." },
            { q: "Should recovery info be updated?", choices: ["Yes", "No"], answer: 0, explanation: "Keep your backup methods current." },
            { q: "Use real answers for security questions?", choices: ["Yes", "No"], answer: 1, explanation: "Fake answers stored securely are safer." }
        ]
    },

    {
        id: 7,
        title: "Mobile Password Safety",
        content: `
            Phones store many logins and personal data. 
            If someone gets into your phone, they often get access to everything.
            <br><br>
            <b>Best practices:</b><br>
            • Use biometrics (face/fingerprint).<br>
            • Never store passwords in Notes or Messages.<br>
            • Use a password manager app.<br>
            • Enable remote wipe in case your phone is lost or stolen.
        `,
        quiz: [
            { q: "Storing passwords in notes is safe?", choices: ["Yes", "No"], answer: 1, explanation: "Notes are not encrypted or secure." },
            { q: "Do biometrics replace passwords?", choices: ["Yes", "No"], answer: 1, explanation: "They help unlock things but don’t replace passwords." },
            { q: "Should you enable remote wipe?", choices: ["Yes", "No"], answer: 0, explanation: "It protects your data during theft." }
        ]
    },

    {
        id: 8,
        title: "Password Entropy",
        content: `
            Entropy measures how unpredictable a password is. 
            The higher the entropy, the harder it is for hackers to guess.
            <br><br>
            <b>Length is the biggest factor.</b><br>
            A long, simple password is stronger than a short, complicated one.
            <br><br>
            <b>Examples of low-entropy patterns:</b><br>
            • “Summer2024!”<br>
            • “P@ssw0rd”<br>
            • “Admin123”<br><br>
            Attackers know these patterns — avoid them.
        `,
        quiz: [
            { q: "Best way to increase strength?", choices: ["More symbols", "More length"], answer: 1, explanation: "Length dramatically increases entropy." },
            { q: "Is leetspeak secure?", choices: ["Yes", "No"], answer: 1, explanation: "Hackers know those patterns." },
            { q: "Entropy mainly depends on…", choices: ["Length", "Color of password"], answer: 0, explanation: "Longer passwords are harder to crack." }
        ]
    },

    {
        id: 9,
        title: "Using Hardware Security Keys",
        content: `
            Hardware security keys (U2F/WebAuthn) provide extremely strong protection. 
            They verify the website before allowing login, making phishing impossible.
            <br><br>
            <b>Benefits:</b><br>
            • Very resistant to phishing<br>
            • Work on computers and phones<br>
            • Affordable ($20–$30)<br>
            • Used by major companies like Google<br><br>
            These keys are the strongest authentication method available to regular users.
        `,
        quiz: [
            { q: "Most phishing-resistant method?", choices: ["Password only", "Hardware key"], answer: 1, explanation: "Hardware keys confirm the real website." },
            { q: "Do hardware keys work on one device?", choices: ["True", "False"], answer: 1, explanation: "They work on multiple devices." },
            { q: "Are hardware keys affordable?", choices: ["Yes", "No"], answer: 0, explanation: "Many cost around $20–$30." }
        ]
    },

    {
        id: 10,
        title: "Maintaining Good Password Hygiene",
        content: `
            Good password hygiene protects your accounts long-term. 
            It’s not only about creating strong passwords — but maintaining them.
            <br><br>
            <b>Best practices:</b><br>
            • Check for breaches using “Have I Been Pwned”.<br>
            • Change passwords only when necessary (after compromise).<br>
            • Use 2FA everywhere.<br>
            • Close unused accounts.<br>
            • Avoid unnecessary frequent password resets.<br><br>
            Security is a habit, not a one-time setup.
        `,
        quiz: [
            { q: "If a site is breached, do you change password?", choices: ["Yes", "No"], answer: 0, explanation: "Always change compromised passwords." },
            { q: "Should you change passwords for no reason?", choices: ["Yes", "No"], answer: 1, explanation: "Frequent unnecessary changes cause weaker passwords." },
            { q: "Which site checks leaks?", choices: ["YouTube", "Have I Been Pwned"], answer: 1, explanation: "HIBP checks breach data." }
        ]
    }
];
