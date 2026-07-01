let recognition;
let running = false;

function start() {
    if (running) return;

    recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = "bg-BG";
    recognition.continuous = true;
    recognition.interimResults = false;

    running = true;

    recognition.onresult = async function(event) {
        const text = event.results[event.results.length - 1][0].transcript;

        const response = await fetch(
            "https://translate.googleapis.com/translate_a/single?client=gtx&sl=bg&tl=en&dt=t&q=" +
            encodeURIComponent(text)
        );

        const data = await response.json();
        const translated = data[0][0][0];

        document.getElementById("result").innerHTML = translated;

        speechSynthesis.cancel();
        const speech = new SpeechSynthesisUtterance(translated);
        speech.lang = "en-US";
        speechSynthesis.speak(speech);
    };

    recognition.onend = function() {
        if (running) recognition.start();
    };

    recognition.start();
}

function stop() {
    running = false;
    if (recognition) recognition.stop();
}