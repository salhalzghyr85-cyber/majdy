
// Simple slider
let current = 0;
function showSlide(idx){
  const slides = document.querySelectorAll('.slide');
  slides.forEach((s,i)=> s.classList.toggle('active', i === idx));
}
function nextSlide(){
  const slides = document.querySelectorAll('.slide');
  current = (current + 1) % slides.length;
  showSlide(current);
}
document.addEventListener('DOMContentLoaded', ()=>{
  showSlide(0);
  setInterval(nextSlide, 1000);
});

// Simple form validation feedback (HTML5 handles validity)
function enhanceValidation(form){
  form.addEventListener('submit', (e)=>{
    if(!form.checkValidity()){
      e.preventDefault();
      alert('يرجى التأكد من صحة جميع الحقول.');
    }
  });
}
document.addEventListener('DOMContentLoaded', ()=>{
  document.querySelectorAll('form.needs-validation').forEach(enhanceValidation);
});
