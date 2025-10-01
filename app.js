// Görgetéskor animáció
    const cards = document.querySelectorAll('.card');
    window.addEventListener('scroll', () => {
      const triggerBottom = window.innerHeight * 0.85;
      cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        if (cardTop < triggerBottom) {
          card.classList.add('show');
        }
      });
    });



const navlinks = document.getElementById("navlinks");
const navul = document.getElementById("ull");
const navham = document.getElementById("ham");
const hambi = document.getElementById("hambi")

        function toggleMenu(){

        navlinks.classList.add('active');
        navul.classList.add('ulactive');
        navham.classList.add('hamactive');
        hambi.classList.add('hambiactive');

    }


    function removetoggle(){
        navlinks.classList.remove('active');
        navul.classList.remove('ulactive');
        navham.classList.remove('hamactive');
        hambi.classList.remove('hambiactive');

    }
