
let currentIndex = 0;
const track = document.getElementById('sliderTrack');
const totalSlides = track.children.length;

function updateSlide() {
  track.style.transform = `translateX(-${currentIndex * 100}%)`;
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % totalSlides;
  updateSlide();
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
  updateSlide();
}


function toggleDarkById() {
  const box = document.getElementById("myBox");
  box.classList.toggle("dark");
}





function toggleDarkMode() {
  document.body.classList.add("dark-mode");
  const box = document.getElementById("myBox");
  box.classList.add("dark-mode");
  box.style.color="black"

 
}







let a=document.getElementById("g")
let b=document.getElementById("k")


function js(){


  if(b.innerHTML === "Dark Mode"){
    document.body.style.backgroundColor="white"
    a.style.backgroundColor="white"
    b.innerHTML="Light Mode"
   
   
   
   
    }

    else if(b.innerHTML === "Light Mode"){
      document.body.style.backgroundColor="black"
      a.style.backgroundColor="white"
      b.innerHTML="Light Mode"
     
     
     
     
      }




}









