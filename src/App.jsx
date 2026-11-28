import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import {
  FaHeart,
  FaGift,
  FaCamera,
  FaEnvelopeOpen,
  FaArrowDown,
  FaMusic,
  FaVolumeMute
} from 'react-icons/fa'
import './App.css'

const reasons = [
  "Your intelligence makes me so proud. Never stop learning.",
  "You have such a beautiful and curious mind.",
  "Your love for reading makes you even more special.",
  "Your naughty nature brings endless laughter.",
  "You make even ordinary days memorable.",
  "Your smile can make a difficult day better.",
  "You are capable of achieving extraordinary things.",
  "You have dreams worth working hard for.",
  "Your determination can take you places.",
  "You are my favourite little troublemaker.",
  "Even our silly fights become precious memories.",
  "You have a heart full of love.",
  "You are stronger than you think.",
  "You have so much talent waiting to shine.",
  "You make our family complete.",
  "You deserve every opportunity and success.",
  "You are growing into a wonderful young woman.",
  "You never fail to surprise me.",
  "I will always be your biggest cheerleader.",
  "Simply because you are my one and only little sister!"
]


const scrapbookMemories = [
  {
    image: "/images/scrapbook-childhood.jpeg",
    title: "Little Us, Big Memories 🌸",
    note: "Look at us, growing up side by side. Those little moments became some of the biggest memories of my life. No matter how much time passes, I'll always treasure them."
  },
  {
    image: "/images/scrapbook-birthday.jpeg",
    title: "The Birthday Girl 🎂",
    note: "A special day for a very special girl. I hope every year brings you more reasons to smile, more dreams to chase and more beautiful memories to make."
  },
  {
    image: "/images/scrapbook-green-dress.jpeg",
    title: "Growing Into Her Own ✨",
    note: "It's lovely watching you grow into your own person. Keep being curious, confident and kind. There are so many wonderful things waiting for you."
  },
  {
    image: "/images/scrapbook-sister-selfies.jpeg",
    title: "Our Unlimited Nonsense 😂",
    note: "The silly faces, the laughter and the random moments — this is the kind of madness I never want to lose. Life is more fun with you around!"
  },
  {
    image: "/images/scrapbook-family-birthday.jpeg",
    title: "Where Our Story Began ❤️",
    note: "A little glimpse of the family and love that have been part of our story from the beginning. These roots and memories will always stay with us."
  },
  {
    image: "/images/scrapbook-mom-childhood.jpeg",
    title: "Our First Home, Our Forever Love 💗",
    note: "Some of our sweetest memories begin with family. The love and care around us shaped so much of who we are, and I'll always be grateful for it."
  }
]

const openWhenLetters = [
  { title: "Open when you feel sad", icon: "🌷", message: "Take a deep breath, little one. A difficult day does not mean a difficult life. You are loved more than you know, and you never have to pretend to be okay all the time. I'm always here for you." },
  { title: "Open when you miss me", icon: "💌", message: "Even when we're not in the same place, you're never far from my heart. Think of all our silly moments, our laughter and our little fights. Distance can never change the bond we share." },
  { title: "Open when you need motivation", icon: "⭐", message: "Remember how capable you are. Keep learning, stay consistent and trust your effort. You don't have to achieve everything in one day. Take one step at a time. I believe in you!" },
  { title: "Open when you need a smile", icon: "😊", message: "This is your official reminder that you are my favourite little troublemaker. Go drink some water, smile that lovely smile and remember that your elder sister loves you endlessly!" }
]

const twentyWishes = [
  "May you always have the courage to chase your biggest dreams.",
  "May your hard work open doors you never imagined.",
  "May you find happiness in the little things every day.",
  "May you always believe in your intelligence and abilities.",
  "May you meet people who celebrate your success.",
  "May your curiosity take you to wonderful places.",
  "May you have the strength to rise after every setback.",
  "May your twenties be filled with beautiful discoveries.",
  "May you never be afraid to begin again.",
  "May you create memories that make you smile for years.",
  "May you find confidence in your own choices.",
  "May your kindness always find its way back to you.",
  "May you make time for books, laughter and adventures.",
  "May every challenge teach you something valuable.",
  "May you have peace in your heart and clarity in your mind.",
  "May you always feel supported and deeply loved.",
  "May you discover opportunities that match your talent.",
  "May you stay healthy, joyful and full of hope.",
  "May you keep shining in your own unique way.",
  "May this new decade bring you everything beautiful you deserve."
]

