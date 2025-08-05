// Smooth scrolling
function scrollToSection(sectionId) {
  document.getElementById(sectionId).scrollIntoView({
    behavior: "smooth",
  })
}

// Crear partículas flotantes
function createFloatingHearts() {
  const heartsContainer = document.getElementById("floatingHearts")
  const hearts = ["💕", "💖", "💗", "💝", "✨", "🌟", "💫"]

  setInterval(() => {
    const heart = document.createElement("div")
    heart.className = "heart-particle"
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)]
    heart.style.left = Math.random() * 100 + "%"
    heart.style.animationDuration = Math.random() * 3 + 5 + "s"
    heart.style.fontSize = Math.random() * 10 + 15 + "px"

    heartsContainer.appendChild(heart)

    setTimeout(() => {
      heart.remove()
    }, 8000)
  }, 2000)
}

// Animar barras de habilidades cuando entren en viewport
function animateSkillBars() {
  const skillBars = document.querySelectorAll(".skill-progress")

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const width = entry.target.getAttribute("data-width")
        entry.target.style.width = width + "%"
      }
    })
  })

  skillBars.forEach((bar) => observer.observe(bar))
}

// Mini juego de preguntas
let currentQuestion = 1
let answers = {}

function setupQuiz() {
  const options = document.querySelectorAll(".option")

  options.forEach((option) => {
    option.addEventListener("click", function () {
      const questionId = this.closest(".question").id
      const answer = this.getAttribute("data-answer")
      answers[questionId] = answer

      // Animar la selección
      this.style.background = "linear-gradient(45deg, #ec4899, #8b5cf6)"
      this.style.color = "white"

      setTimeout(() => {
        nextQuestion()
      }, 500)
    })
  })
}

function nextQuestion() {
  const currentQ = document.getElementById(`question${currentQuestion}`)
  currentQuestion++

  if (currentQuestion <= 2) {
    const nextQ = document.getElementById(`question${currentQuestion}`)
    currentQ.classList.remove("active")
    nextQ.classList.add("active")
  } else {
    showResult()
  }
}

function showResult() {
  const currentQ = document.getElementById(`question${currentQuestion - 1}`)
  const result = document.getElementById("result")

  currentQ.classList.remove("active")
  result.classList.add("active")
}

function restartQuiz() {
  currentQuestion = 1
  answers = {}

  // Reset all questions
  document.querySelectorAll(".question").forEach((q) => q.classList.remove("active"))
  document.getElementById("result").classList.remove("active")
  document.getElementById("question1").classList.add("active")

  // Reset option styles
  document.querySelectorAll(".option").forEach((option) => {
    option.style.background = ""
    option.style.color = ""
  })
}

// Test de Primera Cita
let currentDateQuestion = 1
let dateAnswers = {}

function setupDateTest() {
  const dateOptions = document.querySelectorAll(".date-option")

  dateOptions.forEach((option) => {
    option.addEventListener("click", function () {
      const questionId = this.closest(".date-question").id
      const answer =
        this.getAttribute("data-date") || this.getAttribute("data-comfort") || this.getAttribute("data-ending")
      dateAnswers[questionId] = answer

      // Animar la selección
      this.style.background = "linear-gradient(45deg, #10b981, #34d399)"
      this.style.color = "white"

      setTimeout(() => {
        nextDateQuestion()
      }, 500)
    })
  })
}

function nextDateQuestion() {
  const currentQ = document.getElementById(`dateQ${currentDateQuestion}`)
  currentDateQuestion++

  if (currentDateQuestion <= 3) {
    const nextQ = document.getElementById(`dateQ${currentDateQuestion}`)
    currentQ.classList.remove("active")
    nextQ.classList.add("active")
  } else {
    showDateResult()
  }
}

function showDateResult() {
  const currentQ = document.getElementById(`dateQ${currentDateQuestion - 1}`)
  const result = document.getElementById("dateResult")
  const resultText = document.getElementById("dateResultText")

  // Generar mensaje personalizado basado en respuestas
  let message = "Basándome en tus respuestas, puedo ver que valoras "

  if (dateAnswers.dateQ2 === "genuine") {
    message += "la autenticidad y las conexiones reales. "
  } else if (dateAnswers.dateQ2 === "humor") {
    message += "el humor y la risa natural. "
  } else if (dateAnswers.dateQ2 === "listen") {
    message += "ser escuchada y comprendida. "
  }

  message += "¡Coincidimos perfectamente! Ya estoy imaginando nuestra primera cita... 💕"

  resultText.textContent = message

  currentQ.classList.remove("active")
  result.classList.add("active")

  // Crear corazones especiales
  createSpecialHearts()
}

function restartDateTest() {
  currentDateQuestion = 1
  dateAnswers = {}

  // Reset all questions
  document.querySelectorAll(".date-question").forEach((q) => q.classList.remove("active"))
  document.getElementById("dateResult").classList.remove("active")
  document.getElementById("dateQ1").classList.add("active")

  // Reset option styles
  document.querySelectorAll(".date-option").forEach((option) => {
    option.style.background = ""
    option.style.color = ""
  })
}

