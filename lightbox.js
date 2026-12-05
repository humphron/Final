
var thumbnails = document.querySelectorAll('.thumbnail');


var lightbox = document.getElementById('lightbox');
var lightboxImg = document.getElementById('lightbox-img');
var closeBtn = document.getElementById('close-btn');


thumbnails.forEach(function(thumbnail) {
  thumbnail.addEventListener('click', function() {
    lightboxImg.src = thumbnail.src;
    lightboxImg.alt = thumbnail.alt;
    lightbox.style.display = 'flex';
  });
});



closeBtn.addEventListener('click', function() {
  lightbox.style.display = 'none';
});


lightbox.addEventListener('click', function(event) {
  if (event.target === lightbox) {
    lightbox.style.display = 'none';
  }
});
