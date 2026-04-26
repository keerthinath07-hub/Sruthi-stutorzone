document.addEventListener('DOMContentLoaded', () => {
  
  // --- 1. Background Init ---
  // Particles removed for professional theme


  // --- 2. Navbar & Mobile Menu ---
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    // Navbar Shrink
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Back to top visible
    if (window.scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const spans = hamburger.querySelectorAll('span');
    if (navLinks.classList.contains('active')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    }
  });

  // Close mobile menu when clicking a link
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      const spans = hamburger.querySelectorAll('span');
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    });
  });

  // Back to top click
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // --- 3. Scroll Reveal Animation ---
  const revealElements = document.querySelectorAll('.about-card, .course-card, .summer-card, .why-card, .contact-card');
  
  revealElements.forEach(el => {
    el.classList.add('reveal');
  });

  const revealOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const revealOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('active');
      observer.unobserve(entry.target);
    });
  }, revealOptions);

  revealElements.forEach(el => {
    revealOnScroll.observe(el);
  });

  // --- 4. Interactive Quiz ---
  const quizData = [
    {
      question: "Which of these is not a primary color?",
      options: ["Red", "Blue", "Green", "Yellow"],
      correct: 2 // Green is a secondary color in traditional art (though primary in light)
    },
    {
      question: "What does 'C' in C Programming stand for?",
      options: ["Computer", "Code", "It's just the letter C", "Compile"],
      correct: 2 // It was developed after 'B' language
    },
    {
      question: "Which Tamil letter is the first vowel?",
      options: ["ஆ", "அ", "இ", "ஈ"],
      correct: 1 // அ
    }
  ];

  let currentQuestion = 0;
  let score = 0;

  const questionEl = document.getElementById('quizQuestion');
  const optionsEl = document.getElementById('quizOptions');
  const resultEl = document.getElementById('quizResult');
  const nextBtn = document.getElementById('quizNext');
  const restartBtn = document.getElementById('quizRestart');
  const progressBar = document.getElementById('progressBar');

  function loadQuiz() {
    // Reset state
    optionsEl.innerHTML = '';
    resultEl.style.display = 'none';
    nextBtn.style.display = 'none';
    restartBtn.style.display = 'none';
    
    // Update progress
    progressBar.style.width = `${((currentQuestion) / quizData.length) * 100}%`;

    if (currentQuestion >= quizData.length) {
      showFinalResult();
      return;
    }

    const currentQuizData = quizData[currentQuestion];
    questionEl.innerText = currentQuizData.question;

    currentQuizData.options.forEach((option, index) => {
      const button = document.createElement('button');
      button.classList.add('quiz-option');
      button.innerHTML = `${option} <span></span>`;
      button.addEventListener('click', () => selectAnswer(button, index));
      optionsEl.appendChild(button);
    });
  }

  function selectAnswer(button, index) {
    // Disable all options
    const allOptions = optionsEl.querySelectorAll('.quiz-option');
    allOptions.forEach(btn => {
      btn.style.pointerEvents = 'none';
    });

    const correctIndex = quizData[currentQuestion].correct;

    if (index === correctIndex) {
      button.classList.add('correct');
      button.querySelector('span').innerText = '✓';
      score++;
      resultEl.innerText = "🎉 Correct! Great job!";
      resultEl.style.color = "#166534";
    } else {
      button.classList.add('wrong');
      button.querySelector('span').innerText = '✗';
      allOptions[correctIndex].classList.add('correct');
      allOptions[correctIndex].querySelector('span').innerText = '✓';
      resultEl.innerText = "Oops! That's not right.";
      resultEl.style.color = "#991b1b";
    }

    resultEl.style.display = 'block';
    nextBtn.style.display = 'block';
  }

  nextBtn.addEventListener('click', () => {
    currentQuestion++;
    loadQuiz();
  });

  function showFinalResult() {
    questionEl.innerText = "Quiz Completed!";
    optionsEl.innerHTML = '';
    progressBar.style.width = '100%';
    
    resultEl.style.display = 'block';
    if (score === quizData.length) {
      resultEl.innerText = `🏆 Perfect Score! You got ${score}/${quizData.length} correct.`;
      resultEl.style.color = "#10b981";
    } else {
      resultEl.innerText = `You scored ${score} out of ${quizData.length}. Keep learning!`;
      resultEl.style.color = "#4f46e5";
    }
    
    nextBtn.style.display = 'none';
    restartBtn.style.display = 'block';
  }

  restartBtn.addEventListener('click', () => {
    currentQuestion = 0;
    score = 0;
    loadQuiz();
  });

  // Initialize quiz
  if (questionEl) {
    loadQuiz();
  }

  // --- 5. Contact Form Submission ---
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = document.getElementById('formSubmit');
      submitBtn.innerText = "Sending...";
      submitBtn.style.opacity = '0.7';
      
      // Simulate API call
      setTimeout(() => {
        contactForm.reset();
        submitBtn.innerText = "Send Inquiry 🚀";
        submitBtn.style.opacity = '1';
        formSuccess.style.display = 'block';
        
        setTimeout(() => {
          formSuccess.style.display = 'none';
        }, 5000);
      }, 1500);
    });
  }

  // --- 6. Active Nav Link on Scroll ---
  const sections = document.querySelectorAll('section');
  
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollY >= (sectionTop - 200)) {
        current = section.getAttribute('id');
      }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').includes(current)) {
        link.classList.add('active');
      }
    });
  });

  // --- 7. Card Effects ---
  // Tilt removed for clean, professional hover states via CSS

});
