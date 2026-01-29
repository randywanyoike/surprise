import { useEffect, useState, useRef } from "react";
import "./index.css";

export default function App() {
  const [text, setText] = useState("");
  const [showButtons, setShowButtons] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const audioRef = useRef(null);

  const question = "Will you be my Valentine? 💖";

  // Typing effect
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(question.slice(0, i + 1));
      i++;
      if (i === question.length) {
        clearInterval(interval);
        setShowButtons(true);
      }
    }, 80);

    return () => clearInterval(interval);
  }, []);

  // Audio effect
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.3;
    audio.loop = true;

    const playAudio = () => {
      audio.play().then(() => {
        setAudioPlaying(true);
      }).catch(() => {
        // If autoplay fails, show play button
        setAudioPlaying(false);
      });
    };

    playAudio();
  }, []);

  const handlePlayMusic = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.play().then(() => {
        setAudioPlaying(true);
      });
    }
  };

  // Confetti effect
  const launchConfetti = () => {
    setAnswered(true);
    for (let i = 0; i < 80; i++) {
      const confetti = document.createElement("span");
      confetti.className = "confetti";
      confetti.style.left = Math.random() * 100 + "vw";
      confetti.style.backgroundColor =
        ["#ff5c8a", "#ffd1dc", "#fff"][Math.floor(Math.random() * 3)];
      document.body.appendChild(confetti);
      setTimeout(() => confetti.remove(), 3000);
    }
  };

  return (
    <div className="container">
      <FloatingHearts />

      <div className="card">
        <h1>
          Sadah <span>❤️</span>
        </h1>

        <h2>
           <br /> Sister Kim  💕
        </h2>

        <p className="intro">
          Hey my princess , Happy Valentine’s Day babyyy! 💕 I’m so happy cause it’s our first one 🥹 and to many more, my love . I just wanted to show you how much I love you with this little surprise 🎁. I’m so glad to be your partner, boyfriend, and best friend . You make me the happiest guy every day and I’m always going to choose you through the highs and the lows . I love you so much, Sadah 💖, my heart is yours forever and always . I was very excited to make this for you , I hope you like it! Fr I won . I hope this day treats you like the queen you are 💐. Cheers to our first Valentine’s Day together and many more to come ! My gorgeous wife deserves the best day ever!  With all my love , Charagu 💌 we locked in for life
        </p>

        <PhotoGallery />

        {!audioPlaying && (
          <button className="music-btn" onClick={handlePlayMusic}>
            🎵 Play Background Music
          </button>
        )}

       

        {!answered ? (
          <div className="valentine-box">
            <h3 className="typing">{text}</h3>

            {showButtons && (
              <div className="buttons">
                <button onClick={launchConfetti}>Yes 💕</button>
                <button onClick={launchConfetti}>Of course 🥹</button>
              </div>
            )}
          </div>
        ) : (
          <p className="yes-text">
            You just made my heart smile in ways words can’t explain.  
            Thank you for choosing me, Kimberly.  
            <br /><br />
            Yesterday,today, tomorrow, and always 💞
          </p>
        )}
      </div>
      <audio
        ref={audioRef}
        preload="auto"
        playsInline
      >
        <source src="/raindance.mp3/raindance.mp3" type="audio/mpeg" />
      </audio>
    </div>
  );
}

function PhotoGallery() {
  const photos = [
    { src: "/photos/photo1.jpg", caption: "Your fav one fr" },
    { src: "/photos/photo2.jpg", caption: "My fav one " },
    { src: "/photos/photo3.jpg", caption: "Together forever" },
    { src: "/photos/photo4.jpg", caption: "Jack and jill" },
    { src: "/photos/photo5.jpg", caption: "Very cute " },
    { src: "/photos/photo6.jpg", caption: "African Cinderella" },
    
  ];

  const [activePhoto, setActivePhoto] = useState(null);

  return (
    <>
      <div className="gallery auto-scroll">
        {photos.map((photo, index) => (
          <div
            key={index}
            className="photo-card"
            onClick={() => setActivePhoto(photo)}
          >
            <img src={photo.src} alt={photo.caption} />
          </div>
        ))}
      </div>

      {activePhoto && (
        <div className="lightbox" onClick={() => setActivePhoto(null)}>
          <div className="lightbox-content">
            <img src={activePhoto.src} alt="Enlarged memory" />
            <p className="caption">{activePhoto.caption}</p>
          </div>
        </div>
      )}
    </>
  );
}

function FloatingHearts() {
  return (
    <>
      {Array.from({ length: 25 }).map((_, i) => (
        <span
          key={i}
          className="heart"
          style={{ left: Math.random() * 100 + "vw" }}
        >
          ❤️
        </span>
      ))}
    </>
  );
}