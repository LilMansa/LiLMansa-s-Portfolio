/*=============== SHOW & CLOSE MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

/* Show menu */
if(navToggle){
   navToggle.addEventListener('click', () =>{
      navMenu.classList.add('show-menu')
   })
}

/* Hide menu */
if(navClose){
   navClose.addEventListener('click', () =>{
      navMenu.classList.remove('show-menu')
   })
}

/*=============== REMOVE MOBILE MENU ===============*/
const navLink = document.querySelectorAll('.nav__link, .nav__contact')

const linkAction = () =>{
   const navMenu = document.getElementById('nav-menu')
   // When we click on each nav__link, we remove the show-menu class
   navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*=============== HOME TEXT CIRCULAR ===============*/
const homeText = document.getElementById('home-text'),
   letters = homeText.textContent.trim().split(''),
   angleStep = 360 / letters.length;
   homeText.textContent = ''
   letters.forEach((char, i) => {
      const span = document.createElement('span')
      span.textContent = char
      span.style.transform = `rotate(${i * angleStep}deg)`
      homeText.appendChild(span)
   })

/*=============== HOME TYPED JS ===============*/
const typedHome = new Typed('#home-typed',{
   strings: ['Web Developer','Database Developer','Professional Resume Writer'],
   typeSpeed:50,
   backspeed:25,
   backDelay:2000,
   loop:true,
})

/*=============== CHANGE HEADER STYLES ===============*/
const scrollHeader = () =>{
   const header = document.getElementById('header')
   this.scrollY >= 50 ? header.classList.add('scroll-header')
                      :header.classList.remove('scroll-header')
}
window.addEventListener('scroll',scrollHeader)
/*=============== SWIPER WORK ===============*/ 
const swiperWork = new Swiper('.work__swiper',{
   loop:true,
   pagination: {
      el: '.swiper-pagination',
      clickable: true,
   },
   autoplay: {
      delay: 7000,
      disableOnInteraction: false,
   }
})
/*=============== SERVICES ACCORDION ===============*/ 
const servicesCards = document.querySelectorAll('.services__card');
const servicesButtons = document.querySelectorAll('.services__button');

servicesButtons.forEach(button => {
   button.addEventListener('click', () => {
      const currentCard = button.closest('.services__card');
      const isOpen = currentCard.classList.contains('services-open');

      // Close all cards first
      servicesCards.forEach(card => {
         card.classList.replace('services-open', 'services-close');
      });

      // If the clicked card was closed, open it
      if(!isOpen){
         currentCard.classList.replace('services-close', 'services-open');
      }
   });
});

/*=============== TESTIMONIALS OF DUPLICATE CARDS ===============*/ 
const tracks = document.querySelectorAll('.testimonials__content')
tracks.forEach(track =>{
   const cards = [...track.children]
   for (const card of cards) {
      track.appendChild(card.cloneNode(true))
   }
})
/*=============== CONTACT EMAIL JS ===============*/ 
/*=============== CONTACT EMAIL JS ===============*/ 
const contactForm = document.getElementById('contact-form'),
      contactMessage = document.getElementById('contact-message');

const sendEmail = async (e) => {
   e.preventDefault();
   
   // Remove any existing classes first
   contactMessage.classList.remove('show', 'success', 'error');

   try {
      await emailjs.sendForm('service_2bkp2rs', 'template_678b8op', '#contact-form', 'aixJCUT4TZuK0Gkc3');
      
      // Setup Success Message
      contactMessage.textContent = 'Message sent successfully to LilMansa team. Thankyou for you response. ✅';
      contactMessage.classList.add('show', 'success');
      
   } catch (error) {
      // Setup Error Message
      contactMessage.textContent = "Error! Message failed to send to LilMansa's team. Please try again later. ⚠️";
      contactMessage.classList.add('show', 'error');
   }
   
   // Automatically hide the pop-up after 5 seconds (5000 milliseconds)
   setTimeout(() => {
      contactMessage.classList.remove('show', 'success', 'error');
   }, 5000);
};

contactForm.addEventListener('submit', sendEmail);
// Removed the extra } that was here
/*=============== SHOW SCROLL UP ===============*/ 
const scrollUp = () =>{
	const scrollUp = document.getElementById('scroll-up')
   // Add the .scroll-header class if the bottom scroll of the viewport is greater than 350
	this.scrollY >= 350 ? scrollUp.classList.add('show-scroll')
						     : scrollUp.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollUp)

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll('section[id]')

// Link the ID of each section (section id="home") to each link (a href="#home") 
// and activate the link with the class .active-link
const scrollActive = () => {
   // We get the position by scrolling down
   const scrollY = window.scrollY

   sections.forEach(section => {
      const id = section.id, // id of each section
            top = section.offsetTop - 50, // Distance from the top edge
            height = section.offsetHeight, // Element height
            link = document.querySelector('.nav__menu a[href*=' + id + ']') // id nav link

      if(!link) return

      link.classList.toggle('active-link', scrollY > top && scrollY <= top + height)
   })
}
window.addEventListener('scroll', scrollActive)

/*=============== CUSTOM CURSOR ===============*/
/*=============== CUSTOM CURSOR ===============*/
const cursor = document.querySelector('.cursor')
let mouseX = 0, mouseY = 0

const cursorMove = () => {
   cursor.style.left = `${mouseX}px`
   cursor.style.top = `${mouseY}px`
   cursor.style.transform = 'translate(-50%, -50%)'
   requestAnimationFrame(cursorMove)
}

document.addEventListener('mousemove', (e) => {
   mouseX = e.clientX
   mouseY = e.clientY // ✅ Fixed the typo here
})

// ✅ Call the function once to start the animation loop
cursorMove()
const a = document.querySelectorAll('a')
a.forEach(item => {
   item.addEventListener('mouseover', () => {
      cursor.classList.add('hide-cursor')
   })
   item.addEventListener('mouseleave',() => {
      cursor.classList.remove('hide-cursor')
   })
})
/*=============== SCROLLREVEAL ANIMATION ===============*/
const sr = ScrollReveal({
   origin:'bottom',
   distance: '60px',
   duration: 1200,
   delay: 300,
   easing: 'cubic-bezier(0.34,1.56,0.64,1)',
   //reset true
})
sr.reveal(`.home__subtitle`,{delay:600})
sr.reveal(`.home__title`,{delay:600})
sr.reveal(`.home__description`,{delay:900})
sr.reveal(`.home__box-1`,{delay:1200,rotate:{z:-20}})
sr.reveal(`.home__box-2`,{delay:1300,rotate:{z:-30}})
sr.reveal(`.home__box-3`,{delay:1400,rotate:{z:-40}})
sr.reveal(`.home__circle`,{delay:1400,rotate:{z:-40}})
sr.reveal(`.about__title`)
sr.reveal(`.about__description`,{delay:600})
sr.reveal(`.home__button`,{delay:900})
sr.reveal(`.work__swiper`)
sr.reveal(`.services__card:nth-child(odd)`,{interval:200,origin:'left',distance:'100px'})
sr.reveal(`.services__card:nth-child(even)`,{interval:200,origin:'right',distance:'100px'})
sr.reveal(`.skills__description`)
sr.reveal(`.skills__card`,{delay:600, interval: 200})
sr.reveal(`.skills__profession`,{delay:900})
sr.reveal(`.skills__list`,{delay:1200,interval:200})
sr.reveal(`.testimonials__container`)
sr.reveal(`.contact__form`)
sr.reveal(`.contact__link`,{delay:600,interval:200})
sr.reveal(`.footer__container`)