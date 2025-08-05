window.alert(' Wecome to Restoria Restuarent!')
let index = 0;
const images =[
  "bgimg5.jpg",
  "download.jpg",
  "image7.jpg",
  "bgimg4.jpg",
  "bgimg3.jpg",
  "bgimage.jpg",
  "bgimage2.jpg"];
let Hero = document.querySelectorAll('.hero');
setInterval(() => {
  Hero.forEach(hero => {
  hero.style.backgroundImage = `url(${images[index]})`;
  });
  index = (index + 1) % images.length;
},4000);

// Counter Animation when in View
const counters = document.querySelectorAll('.counter-box .count');
let counterStarted = false;

function animateCounters() {
  if (counterStarted) return;

  counters.forEach(counter => {
    const target = parseInt(counter.textContent);
    let current = 0;
    const speed = target < 100 ? 50 : 15; // adjust speed based on number size

    const updateCount = () => {
      current += 1;
      if (current <= target) {
        counter.textContent = current + '+';
        setTimeout(updateCount, speed);
      } else {
        counter.textContent = target + '+'; // clean up formatting
      }
    };

    updateCount();
  });

  counterStarted = true;
}

// Trigger animation on scroll
function isInViewport(elem) {
  const rect = elem.getBoundingClientRect();
  return (
    rect.top < window.innerHeight &&
    rect.bottom > 0
  );
}

window.addEventListener('scroll', () => {
  const section = document.querySelector('.counter-grid');
  if (isInViewport(section)) {
    animateCounters();
  }
});

// Show the button when scrolled down
window.onscroll = function () {
  let topBtn = document.getElementById("topBtn");
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
};

// Scroll to top smoothly
function topFunction() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}
