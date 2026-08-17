/* =========================
   ELEMENTS
========================= */

const joinScreen = document.getElementById("joinScreen");
const meetingScreen = document.getElementById("meetingScreen");

const usernameInput = document.getElementById("username");

const joinVideo = document.getElementById("joinVideo");
const localVideo = document.getElementById("localVideo");

const joinCameraBtn = document.getElementById("joinCameraBtn");
const joinMicBtn = document.getElementById("joinMicBtn");

const startMeetingBtn =
    document.getElementById("startMeetingBtn");

const cameraBtn =
    document.getElementById("cameraBtn");

const micBtn =
    document.getElementById("micBtn");

const screenBtn =
    document.getElementById("screenBtn");

const chatBtn =
    document.getElementById("chatBtn");

const participantsBtn =
    document.getElementById("participantsBtn");

const leaveBtn =
    document.getElementById("leaveBtn");

const sidebar =
    document.getElementById("sidebar");

const closeSidebar =
    document.getElementById("closeSidebar");

const chatForm =
    document.getElementById("chatForm");

const chatInput =
    document.getElementById("chatInput");

const chatMessages =
    document.getElementById("chatMessages");

const participantsTab =
    document.getElementById("participantsTab");

const chatTab =
    document.getElementById("chatTab");

const meetingIdElement =
    document.getElementById("meetingId");

const copyMeetingId =
    document.getElementById("copyMeetingId");

const localName =
    document.getElementById("localName");

const myParticipantName =
    document.getElementById("myParticipantName");

const myAvatar =
    document.getElementById("myAvatar");

const localPlaceholder =
    document.getElementById("localPlaceholder");

const joinCameraOff =
    document.getElementById("joinCameraOff");

const localMicStatus =
    document.getElementById("localMicStatus");

const meetingTimer =
    document.getElementById("meetingTimer");

const toast =
    document.getElementById("toast");


/* =========================
   STATE
========================= */

let mediaStream = null;
let screenStream = null;

let cameraEnabled = true;
let microphoneEnabled = true;

let meetingSeconds = 0;
let timerInterval = null;


/* =========================
   CAMERA / MICROPHONE
========================= */

async function initializeMedia() {

    try {

        mediaStream =
            await navigator.mediaDevices.getUserMedia({
                video: true,
                audio: true
            });

        joinVideo.srcObject = mediaStream;

    } catch (error) {

        console.error(
            "Unable to access camera/microphone:",
            error
        );

        showToast(
            "Camera or microphone permission denied"
        );

    }
}


/* =========================
   TOGGLE CAMERA
========================= */

function toggleCamera() {

    cameraEnabled = !cameraEnabled;

    if (mediaStream) {

        mediaStream
            .getVideoTracks()
            .forEach(track => {
                track.enabled = cameraEnabled;
            });

    }

    updateCameraUI();
}


function updateCameraUI() {

    if (cameraEnabled) {

        joinCameraBtn.textContent =
            "📹 Camera On";

        cameraBtn.classList.remove("muted");

        cameraBtn.querySelector("small").textContent =
            "Camera";

        localPlaceholder.classList.add("hidden");

        joinCameraOff.classList.add("hidden");

    } else {

        joinCameraBtn.textContent =
            "📷 Camera Off";

        cameraBtn.classList.add("muted");

        cameraBtn.querySelector("small").textContent =
            "Camera Off";

        localPlaceholder.classList.remove("hidden");

        joinCameraOff.classList.remove("hidden");
    }
}


/* =========================
   TOGGLE MICROPHONE
========================= */

function toggleMicrophone() {

    microphoneEnabled =
        !microphoneEnabled;

    if (mediaStream) {

        mediaStream
            .getAudioTracks()
            .forEach(track => {
                track.enabled =
                    microphoneEnabled;
            });

    }

    updateMicrophoneUI();
}


