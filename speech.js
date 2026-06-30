/* =========================================
   SBI ACCESSIBILITY VOICE ASSISTANT
   COMPLETE FINAL VERSION
========================================= */

// =========================================
// SPEECH RECOGNITION SETUP
// =========================================

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

const recognition = new SpeechRecognition();

recognition.continuous = true;
recognition.interimResults = false;

// =========================================
// LANGUAGE SETUP
// =========================================

let selectedLanguage =
    localStorage.getItem("sbiLanguage") ||
    "en-US";

recognition.lang = selectedLanguage;

// =========================================
// GLOBAL VARIABLES
// =========================================

let isSpeaking = false;

let formStep = 0;

// =========================================
// SPEAK FUNCTION
// =========================================

function speak(text, callback = null) {

    recognition.stop();

    isSpeaking = true;

    window.speechSynthesis.cancel();

    const speech =
        new SpeechSynthesisUtterance(text);

    speech.lang = selectedLanguage;

    speech.rate = 0.95;

    speech.pitch = 1;

    speech.volume = 1;

    speech.onend = () => {

        isSpeaking = false;

        recognition.start();

        if (callback) {
            callback();
        }
    };

    window.speechSynthesis.speak(speech);
}

// =========================================
// CHANGE LANGUAGE
// =========================================

function changeLanguage(langCode) {

    selectedLanguage = langCode;

    recognition.lang = langCode;

    localStorage.setItem(
        "sbiLanguage",
        langCode
    );

    // ENGLISH
    if (langCode === "en-US") {

        speak(
            "Language changed to English. How may I assist you?"
        );
    }

    // HINDI
    else if (langCode === "hi-IN") {

        speak(
            "भाषा हिंदी में बदल दी गई है। मैं आपकी कैसे सहायता कर सकती हूँ?"
        );
    }

    // BENGALI
    else if (langCode === "bn-IN") {

        speak(
            "ভাষা বাংলায় পরিবর্তন করা হয়েছে। আমি আপনাকে কিভাবে সাহায্য করতে পারি?"
        );
    }

    // TAMIL
    else if (langCode === "ta-IN") {

        speak(
            "மொழி தமிழாக மாற்றப்பட்டது. நான் உங்களுக்கு எப்படி உதவலாம்?"
        );
    }
}

// =========================================
// PAGE LOAD
// =========================================

window.onload = () => {

    const currentPage =
        window.location.pathname.toLowerCase();

    // =====================================
    // TRANSFER PAGE
    // =====================================

    if (currentPage.includes("transfer")) {

        speak(
            "Welcome to fund transfer page.",
            () => {

                setTimeout(() => {

                    startTransferForm();

                }, 1000);
            }
        );
    }

    // =====================================
    // LOGIN PAGE
    // =====================================

    else if (
        currentPage.includes("login")
    ) {

        speak(
            "Welcome to login page.",
            () => {

                setTimeout(() => {

                    startLoginForm();

                }, 1000);
            }
        );
    }

    // =====================================
    // BILLS PAGE
    // =====================================

    else if (
        currentPage.includes("bills")
    ) {

        speak(
            "Welcome to bills payment page.",
            () => {

                setTimeout(() => {

                    startBillsForm();

                }, 1000);
            }
        );
    }

    // =====================================
    // MAIN PAGE
    // =====================================

    else {

        // ASK LANGUAGE ONLY FIRST TIME
        if (
            !localStorage.getItem(
                "sbiLanguage"
            )
        ) {

            speak(
                "Welcome to SBI Banking Website. Please choose your language. Say English, Hindi, Bengali or Tamil."
            );
        }

        // LANGUAGE ALREADY SELECTED
        else {

            speak(
                "Welcome to SBI Banking Website. How may I assist you?"
            );
        }
    }
};

// =========================================
// START FORMS
// =========================================

// TRANSFER FORM
function startTransferForm() {

    formStep = 1;

    speak(
        "First entry is beneficiary name. Please say beneficiary name."
    );
}

// LOGIN FORM
function startLoginForm() {

    formStep = 101;

    speak(
        "Please say your username."
    );
}

// BILLS FORM
function startBillsForm() {

    formStep = 201;

    speak(
        "Please say biller name."
    );
}

// =========================================
// MAIN VOICE COMMAND HANDLER
// =========================================

