# 📹 MeetNow - Video Meeting App

## 🛠️ Technologies Used

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![WebRTC](https://img.shields.io/badge/WebRTC-333333?style=for-the-badge&logo=webrtc&logoColor=white)
![MediaDevices API](https://img.shields.io/badge/MediaDevices%20API-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)
![Screen Capture API](https://img.shields.io/badge/Screen%20Capture%20API-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)
![Clipboard API](https://img.shields.io/badge/Clipboard%20API-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)
![CSS Grid](https://img.shields.io/badge/CSS%20Grid-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Flexbox](https://img.shields.io/badge/Flexbox-1572B6?style=for-the-badge&logo=css3&logoColor=white)

A modern and responsive **Video Meeting Application** built using
HTML, CSS and JavaScript.

The application provides a video-conferencing style interface with
camera controls, microphone controls, screen sharing, meeting chat,
participant management and meeting controls.

---

## 📸 Screenshots

### Join Meeting Screen
![Join Meeting](./screenshots/join-meeting.png)

### Meeting Room
![Meeting Room](./screenshots/meeting-room.png)

### Screen Sharing
![Screen Sharing](./screenshots/screen-sharing.png)

### Meeting Chat
![Meeting Chat](./screenshots/meeting-chat.png)

### Participants Panel
![Participants](./screenshots/participants.png)

---

## 🚀 Features

### 🎥 Video
- Camera preview
- Enable/disable camera
- Local video display
- Camera-off placeholder
- Responsive video grid

### 🎤 Audio
- Microphone enable/disable
- Mute/unmute state
- Microphone status indicator

### 🖥️ Screen Sharing
- Share your screen
- Stop screen sharing
- Automatically switches the local video to screen content
- Uses the browser Screen Capture API

### 👥 Participants
- Participant list
- Host indicator
- Online status
- Microphone status
- Participant avatars

### 💬 Meeting Chat
- Send messages
- Chat sidebar
- User avatar
- Message timestamps
- HTML escaping for user messages

### 📋 Meeting Management
- Automatically generated Meeting ID
- Copy Meeting ID
- Meeting timer
- Leave meeting functionality
- Recording-style meeting indicator

### 📱 Responsive Design
The application works across:
- Desktop
- Laptop
- Tablet
- Mobile devices

---

## 🛠️ Technologies Used
- HTML5
- CSS3
- JavaScript ES6+
- WebRTC Media APIs
- MediaDevices API
- Screen Capture API
- Clipboard API
- CSS Grid
- CSS Flexbox

---

## 📂 Project Structure
```text
video-meeting-app/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## ▶️ How to Run

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/video-meeting-app.git
   ```

2. **Open the project**
   ```bash
   cd Video-Meeting-App

   ```

3. **Start a local server**

   You can use VS Code Live Server or Python.
   ```bash
   python -m http.server 5500
   ```

   Then open:
   ```
   http://localhost:5500
   ```

---

## 🔐 Camera and Microphone Permissions

The application uses:

```js
navigator.mediaDevices.getUserMedia()
```

to access the camera and microphone.

The browser will ask for permission when the application starts.

For security reasons, camera and microphone access generally requires
a secure context such as:

- `https://`
- or `localhost`

---

## 🖥️ Screen Sharing

Screen sharing uses:

```js
navigator.mediaDevices.getDisplayMedia()
```

When the user clicks **Share**, the browser displays its native screen
selection dialog.

The user can choose:
- Entire screen
- Application window
- Browser tab

---

## 🧠 How It Works

### Camera

The application requests a media stream:

```js
const stream = await navigator.mediaDevices.getUserMedia({
    video: true,
    audio: true
});
```

The stream is attached to a video element:

```js
video.srcObject = stream;
```

### Microphone

The microphone track can be enabled or disabled:

```js
mediaStream
    .getAudioTracks()
    .forEach(track => {
        track.enabled = false;
    });
```

### Camera

The camera track is controlled in a similar way:

```js
mediaStream
    .getVideoTracks()
    .forEach(track => {
        track.enabled = false;
    });
```

### Screen Sharing

Screen sharing creates another media stream:

```js
const screenStream = await navigator.mediaDevices.getDisplayMedia({
    video: true
});
```

The local video element is then switched to the screen stream.

---

## ⚠️ Current Limitation

This project is currently a **frontend-only** video meeting UI.

The demo participants are simulated.

It does not currently establish a real connection between two
different browsers.

For a production-ready application, you need:

```text
Browser A
    │
    │ WebRTC
    ▼
Signaling Server
    │
    │ WebRTC
    ▼
Browser B
```

---

## 🔌 Recommended Production Architecture

A complete video meeting system could use:

```text
Frontend
   │
   ├── HTML
   ├── CSS
   └── JavaScript
        │
        ▼
WebRTC
        │
        ▼
WebSocket / Socket.IO
        │
        ▼
Signaling Server
        │
        ▼
STUN / TURN Server
```

### Suggested Backend Stack
- Node.js
- Express.js
- Socket.IO
- WebRTC
- MongoDB
- Redis
- Coturn

---

## 🌐 Real-Time Communication

WebRTC handles:
- Audio
- Video
- Screen sharing
- Peer-to-peer media communication

A signaling server is required to exchange:
- SDP offers
- SDP answers
- ICE candidates

Example:

```js
socket.emit("offer", offer);
socket.emit("answer", answer);
socket.emit("ice-candidate", candidate);
```

---

## 🔒 Security Considerations

For production deployment:

- Use HTTPS
- Authenticate users
- Authorize meeting access
- Validate meeting IDs
- Secure WebSocket connections
- Use TURN servers when required
- Never trust client-provided participant information
- Rate-limit signaling endpoints

---

## 🎯 Future Improvements

- [ ] Real WebRTC peer-to-peer meetings
- [ ] Socket.IO signaling server
- [ ] User authentication
- [ ] Create/join meeting rooms
- [ ] Meeting password
- [ ] Real participant synchronization
- [ ] Persistent chat
- [ ] Screen sharing between users
- [ ] Raise hand
- [ ] Reactions
- [ ] Host controls
- [ ] Remove participant
- [ ] Waiting room
- [ ] Meeting recording
- [ ] Virtual backgrounds
- [ ] Noise suppression
- [ ] Cloud recording
- [ ] Meeting history
- [ ] MongoDB integration
- [ ] Redis-based room management

---

## 📸 Application Sections

### Join Meeting
Users enter their name and preview their camera before joining.

### Meeting Room
The main meeting screen contains:
- Video grid
- Meeting information
- Participants
- Chat
- Meeting controls

### Controls
Available controls:
- 🎤 Microphone
- 📹 Camera
- 🖥️ Screen Share
- 💬 Chat
- 👥 Participants
- 📞 Leave

---

## 📚 Browser APIs Used

### MediaDevices
```js
navigator.mediaDevices.getUserMedia()
```
Used for camera and microphone access.

### Screen Capture
```js
navigator.mediaDevices.getDisplayMedia()
```
Used for screen sharing.

### Clipboard
```js
navigator.clipboard.writeText()
```
Used for copying the Meeting ID.

---

## 📄 License

This project is open-source and available under the **MIT License**.

---

## 👨‍💻 Author

**Ajinkya Dhatrak**

Github : ```https://github.com/ajinkya029```

Built with ❤️ using HTML, CSS and JavaScript.