function updateMicrophoneUI() {

    if (microphoneEnabled) {

        joinMicBtn.textContent =
            "🎤 Mic On";

        micBtn.classList.remove("muted");

        micBtn.querySelector("small").textContent =
            "Mute";

        localMicStatus.textContent =
            "🎤";

    } else {

        joinMicBtn.textContent =
            "🔇 Mic Off";

        micBtn.classList.add("muted");

        micBtn.querySelector("small").textContent =
            "Unmute";

        localMicStatus.textContent =
            "🔇";
    }
}


/* =========================
   START MEETING
========================= */

function startMeeting() {

    const username =
        usernameInput.value.trim();

    if (!username) {

        usernameInput.focus();

        showToast("Please enter your name");

        return;
    }

    if (!mediaStream) {

        showToast(
            "Camera permission is required"
        );

        return;
    }

    localName.textContent =
        `${username} (You)`;

    myParticipantName.textContent =
        `${username} (You)`;

    myAvatar.textContent =
        username.charAt(0).toUpperCase();

    const meetingId =
        generateMeetingId();

    meetingIdElement.textContent =
        meetingId;

    localVideo.srcObject =
        mediaStream;

    joinScreen.classList.add("hidden");

    meetingScreen.classList.remove("hidden");

    startTimer();
}


/* =========================
   MEETING ID
========================= */

function generateMeetingId() {

    const part1 =
        Math.random()
            .toString(36)
            .substring(2, 6)
            .toUpperCase();

    const part2 =
        Math.random()
            .toString(36)
            .substring(2, 6)
            .toUpperCase();

    const part3 =
        Math.floor(
            100 + Math.random() * 900
        );

    return `${part1}-${part2}-${part3}`;
}


/* =========================
   SCREEN SHARING
========================= */

async function toggleScreenShare() {

    if (screenStream) {

        stopScreenShare();

        return;
    }

    try {

        screenStream =
            await navigator.mediaDevices.getDisplayMedia({
                video: true
            });

        const screenTrack =
            screenStream.getVideoTracks()[0];

        localVideo.srcObject =
            screenStream;

        screenTrack.onended =
            stopScreenShare;

        screenBtn.classList.add("active");

        screenBtn.querySelector("small").textContent =
            "Stop Share";

    } catch (error) {

        console.log(
            "Screen sharing cancelled"
        );

    }
}


function stopScreenShare() {

    if (!screenStream) {
        return;
    }

    screenStream
        .getTracks()
        .forEach(track => track.stop());

    screenStream = null;

    localVideo.srcObject =
        mediaStream;

    screenBtn.classList.remove("active");

    screenBtn.querySelector("small").textContent =
        "Share";
}


/* =========================
   TIMER
========================= */

function startTimer() {

    meetingSeconds = 0;

    timerInterval =
        setInterval(() => {

            meetingSeconds++;

            const minutes =
                Math.floor(
                    meetingSeconds / 60
                )
                    .toString()
                    .padStart(2, "0");

            const seconds =
                (meetingSeconds % 60)
                    .toString()
                    .padStart(2, "0");

            meetingTimer.textContent =
                `${minutes}:${seconds}`;

        }, 1000);
}


function stopTimer() {

    clearInterval(timerInterval);

    timerInterval = null;
}


/* =========================
   SIDEBAR
========================= */

function openSidebar(type) {

    sidebar.classList.remove("hidden");

    if (type === "chat") {

        participantsTab.classList.add("hidden");

        chatTab.classList.remove("hidden");

        activateTab("chat");

        setTimeout(() => {
            chatInput.focus();
        }, 100);

    } else {

        chatTab.classList.add("hidden");

        participantsTab.classList.remove("hidden");

        activateTab("participants");
    }
}


function activateTab(tabName) {

    document
        .querySelectorAll(".tab")
        .forEach(tab => {

            tab.classList.toggle(
                "active",
                tab.dataset.tab === tabName
            );

        });
}


/* =========================
   CHAT
========================= */