function App() {
  const [timeLeft, setTimeLeft] = useState({})
  const [showWelcome, setShowWelcome] = useState(true)
  const [openedReasons, setOpenedReasons] = useState([])
  const [letterOpen, setLetterOpen] = useState(false)
  const [giftOpen, setGiftOpen] = useState(false)
  const [candlesBlown, setCandlesBlown] = useState(false)
  const [activeScrapbook, setActiveScrapbook] = useState(null)
  const [activeLetter, setActiveLetter] = useState(null)
  const [revealedWishes, setRevealedWishes] = useState([])
  const [finaleStarted, setFinaleStarted] = useState(false)


  const handleWelcomeClick = () => {
  confetti({
    particleCount: 150,
    spread: 110,
    startVelocity: 45,
    origin: { y: 0.6 },
    colors: [
      '#ff4f9a',
      '#ff85b3',
      '#c084fc',
      '#ffd166',
      '#ffffff',
      '#ff6b6b'
    ]
  })

  // Left-side celebration
  confetti({
    particleCount: 80,
    angle: 60,
    spread: 70,
    origin: { x: 0, y: 0.7 }
  })

  // Right-side celebration
  confetti({
    particleCount: 80,
    angle: 120,
    spread: 70,
    origin: { x: 1, y: 0.7 }
  })

  // Reveal the birthday website after the celebration begins
  // Reveal the birthday website and start from the homepage
setTimeout(() => {
  setShowWelcome(false)

  window.history.replaceState(null, '', window.location.pathname)

  window.scrollTo({
    top: 0,
    behavior: 'instant'
  })
}, 1200)
}

const handleBlowCandles = () => {
  if (candlesBlown) return

  setCandlesBlown(true)

  confetti({
    particleCount: 180,
    spread: 100,
    origin: { y: 0.6 },
    colors: ['#ff85b3', '#c084fc', '#ffd166', '#ffffff']
  })
}

  const handleGiftClick = () => {
  if (giftOpen) {
    setGiftOpen(false)
    return
  }

  setGiftOpen(true)

  confetti({
    particleCount: 180,
    spread: 100,
    origin: { y: 0.6 },
    colors: ['#f4a6c1', '#c9a7eb', '#ffd166', '#ffffff', '#e88caf'],
  })

  setTimeout(() => {
    confetti({
      particleCount: 100,
      angle: 60,
      spread: 70,
      origin: { x: 0 },
    })

    confetti({
      particleCount: 100,
      angle: 120,
      spread: 70,
      origin: { x: 1 },
    })
  }, 300)
}



  const handleFinale = () => {
    setFinaleStarted(true)
    confetti({
      particleCount: 220,
      spread: 120,
      startVelocity: 48,
      origin: { y: 0.65 },
      colors: ['#ff4f9a', '#ff85b3', '#c084fc', '#ffd166', '#ffffff']
    })
    setTimeout(() => {
      confetti({ particleCount: 120, angle: 60, spread: 80, origin: { x: 0, y: 0.7 } })
      confetti({ particleCount: 120, angle: 120, spread: 80, origin: { x: 1, y: 0.7 } })
    }, 350)
  }

  const revealWish = (index) => {
    setRevealedWishes(previous =>
      previous.includes(index) ? previous : [...previous, index]
    )
  }

  // MUSIC PLAYER STATE
  const audioRef = useRef(null)
  const [musicPlaying, setMusicPlaying] = useState(false)

  const toggleMusic = async () => {
    if (!audioRef.current) return

    if (musicPlaying) {
      audioRef.current.pause()
      setMusicPlaying(false)
    } else {
      try {
        await audioRef.current.play()
        setMusicPlaying(true)
      } catch (error) {
        console.error('Unable to play music:', error)
        setMusicPlaying(false)
      }
    }
  }

  // BIRTHDAY COUNTDOWN
  useEffect(() => {
    const updateCountdown = () => {
      const target = new Date(2026, 10, 30, 0, 0, 0).getTime()
      const difference = target - Date.now()

      if (difference <= 0) {
        setTimeLeft({ expired: true })
        return
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      })
    }

    updateCountdown()
    const timer = setInterval(updateCountdown, 1000)

    return () => clearInterval(timer)
  }, [])

  // 20 REASONS INTERACTION
  const toggleReason = (index) => {
    setOpenedReasons(previous =>
      previous.includes(index)
        ? previous.filter(item => item !== index)
        : [...previous, index]
    )
  }

  return (
  <>
    {showWelcome && (
      <motion.div
        className="welcome-screen"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="welcome-card"
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="welcome-heart">💗</div>

          <span className="eyebrow">
            A LITTLE SURPRISE FOR YOU
          </span>

          <h1>
            Hey, Sreehitha! ✨
          </h1>

          <p>
            A little surprise for someone who makes life
            brighter, louder, happier and a whole lot more fun.
          </p>

          <p className="welcome-telugu">
            నీ నవ్వు ఎప్పుడూ ఇలాగే ఉండాలి! ❤️
          </p>

          <motion.button
            className="primary-btn welcome-button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleWelcomeClick}
          >
            Let's Celebrate! 🎉
          </motion.button>

          <p className="welcome-footer">
  With endless love,
  <br />
  Your elder sister,
  <br />
  <strong>Karanam Sai Pranavi</strong>
  <br />
  <br />
  To my dearest sister,
  <br />
  <strong>Karanam Sreehitha</strong> 💗
</p>
        </motion.div>
      </motion.div>
    )}

    <main>

      {/* FLOATING HEARTS AND PETALS */}
      <div className="floating-decorations" aria-hidden="true">
        {Array.from({ length: 18 }, (_, index) => (
          <span
            key={index}
            className={`floating-item floating-item-${index % 3}`}
            style={{
              left: `${(index * 37) % 100}%`,
              animationDelay: `${(index % 8) * 1.7}s`,
              animationDuration: `${12 + (index % 6) * 2}s`
            }}
          >
            {['♡', '✿', '♥'][index % 3]}
          </span>
        ))}
      </div>

      {/* BACKGROUND MUSIC */}
      <audio
        ref={audioRef}
        src="/audio/birthday-music.mp3"
        loop
        preload="none"
        onEnded={() => setMusicPlaying(false)}
        onPause={() => setMusicPlaying(false)}
        onPlay={() => setMusicPlaying(true)}
      />

      {/* FLOATING MUSIC BUTTON */}
      <button
        className="music-button"
        onClick={toggleMusic}
        aria-label={musicPlaying ? 'Pause music' : 'Play music'}
        title={musicPlaying ? 'Pause music' : 'Play music'}
      >
        {musicPlaying ? <FaMusic /> : <FaVolumeMute />}
        <span>{musicPlaying ? 'Music On' : 'Play Music'}</span>
      </button>

      {/* NAVIGATION */}
      <nav className="birthday-nav">
        <a href="#home" className="brand">
          With Love, Sreehitha <FaHeart />
        </a>

        <div className="nav-links">
          <a href="#letter">A Letter</a>
          <a href="#memories">Memories</a>
          <a href="#reasons">20 Reasons</a>
          <a href="#scrapbook">Scrapbook</a>
          <a href="#open-when">Letters</a>
          <a href="#wishes">20 Wishes</a>
          <a href="#surprise">Surprise</a>
        </div>
      </nav>

      {/* WELCOME SECTION */}
      <section id="home" className="hero-section">

        <div className="floating-heart heart-one">♡</div>
        <div className="floating-heart heart-two">♥</div>
        <div className="floating-heart heart-three">✿</div>

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <span className="eyebrow">
            A LITTLE SURPRISE MADE WITH LOVE
          </span>

          <h1>
            It's Almost Your<br />
            <span>20th Birthday!</span>
          </h1>

          <p className="hero-name">
            Dear Karanam Sreehitha ♡
          </p>

          <p className="hero-description">
            Twenty years of smiles, memories, madness and magic.
            This little corner of the internet belongs entirely to you.
          </p>

          <div className="countdown">
            <p className="countdown-label">
              THE BIG DAY IS COMING IN
            </p>

            {timeLeft.expired ? (
              <h2>It's your birthday! 🎂</h2>
            ) : (
              <div className="countdown-items">
                {[
                  ['days', 'Days'],
                  ['hours', 'Hours'],
                  ['minutes', 'Minutes'],
                  ['seconds', 'Seconds']
                ].map(([key, label]) => (
                  <div className="count-box" key={key}>
                    <strong>
                      {String(timeLeft[key] ?? 0).padStart(2, '0')}
                    </strong>
                    <small>{label}</small>
                  </div>
                ))}
              </div>
            )}
          </div>

          <a href="#letter" className="primary-btn">
            Open Your Surprise <FaHeart />
          </a>
        </motion.div>

        <div className="scroll-indicator">
          Scroll to explore <FaArrowDown />
        </div>
      </section>

      {/* HEARTFELT BIRTHDAY LETTER */}
      <section id="letter" className="section letter-section">

        <span className="eyebrow">
          SOME WORDS FROM MY HEART
        </span>

        <h2>A Letter For You 💌</h2>

        <p className="section-subtitle">
          Konchem love, konchem teasing, chala memories!
        </p>

        <motion.div
          className="letter-card"
          whileHover={{ y: -5 }}
        >
          <div className="letter-icon">
            <FaEnvelopeOpen />
          </div>

          {!letterOpen ? (
            <>
              <h3>To My Favourite Little Human</h3>

              <p>
                There is something special waiting inside...
              </p>

              <button
                className="primary-btn"
                onClick={() => setLetterOpen(true)}
              >
                Open My Letter ♡
              </button>
            </>
          ) : (
            <div className="letter-message">

              <h3>My Dearest Sreehitha, ❤️</h3>

              <p>
                Happy 20th Birthday, my little one! 🥹❤️
              </p>

              <p>
                I honestly don't know when you grew up so fast.
                It feels like just yesterday you were that little
                naughty girl running around, troubling everyone
                and filling our days with your endless mischief.
                And here you are, stepping into your twenties!
              </p>

              <p>
                No matter how old you grow, you will always be my
                little sister. The one I love teasing, the one I
                sometimes scold, the one I worry about, and the one
                I will always stand beside, no matter what.
              </p>

              <p>
                One thing I want you to remember is that:
                you are incredibly intelligent and capable of
                doing wonderful things. Your curiosity, your
                ability to learn and your potential are things
                I genuinely admire. Believe in yourself as much
                as I believe in you.
              </p>

              <p>
                I want you to focus on your studies, your career
                and your goals. Don't let temporary distractions
                take you away from the beautiful future you can
                create for yourself. Work hard, stay consistent,
                explore opportunities and aim BIG. I want to see
                you achieve things you once only dreamed of.
              </p>

              <p>
                Chinnaga chepthunna, nee goals meeda concentration
                pettu. Neelo chala talent undi. Nuvvu anukunte
                entha pedda heights aina reach avvagalavu.
                Never underestimate yourself, Dear!
              </p>

              <p>
                Life will not always be easy. There will be
                challenges, disappointments and moments when
                you doubt yourself. But never give up. Learn,
                grow, make mistakes, try again and keep moving
                forward. Your dreams are worth every bit of effort.
              </p>

              <p>
                And remember, you never have to face everything
                alone. Even when I scold you, argue with you or
                act like I'm annoyed, my love for you never changes.
                I'll always be your biggest supporter, cheerleader
                and elder sister.
              </p>

              <p>
                I wish you a life filled with happiness, good
                health, beautiful opportunities, genuine people
                and endless success. May you achieve everything
                your heart wishes for and much more.
              </p>

              <h3>Keep dreaming. Keep growing. Keep shining. ✨</h3>

              <p>
                Happy 20th Birthday once again, my little
                troublemaker! I am always proud of you. ❤️
              </p>

              <h3>Love you more than you know! ❤️</h3>

              <p>Forever your loving elder sister. ♡</p>

            </div>
          )}
        </motion.div>
      </section>

      {/* OPEN-WHEN LETTERS */}
      <section id="open-when" className="section open-when-section">
        <span className="eyebrow">A LITTLE LOVE FOR EVERY KIND OF DAY 💌</span>
        <h2>Open When... 💗</h2>
        <p className="section-subtitle">
          Four little notes from your elder sister, waiting for the moments you need them.
        </p>
        <div className="open-when-grid">
          {openWhenLetters.map((item, index) => (
            <motion.button
              type="button"
              className={`open-when-card ${activeLetter === index ? 'selected' : ''}`}
              key={item.title}
              onClick={() => setActiveLetter(activeLetter === index ? null : index)}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.97 }}
              aria-expanded={activeLetter === index}
            >
              <span className="open-when-icon">{item.icon}</span>
              <strong>{item.title}</strong>
              <small>{activeLetter === index ? 'Close this note' : 'Tap to open your note'}</small>
            </motion.button>
          ))}
        </div>
        {activeLetter !== null && (
          <motion.div className="open-when-message" key={activeLetter}
            initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
            <h3>{openWhenLetters[activeLetter].icon} A note for you</h3>
            <p>{openWhenLetters[activeLetter].message}</p>
            <span>With love, your Akka ❤️</span>
          </motion.div>
        )}
      </section>

      {/* MEMORY GALLERY */}
      <section id="memories" className="section memories-section">

        <span className="eyebrow">
          LITTLE MOMENTS, BIG MEMORIES
        </span>

        <h2>Our Memory Lane 📸</h2>

        <p className="section-subtitle">
          From tiny little moments to beautiful memories.
          A lifetime of togetherness, captured in pictures. ❤️
        </p>

        <div className="photo-grid">

          <div className="photo-card">
            <img
              src="/images/Sreehitha_child.jpg"
              alt="Little Sreehitha"
              className="memory-image"
            />
            <p>The Little Princess 🌸</p>
            <span className="memory-caption">
              A tiny bundle of joy who grew up to become everyone's favourite troublemaker.
            </span>
          </div>

          <div className="photo-card">
            <img
              src="/images/Me  and sister_Child.jpeg"
              alt="Sisters during childhood"
              className="memory-image"
            />
            <p>Together Since Forever 💕</p>
            <span className="memory-caption">
              Before we knew what life had planned, we already had each other.
            </span>
          </div>

          <div className="photo-card">
            <img
              src="/images/Both_Naugthy.jpeg"
              alt="Sisters sharing funny moments"
              className="memory-image"
            />
            <p>Double the Madness 😂</p>
            <span className="memory-caption">
              One picture, a hundred expressions and unlimited craziness!
            </span>
          </div>

          <div className="photo-card">
            <img
              src="/images/Naughty_moment.jpeg"
              alt="Sreehitha during a funny moment"
              className="memory-image"
            />
            <p>Our Little Trouble Maker 🎂</p>
            <span className="memory-caption">
              The mischief never ends, and I wouldn't want it any other way.
            </span>
          </div>

          <div className="photo-card">
            <img
              src="/images/Me and sister_grownup.jpeg"
              alt="Sisters growing up together"
              className="memory-image"
            />
            <p>Growing Up, Never Growing Apart ✨</p>
            <span className="memory-caption">
              We grew older, made new memories, but our bond stayed the same.
            </span>
          </div>

          <div className="photo-card">
            <img
              src="/images/family_pic.jpeg"
              alt="Our family together"
              className="memory-image"
            />
            <p>Our Forever Family ❤️</p>
            <span className="memory-caption">
              The people, the love and the memories that make life beautiful.
            </span>
          </div>

        </div>
      </section>

      {/* SISTERHOOD MEMORY VIDEO */}
