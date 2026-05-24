$(function() {



    let searchInput = document.querySelector('#search');
let searchPopup = document.querySelector('#searchPopup');
let mobileSearchIcon = document.querySelector('.mobile-footer-search');

const toggleSearchPopup = () => {
        searchPopup.classList.toggle('search_active');
}

searchInput.addEventListener('click', toggleSearchPopup);
mobileSearchIcon.addEventListener('click', toggleSearchPopup); 

searchPopup.addEventListener('click', function(e) {
    if(e.target.classList.contains('search_active')) {
        searchPopup.classList.remove('search_active');      
    }
})

$('#heroSection .hero-slider').slick({
    dots: true,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 2000,
    prevArrow: '<button type="button" class="slick-prev hero-slider-arrow"><iconify-icon  class="icon-wrap d-flex align-items-center justify-content-center" icon="solar:arrow-left-linear"></iconify-icon></button>',
    nextArrow: '<button type="button" class="slick-next hero-slider-arrow"><iconify-icon  class="icon-wrap d-flex align-items-center justify-content-center" icon="solar:arrow-right-linear"></iconify-icon></button>',
});


})