chatForm.addEventListener(
    "submit",
    event => {

        event.preventDefault();

        const message =
            chatInput.value.trim();

        if (!message) {
            return;
        }

        const username =
            usernameInput.value.trim() ||
            "You";

        const initial =
            username
                .charAt(0)
                .toUpperCase();

        const messageElement =
            document.createElement("div");

        messageElement.className =
            "message";

        messageElement.innerHTML = `
            <div class="message-avatar">
                ${initial}
            </div>

            <div>
                <strong>${escapeHTML(username)}</strong>
                <p>${escapeHTML(message)}</p>
                <small>Just now</small>
            </div>
        `;

        chatMessages.appendChild(
            messageElement
        );

        chatInput.value = "";

        chatMessages.scrollTop =
            chatMessages.scrollHeight;
    }
);


/* =========================
   ESCAPE HTML
========================= */

function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;
}


/* =========================
   COPY MEETING ID
========================= */

copyMeetingId.addEventListener(
    "click",
    async () => {

        const id =
            meetingIdElement.textContent;

        try {

            await navigator.clipboard.writeText(id);

            showToast(
                "Meeting ID copied!"
            );

        } catch {

            showToast(
                "Unable to copy Meeting ID"
            );
        }
    }
);


/* =========================
   LEAVE MEETING
========================= */

function leaveMeeting() {

    const confirmed =
        confirm(
            "Are you sure you want to leave the meeting?"
        );

    if (!confirmed) {
        return;
    }

    stopTimer();

    stopScreenShare();

    if (mediaStream) {

        mediaStream
            .getTracks()
            .forEach(track => track.stop());

        mediaStream = null;
    }

    localVideo.srcObject = null;

    joinVideo.srcObject = null;

    meetingScreen.classList.add("hidden");

    joinScreen.classList.remove("hidden");

    usernameInput.value = "";

    resetMeetingState();
}


/* =========================
   RESET
========================= */

function resetMeetingState() {

    cameraEnabled = true;

    microphoneEnabled = true;

    meetingSeconds = 0;

    meetingTimer.textContent =
        "00:00";

    updateCameraUI();

    updateMicrophoneUI();

    sidebar.classList.remove("hidden");

    chatTab.classList.add("hidden");

    participantsTab.classList.remove("hidden");

    activateTab("participants");
}


/* =========================
   TOAST
========================= */

let toastTimeout;

function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimeout);

    toastTimeout =
        setTimeout(() => {

            toast.classList.remove(
                "show"
            );

        }, 2200);
}


/* =========================
   EVENT LISTENERS
========================= */

joinCameraBtn.addEventListener(
    "click",
    toggleCamera
);

joinMicBtn.addEventListener(
    "click",
    toggleMicrophone
);

cameraBtn.addEventListener(
    "click",
    toggleCamera
);

micBtn.addEventListener(
    "click",
    toggleMicrophone
);

screenBtn.addEventListener(
    "click",
    toggleScreenShare
);

startMeetingBtn.addEventListener(
    "click",
    startMeeting
);

leaveBtn.addEventListener(
    "click",
    leaveMeeting
);

chatBtn.addEventListener(
    "click",
    () => openSidebar("chat")
);

participantsBtn.addEventListener(
    "click",
    () => openSidebar("participants")
);

closeSidebar.addEventListener(
    "click",
    () => sidebar.classList.add("hidden")
);


/* =========================
   TAB SWITCHING
========================= */

document
    .querySelectorAll(".tab")
    .forEach(tab => {

        tab.addEventListener(
            "click",
            () => {

                const selectedTab =
                    tab.dataset.tab;

                if (
                    selectedTab ===
                    "participants"
                ) {

                    participantsTab
                        .classList
                        .remove("hidden");

                    chatTab
                        .classList
                        .add("hidden");

                } else {

                    participantsTab
                        .classList
                        .add("hidden");

                    chatTab
                        .classList
                        .remove("hidden");

                }

                activateTab(
                    selectedTab
                );
            }
        );
    });


/* =========================
   INITIALIZE APP
========================= */

initializeMedia();
updateCameraUI();
updateMicrophoneUI();