recognition.onresult = function (event) {

    if (isSpeaking) return;

    const transcript =
        event.results[
            event.results.length - 1
        ][0].transcript
            .toLowerCase()
            .trim();

    console.log(
        "User Said:",
        transcript
    );

    // =====================================
    // LANGUAGE SELECTION
    // =====================================

    if (
        !localStorage.getItem(
            "sbiLanguage"
        )
    ) {

        if (
            transcript.includes(
                "english"
            )
        ) {

            changeLanguage("en-US");
            return;
        }

        if (
            transcript.includes(
                "hindi"
            )
        ) {

            changeLanguage("hi-IN");
            return;
        }

        if (
            transcript.includes(
                "bengali"
            )
        ) {

            changeLanguage("bn-IN");
            return;
        }

        if (
            transcript.includes(
                "tamil"
            )
        ) {

            changeLanguage("ta-IN");
            return;
        }

        speak(
            "Please say English, Hindi, Bengali or Tamil."
        );

        return;
    }

    // =====================================
    // TRANSFER FORM
    // =====================================

    // STEP 1 BENEFICIARY NAME
    if (formStep === 1) {

        document.getElementById(
            "beneficiaryName"
        ).value = transcript;

        speak(
            "Beneficiary name received. Please say account number."
        );

        formStep = 2;

        return;
    }

    // STEP 2 ACCOUNT NUMBER
    if (formStep === 2) {

        document.getElementById(
            "accountNumber"
        ).value = transcript;

        speak(
            "Account number received. Please say IFSC code."
        );

        formStep = 3;

        return;
    }

    // STEP 3 IFSC
    if (formStep === 3) {

        document.getElementById(
            "ifscCode"
        ).value = transcript;

        speak(
            "IFSC code received. Please say amount."
        );

        formStep = 4;

        return;
    }

    // STEP 4 AMOUNT
    if (formStep === 4) {

        document.getElementById(
            "amount"
        ).value = transcript;

        speak(
            "Fund transfer form completed successfully."
        );

        formStep = 0;

        return;
    }

    // =====================================
    // LOGIN FORM
    // =====================================

    // USERNAME
    if (formStep === 101) {

        document.getElementById(
            "username"
        ).value = transcript;

        speak(
            "Username received. Please say password."
        );

        formStep = 102;

        return;
    }

    // PASSWORD
    if (formStep === 102) {

        document.getElementById(
            "password"
        ).value = transcript;

        speak(
            "Login form completed successfully."
        );

        formStep = 0;

        return;
    }

    // =====================================
    // BILLS FORM
    // =====================================

    // BILLER
    if (formStep === 201) {

        document.getElementById(
            "biller"
        ).value = transcript;

        speak(
            "Biller received. Please say consumer number."
        );

        formStep = 202;

        return;
    }

    // CONSUMER NUMBER
    if (formStep === 202) {

        document.getElementById(
            "consumerNumber"
        ).value = transcript;

        speak(
            "Consumer number received. Please say amount."
        );

        formStep = 203;

        return;
    }

    // BILL AMOUNT
    if (formStep === 203) {

        document.getElementById(
            "billAmount"
        ).value = transcript;

        speak(
            "Bills payment form completed successfully."
        );

        formStep = 0;

        return;
    }

    // =====================================
    // NAVIGATION COMMANDS
    // =====================================

    // DASHBOARD
    if (
        transcript.includes(
            "dashboard"
        )
    ) {

        speak(
            "Opening dashboard"
        );

        setTimeout(() => {

            window.location.href =
                "dashboard.html";

        }, 1500);
    }

    // LOGIN
    else if (
        transcript.includes(
            "login"
        )
    ) {

        speak(
            "Opening login page"
        );

        setTimeout(() => {

            window.location.href =
                "login.html";

        }, 1500);
    }

    // TRANSFER
    else if (
        transcript.includes(
            "transfer"
        )
    ) {

        speak(
            "Opening fund transfer page"
        );

        setTimeout(() => {

            window.location.href =
                "transfer.html";

        }, 1500);
    }

    // BILLS
    else if (
        transcript.includes(
            "bills"
        )
    ) {

        speak(
            "Opening bills page"
        );

        setTimeout(() => {

            window.location.href =
                "bills.html";

        }, 1500);
    }

    // HELP
    else if (
        transcript.includes(
            "help"
        )
    ) {

        speak(
            "Opening help page"
        );

        setTimeout(() => {

            window.location.href =
                "help.html";

        }, 1500);
    }

    // =====================================
    // CHANGE LANGUAGE ANYTIME
    // =====================================

    else if (
        transcript.includes(
            "english"
        )
    ) {

        changeLanguage("en-US");
    }

    else if (
        transcript.includes(
            "hindi"
        )
    ) {

        changeLanguage("hi-IN");
    }

    else if (
        transcript.includes(
            "bengali"
        )
    ) {

        changeLanguage("bn-IN");
    }

    else if (
        transcript.includes(
            "tamil"
        )
    ) {

        changeLanguage("ta-IN");
    }

    // =====================================
    // UNKNOWN COMMAND
    // =====================================

    else {

        speak(
            "Sorry. Command not recognized."
        );
    }
};

// =========================================
// AUTO RESTART
// =========================================

recognition.onend = () => {

    if (!isSpeaking) {

        recognition.start();
    }
};

// =========================================
// ERROR HANDLING
// =========================================

recognition.onerror = (event) => {

    console.log(
        "Speech Recognition Error:",
        event.error
    );
};