function createSpecialHearts() {
  const specialHearts = ["💕", "💖", "💗", "💝", "💘"]

  for (let i = 0; i < 15; i++) {
    setTimeout(() => {
      const heart = document.createElement("div")
      heart.style.position = "fixed"
      heart.style.left = Math.random() * 100 + "%"
      heart.style.top = "100%"
      heart.style.fontSize = "2rem"
      heart.style.zIndex = "9999"
      heart.style.pointerEvents = "none"
      heart.textContent = specialHearts[Math.floor(Math.random() * specialHearts.length)]
      heart.style.animation = "specialHeartFloat 3s ease-out forwards"

      document.body.appendChild(heart)

      setTimeout(() => {
        heart.remove()
      }, 3000)
    }, i * 200)
  }
}

// Respuestas finales
function showResponse(type) {
  const responseMessage = document.getElementById("responseMessage")
  let message = ""

  switch (type) {
    case "accept":
      message = "🎉 ¡INCREÍBLE! Sabía que tenías buen gusto. Preparando el primer plan sorpresa... 💕"
      break
    case "reject":
      message =
        "🤔 Mmm... ¿estás segura? Mi algoritmo de compatibilidad dice que somos un match perfecto. ¿Qué tal si revisas las promesas que sí puedo cumplir? 😉✨"
      break
  }

  responseMessage.textContent = message
  responseMessage.classList.add("show")

  // Crear confeti si acepta
  if (type === "accept") {
    createConfetti()
  }
}

// Crear efecto confeti
function createConfetti() {
  const colors = ["#ec4899", "#8b5cf6", "#10b981", "#f59e0b"]
  const confettiContainer = document.createElement("div")
  confettiContainer.style.position = "fixed"
  confettiContainer.style.top = "0"
  confettiContainer.style.left = "0"
  confettiContainer.style.width = "100%"
  confettiContainer.style.height = "100%"
  confettiContainer.style.pointerEvents = "none"
  confettiContainer.style.zIndex = "9999"
  document.body.appendChild(confettiContainer)

  for (let i = 0; i < 50; i++) {
    const confetti = document.createElement("div")
    confetti.style.position = "absolute"
    confetti.style.width = "10px"
    confetti.style.height = "10px"
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)]
    confetti.style.left = Math.random() * 100 + "%"
    confetti.style.top = "-10px"
    confetti.style.borderRadius = "50%"
    confetti.style.animation = `confettiFall ${Math.random() * 3 + 2}s linear forwards`

    confettiContainer.appendChild(confetti)
  }

  // Limpiar después de la animación
  setTimeout(() => {
    document.body.removeChild(confettiContainer)
  }, 5000)
}

// Agregar CSS para animación de confeti
const confettiStyle = document.createElement("style")
confettiStyle.textContent = `
    @keyframes confettiFall {
        to {
            transform: translateY(100vh) rotate(720deg);
        }
    }
`
document.head.appendChild(confettiStyle)

// Animar tarjetas de conquista
function animateConquestCards() {
  const cards = document.querySelectorAll(".conquest-card")

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.animation = "fadeInUp 0.6s ease-out forwards"
        }, index * 100)
      }
    })
  })

  cards.forEach((card) => observer.observe(card))
}

// Animar promesas
function animatePromises() {
  const promises = document.querySelectorAll(".promise-item")

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.animation = "slideInLeft 0.8s ease-out forwards"
        }, index * 200)
      }
    })
  })

  promises.forEach((promise) => observer.observe(promise))
}

// Inicializar todo cuando cargue la página
document.addEventListener("DOMContentLoaded", () => {
  createFloatingHearts()
  animateSkillBars()
  setupQuiz()
  setupDateTest()
  animateConquestCards() // Añadir esta línea
  animatePromises() // Añadir esta línea

  // Animar elementos al hacer scroll
  const animateOnScroll = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.animation = "fadeInUp 0.8s ease-out forwards"
      }
    })
  })

  // Observar secciones para animarlas
  document.querySelectorAll("section").forEach((section) => {
    animateOnScroll.observe(section)
  })
})

// Efecto parallax suave en el hero
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  const hero = document.querySelector(".hero")
  if (hero) {
    hero.style.transform = `translateY(${scrolled * 0.5}px)`
  }
})

// Añadir al final del archivo, después del confettiStyle
const specialHeartsStyle = document.createElement("style")
specialHeartsStyle.textContent = `
    @keyframes specialHeartFloat {
        0% {
            transform: translateY(0) scale(0);
            opacity: 0;
        }
        50% {
            transform: translateY(-50vh) scale(1);
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) scale(0);
            opacity: 0;
        }
    }
`
document.head.appendChild(specialHeartsStyle)

// Añadir al final del archivo, después del specialHeartsStyle
const newAnimationsStyle = document.createElement("style")
newAnimationsStyle.textContent = `
    @keyframes slideInLeft {
        from {
            opacity: 0;
            transform: translateX(-50px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
`
document.head.appendChild(newAnimationsStyle)
