
        const sections = document.querySelectorAll('.section');
        const prevBtn = document.getElementById('prev');
        const nextBtn = document.getElementById('next');
        let currentIndex = 0;

        function updateSection(direction) {
            sections[currentIndex].classList.remove('active');
            if (direction === 'next') {
                currentIndex = (currentIndex + 1) % sections.length;
            } else {
                currentIndex = (currentIndex - 1 + sections.length) % sections.length;
            }
            sections[currentIndex].classList.add('active');
        }

        prevBtn.addEventListener('click', () => updateSection('prev'));
        nextBtn.addEventListener('click', () => updateSection('next'));


        document.querySelectorAll('.arc-container').forEach(container => {
            const images = container.querySelectorAll('img');
            const numImages = images.length;
          
            const radius = 500; 
const maxAngle = 90;
const angleStep = (2 * maxAngle) / (numImages - 1);

images.forEach((img, i) => {
    const angle = -maxAngle + i * angleStep;
    img.style.transform = `translate(-50%, -50%) rotateY(${angle}deg) translateZ(${radius}px)`;
    img.dataset.original = img.style.transform; 
    img.addEventListener('click', toggleZoom);
});

        });

      
        function toggleZoom(e) {
    const img = e.target;
    const container = img.parentNode;
    const radius = 500; 

    if (img.classList.contains('zoomed')) {
     
        img.classList.remove('zoomed');
        img.style.transform = img.dataset.original;

     
        Array.from(container.children).forEach(sib => {
            sib.style.opacity = '1';
        });
    } else {
      
        Array.from(container.children).forEach(sib => {
            if (sib !== img) {
                sib.classList.remove('zoomed');
                sib.style.transform = sib.dataset.original;
                sib.style.opacity = '0.3'; 
            }
        });
       
        img.dataset.original = img.style.transform;
        img.style.transform = `translate(-50%, -50%) translateZ(${radius}px) scale(2) rotateY(0deg)`;
        img.classList.add('zoomed');
    }
}
  document.querySelectorAll('.arc-container').forEach(container => {
    const images = container.querySelectorAll('img');
    const numImages = images.length;
    const radius = 500;
    const maxAngle = 90;
    const angleStep = (2 * maxAngle) / (numImages - 1);
    let rotation = 0; 


    images.forEach((img, i) => {
        const angle = -maxAngle + i * angleStep;
        const transform = `translate(-50%, -50%) rotateY(${angle}deg) translateZ(${radius}px)`;
        img.style.transform = transform;
        img.dataset.original = transform; 
        img.addEventListener('click', toggleZoom);
    });

   
    setInterval(() => {
        rotation += 0.2; 
        images.forEach((img, i) => {
            if (!img.classList.contains('zoomed')) {
                const angle = -maxAngle + i * angleStep + rotation;
                img.style.transform = `translate(-50%, -50%) rotateY(${angle}deg) translateZ(${radius}px)`;
                img.dataset.original = img.style.transform;
            }
        });
    }, 50); 
});
