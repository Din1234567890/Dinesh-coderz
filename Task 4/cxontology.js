
// Jquery Accodion
//  Mobile Strategy section
    $(document).ready(function(){
      $(".accordion-headers").click(function(){
        if($(this).hasClass("active")){
          $(this).removeClass("active");
          $(this).next(".accordion-content").slideUp();
        } else {
          $(".accordion-headers").removeClass("active");
          $(".accordion-content").slideUp();
          $(this).addClass("active");
          $(this).next(".accordion-content").slideDown();
        }
      });
    });

// Mobile KPI section
        $(document).ready(function(){
      $(".KPI-header").click(function(){
        if($(this).hasClass("active")){
          $(this).removeClass("active");
          $(this).next(".KPI-content").slideUp();
        } else {
          $(".KPI-header").removeClass("active");
          $(".KPI-content").slideUp();
          $(this).addClass("active");
          $(this).next(".KPI-content").slideDown();
        }
      });
    });

    
//  $(document).ready(function () {
//     $(".slide-h").click(function () {
//         // Remove 'active' class from all buttons
//         $(".slede-h").removeClass("active");

//         // Add 'active' class to the clicked button
//         $(this).addClass("active");

//         // Hide all content areas
//         $(".slide-show").addClass("d-none").removeClass("d-block");

//         // Show the selected content area
//         const tabId = $(this).attr("onclick").match(/showTab\('(.+?)'\)/)[1];
//         $("#" + tabId).removeClass("d-none").addClass("d-block");
//     });
// });

// Strategy Section active
$(document).ready(function () {
    $(".slide-h").click(function () {
        // Remove 'active' class from all buttons
        $(".slide-h").removeClass("active");

        // Add 'active' class to the clicked button
        $(this).addClass("active");

        // Hide all content areas (entire wrapper)
        $(".slide-show").addClass("d-none").removeClass("d-block");

        // Show the selected wrapper
        const target = $(this).data("target"); // like "#content2"
        $(target).closest(".slide-show").removeClass("d-none").addClass("d-block");
    });
});

// KPI Section
$(document).ready(function () {
    $(".KPIS").click(function () {
        // Remove 'active' class from all buttons
        $(".KPIS").removeClass("active");

        // Add 'active' class to the clicked button
        $(this).addClass("active");

        // Hide all content areas (entire wrapper)
        $(".KPI-slide").addClass("d-none").removeClass("d-block");

        // Show the selected wrapper
        const target = $(this).data("target"); // like "#content2"
        $(target).closest(".KPI-slide").removeClass("d-none").addClass("d-block");
    });
});


  document.addEventListener("DOMContentLoaded", function () {
  const slides = document.querySelectorAll(".carousol");
  const leftArrow = document.getElementById("btn-prev");
  const rightArrow = document.getElementById("btn-next");
  const menuItems = document.querySelectorAll(".tab-btn");
 
  let slideIndex = 0;
 
  function showSlides(index) {
    if (index < 0) index = 0;
    if (index >= slides.length) index = slides.length - 1;
 
    leftArrow.style.display = index > 0 ? "block" : "none";
    rightArrow.style.display = index < slides.length - 1 ? "block" : "none";
 
    slides.forEach((el, i) => {
      el.classList.toggle("d-none", i !== index);
      el.classList.toggle("d-block", i === index);
    });
 
    menuItems.forEach((item, i) => {
      item.classList.toggle("active", i === index);
    });
 
    slideIndex = index;
  }
 
  function nextSlides() {
    if (slideIndex < slides.length - 1) {
      showSlides(slideIndex + 1);
    }
  }
 
  function prevSlides() {
    if (slideIndex > 0) {
      showSlides(slideIndex - 1);
    }
  }
 
  function currentSlide(n, event) {
    if (event) event.preventDefault();
    showSlides(n - 1);
  }
 
  // Make functions available for onclick in HTML
  window.nextSlides = nextSlides;
  window.prevSlides = prevSlides;
  window.currentSlide = currentSlide;
 
  // Initial state
  showSlides(slideIndex);
});