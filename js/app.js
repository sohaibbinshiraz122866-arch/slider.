
$(document).ready(function(){
  $('.your-class').slick({
    slidesToShow: 3,
    slidesToScroll: 3,
    autoplay: true,
     autoplaySpeed: 2500,
     pauseOnHover: true,
     prevArrow: $(`.leftArrow`),
     nextArrow: $(`.rightArrow`),
     centerMode: true,
     centerPadding: '0px', 
     dots: true,
     dotsClass: `my-dots`,
  });
});