const urlInput = document.getElementById('videoUrl');
const previewCard = document.getElementById('previewCard');
const thumbnail = document.getElementById('thumbnail');
const transcriptBtn = document.getElementById('getTranscriptBtn');
const transcriptBody = document.getElementById('transcriptBody');
const resultSection = document.getElementById('resultSection');

let hasTypedOnce = false;

/* ===============================
   PREVIEW THUMBNAIL LOGIC
================================ */
urlInput.addEventListener('input', () => {
    const url = urlInput.value;
    const videoId = extractVideoId(url);

    if (videoId) {
        thumbnail.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
        previewCard.classList.remove('hidden');
    } else {
        previewCard.classList.add('hidden');
    }
});

/* ===============================
   EXTRACT VIDEO ID
================================ */
function extractVideoId(url) {
    const regExp =
        /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
}

/* ===============================
   TYPING ANIMATION
================================ */
function typeText(element, text, speed = 12) {
    element.innerHTML = "";
    let index = 0;

    function type() {
        if (index < text.length) {
            element.innerHTML += text.charAt(index);
            element.scrollTop = element.scrollHeight;
            index++;
            setTimeout(type, speed);
        }
    }

    type();
}

/* ===============================
   FETCH TRANSCRIPT
================================ */
transcriptBtn.addEventListener('click', async () => {
    const videoId = extractVideoId(urlInput.value);

    if (!videoId) {
        alert("Please enter a valid YouTube URL.");
        return;
    }

    transcriptBody.innerText = "Fetching transcript… please wait.";
    resultSection.classList.remove('hidden');
    hasTypedOnce = false;

    try {
        const response = await fetch(`https://yt-transcript-backend-dct7.onrender.com/get_transcript.php?video_id=${videoId}`);
;
        const data = await response.json();

        if (data.success) {
            if (!hasTypedOnce) {
                typeText(transcriptBody, data.transcript, 12);
                hasTypedOnce = true;
            } else {
                transcriptBody.innerText = data.transcript;
            }
        } else {
            transcriptBody.innerText = "Error: " + data.error;
        }
    } catch (error) {
        transcriptBody.innerText = "Failed to connect to backend.";
    }
});

/* ===============================
   COPY TO CLIPBOARD
================================ */
function copyTranscript() {
    navigator.clipboard.writeText(transcriptBody.innerText).then(() => {
        alert("Transcript copied to clipboard.");
    });
}

