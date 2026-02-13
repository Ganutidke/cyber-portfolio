// Matrix Effect
const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()';
const fontSize = 16;
const columns = canvas.width / fontSize;
const drops = [];

for (let x = 0; x < columns; x++) {
  drops[x] = 1;
}

function drawMatrix() {
  ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#0f0'; // Green text
  ctx.font = fontSize + 'px monospace';

  for (let i = 0; i < drops.length; i++) {
    const text = chars.charAt(Math.floor(Math.random() * chars.length));
    ctx.fillText(text, i * fontSize, drops[i] * fontSize);

    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }
    drops[i]++;
  }
}

setInterval(drawMatrix, 50);

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// Typewriter Effect
const textElement = document.getElementById('typewriter-text');
const phrases = [
  "System.initialize(SOC_Analyst);",
  "Threat_Hunting_Protocol_Active...",
  "Securing_Network_Perimeter...",
  "Welcome, User."
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

function typeWriter() {
  const currentPhrase = phrases[phraseIndex];
  
  if (isDeleting) {
    textElement.textContent = currentPhrase.substring(0, charIndex - 1);
    charIndex--;
    typeSpeed = 50;
  } else {
    textElement.textContent = currentPhrase.substring(0, charIndex + 1);
    charIndex++;
    typeSpeed = 100;
  }

  if (!isDeleting && charIndex === currentPhrase.length) {
    isDeleting = true;
    typeSpeed = 2000; // Pause at end
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    typeSpeed = 500; // Pause before next phrase
  }

  setTimeout(typeWriter, typeSpeed);
}

document.addEventListener('DOMContentLoaded', () => {
  typeWriter();
  
  // Initialize Chart.js for Skills
  const skillsCtx = document.getElementById('skillsChart').getContext('2d');
  new Chart(skillsCtx, {
    type: 'radar',
    data: {
      labels: ['Network Security', 'Incident Response', 'Malware Analysis', 'SIEM (Splunk)', 'Python/Bash', 'Forensics'],
      datasets: [{
        label: 'Skill Level',
        data: [90, 85, 75, 95, 80, 70],
        backgroundColor: 'rgba(0, 255, 0, 0.2)',
        borderColor: '#0f0',
        pointBackgroundColor: '#0f0',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: '#0f0'
      }]
    },
    options: {
      scale: {
        ticks: {
          beginAtZero: true,
          max: 100,
          display: false // Hide numbers
        },
        gridLines: {
          color: 'rgba(0, 255, 0, 0.2)'
        },
        pointLabels: {
          fontColor: '#0f0',
          fontFamily: "'Share Tech Mono', monospace"
        }
      },
      legend: {
        display: false
      }
    }
  });

  // Scroll Animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
  });
});