<section id="our-story" className="section story-section">

  <span className="eyebrow">
    OUR LITTLE WORLD ❤️
  </span>

  <h2>Our Story, Our Memories</h2>

  <p className="section-subtitle">
    Some moments are too precious to be forgotten.
    Some memories are too funny not to laugh about again.
    This is us. Always us. 💗
  </p>

  <motion.div
    className="story-video-card"
    initial={{ opacity: 0, y: 35 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
  >
    <video
      className="story-video"
      controls
      playsInline
      preload="metadata"
    >
      <source
        src="/videos/sreehitha-memories.mp4"
        type="video/mp4"
      />
      Your browser does not support video playback.
    </video>

    <div className="story-video-caption">
      <h3>Different phases. One forever bond. 🥹</h3>
      <p>
        From silly moments to beautiful memories,
        I'm grateful for every chapter with you.
      </p>
    </div>
  </motion.div>

</section>

      {/* INTERACTIVE DIGITAL SCRAPBOOK */}
      <section id="scrapbook" className="section scrapbook-section">
        <span className="eyebrow">A SCRAPBOOK FULL OF US 📖</span>
        <h2>Little Chapters of Our Story</h2>
        <p className="section-subtitle">
          Tap a memory to turn the page and read a little note from me.
        </p>
        <div className="scrapbook-grid">
          {scrapbookMemories.map((memory, index) => (
            <motion.button
              type="button"
              className={`scrapbook-card ${activeScrapbook === index ? 'active' : ''}`}
              key={memory.image}
              onClick={() => setActiveScrapbook(activeScrapbook === index ? null : index)}
              whileHover={{ y: -6, rotate: index % 2 === 0 ? -1 : 1 }}
              whileTap={{ scale: 0.97 }}
              aria-expanded={activeScrapbook === index}
            >
              <img src={memory.image} alt={memory.title} />
              <strong>{memory.title}</strong>
              <small>{activeScrapbook === index ? 'A memory to keep ❤️' : 'Turn this memory over ↗'}</small>
              {activeScrapbook === index && <span className="scrapbook-note">{memory.note}</span>}
            </motion.button>
          ))}
        </div>
      </section>

      {/* TWENTY REASONS */}
      <section id="reasons" className="section reasons-section">

        <span className="eyebrow">
          A LITTLE REMINDER
        </span>

        <h2>20 Reasons Why You're Special 💗</h2>

        <p className="section-subtitle">
          Tap each card to discover a little reason.
        </p>

        <div className="reasons-grid">

          {reasons.map((reason, index) => (
            <motion.button
              className={`reason-card ${
                openedReasons.includes(index) ? 'revealed' : ''
              }`}
              key={index}
              onClick={() => toggleReason(index)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              {openedReasons.includes(index) ? (
                <span>{reason}</span>
              ) : (
                <>
                  <FaHeart />
                  <strong>Reason {index + 1}</strong>
                  <small>Tap to reveal</small>
                </>
              )}
            </motion.button>
          ))}

        </div>
      </section>

      {/* INTERACTIVE BIRTHDAY CAKE */}
<section id="birthday-cake" className="section cake-section">

  <span className="eyebrow">
    MAKE A WISH, BIRTHDAY GIRL ✨
  </span>

  <h2>Twenty Candles for Twenty Beautiful Years 🎂</h2>

  <p className="section-subtitle">
    Close your eyes, make a wish and get ready for a beautiful year ahead!
  </p>

  <motion.div
    className="birthday-cake"
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
  >
    <div className="cake-candles">
      {Array.from({ length: 20 }).map((_, index) => (
        <span className="candle" key={index}>
          {!candlesBlown && (
            <span className="candle-flame">🔥</span>
          )}
        </span>
      ))}
    </div>

    <div className="cake-top"></div>
    <div className="cake-middle">💗</div>
    <div className="cake-bottom">🎀</div>
  </motion.div>

  {!candlesBlown ? (
    <button
      className="primary-btn"
      onClick={handleBlowCandles}
    >
      Make a Wish & Blow the Candles! 💨
    </button>
  ) : (
    <motion.div
      className="wish-message"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h3>Happy 20th Birthday, Sreehitha! ❤️</h3>
      <p>
        May all your wishes come true.
        You deserve every beautiful thing life has to offer!
      </p>
      <h3>Keep shining, birthday girl! ✨</h3>
    </motion.div>
  )}

</section>

      {/* JAR OF TWENTY WISHES */}
      <section id="wishes" className="section wishes-section">
        <span className="eyebrow">TWENTY WISHES FOR YOUR TWENTIES ✨</span>
        <h2>A Jar Full of Wishes</h2>
        <p className="section-subtitle">
          Pick a little star from the jar. Each one holds a wish for your beautiful new chapter.
        </p>
        <div className="wish-jar" aria-label="Jar containing twenty birthday wishes">
          <div className="wish-jar-neck"></div>
          <div className="wish-jar-body">
            {twentyWishes.map((wish, index) => (
              <button
                type="button"
                className={`wish-star ${revealedWishes.includes(index) ? 'revealed' : ''}`}
                key={index}
                onClick={() => revealWish(index)}
                aria-label={`Reveal wish ${index + 1}`}
                title={`Wish ${index + 1}`}
              >
                {revealedWishes.includes(index) ? '✓' : '✦'}
              </button>
            ))}
          </div>
        </div>
        <p className="wish-counter">{revealedWishes.length} of 20 wishes discovered</p>
        {revealedWishes.length > 0 && (
          <div className="revealed-wishes">
            {revealedWishes.map(index => (
              <motion.div className="revealed-wish" key={index}
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <strong>Wish {index + 1} ✨</strong>
                <p>{twentyWishes[index]}</p>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* FINAL BIRTHDAY GIFT */}
      <section id="surprise" className="section surprise-section">

        <span className="eyebrow">
          ONE LAST LITTLE THING
        </span>

        <h2>Your Birthday Gift 🎁</h2>

        <p className="section-subtitle">
          Something special is waiting just for you.
        </p>

        <motion.button
          className="gift-box"
          onClick={handleGiftClick}
          animate={
            giftOpen
              ? { rotate: [0, -8, 8, 0] }
              : { y: [0, -8, 0] }
          }
          transition={{
            repeat: giftOpen ? 0 : Infinity,
            duration: 2
          }}
        >
          {giftOpen ? '💝' : '🎁'}
        </motion.button>

        <button
          className="primary-btn"
          onClick={handleGiftClick}
        >
          {giftOpen ? 'Close Your Gift' : 'Unwrap Your Gift'}
        </button>

        {giftOpen && (
          <motion.div
            className="gift-message"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <h3>Happy 20th Birthday, Sreehitha! ❤️</h3>

            <p>
              This is your reminder that you are loved, cherished
              and capable of achieving beautiful things.
            </p>

            <p>
              Dream fearlessly, work towards your goals and never
              settle for less than what you deserve.
            </p>

            <p>
              No matter where life takes you, you'll always have
              your elder sister cheering for you.
            </p>

            <h2>Love you forever, Sreehitha! 🥹❤️</h2>
          </motion.div>
        )}

      </section>

      {/* GRAND BIRTHDAY FINALE */}
      <section id="finale" className="section finale-section">
        <span className="eyebrow">AND ONE LAST THING... ❤️</span>
        <motion.div className="finale-content"
          initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <div className="finale-hearts">💗 ✨ 💗</div>
          <h2>Here's to Your Beautiful 20s, Sreehitha!</h2>
          <p>
            May this decade bring you confidence to dream bigger,
            courage to try new things, people who genuinely care,
            and countless reasons to smile.
          </p>
          <p>
            No matter how old you grow or where life takes you,
            you will always have me beside you — cheering for you,
            teasing you and loving you endlessly.
          </p>
          <h3>Happy 20th Birthday, my forever little sister! 🥹❤️</h3>
          <p className="finale-signature">Forever your loving elder sister,<br /><strong>Karanam Sai Pranavi</strong></p>
          <button className="primary-btn finale-button" onClick={handleFinale}>
            {finaleStarted ? 'More love and confetti! 💖' : 'Celebrate You One More Time! 🎉'}
          </button>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="birthday-footer">

        Made with <FaHeart className="footer-heart" /> for Karanam Sreehitha

        <p>
          November 30, 2026 · A special 20th birthday ♡
        </p>

      </footer>

    </main>
  </>
  )
}

export default App
