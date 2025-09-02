 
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



// $(document).ready(function () {
//     let currentIndex = 0; // Track the current slide index
//     const slides = $(".carousol"); // Select all slides
//     const totalSlides = slides.length;

//     // Function to show the current slide
//     function showSlide(index) {
//         slides.addClass("d-none").removeClass("d-block"); // Hide all slides
//         $(slides[index]).removeClass("d-none").addClass("d-block"); // Show the active slide
//     }

//     // Event listener for the Previous button
//     $(".btn-prev").click(function () {
//         currentIndex = (currentIndex - 1 + totalSlides) % totalSlides; // Loop back to the last slide
//         showSlide(currentIndex);
//     });

//     // Event listener for the Next button
//     $(".btn-next").click(function () {
//         currentIndex = (currentIndex + 1) % totalSlides; // Loop back to the first slide
//         showSlide(currentIndex);
//     });

//     // Show the first slide initially
//     showSlide(currentIndex);
// });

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







// document.addEventListener('DOMContentLoaded', function () {
//   const slides = Array.from(document.querySelectorAll('.carousol'));
//   const prevBtn = document.getElementById('btn-prev');
//   const nextBtn = document.getElementById('btn-next');
//   const menuItems = Array.from(document.querySelectorAll('.tab-btn'));

//   console.log('slides', slides);
//   console.log('prevBtn', prevBtn);
//   console.log('nextBtn', nextBtn);
//   console.log('menuItems', menuItems);

//   if (!slides.length) {
//     console.error('No elements found with selector ".carousol" — check spelling or HTML.');
//     return;
//   }

//   // initial index: prefer a slide that is already visible (d-block) or has .active; fallback to 0
//   let slideIndex = slides.findIndex(s => s.classList.contains('d-block') && !s.classList.contains('d-none'));
//   if (slideIndex === -1) slideIndex = slides.findIndex(s => s.classList.contains('active'));
//   if (slideIndex === -1) slideIndex = 0;

//   function updateArrows() {
//     if (prevBtn) prevBtn.style.display = slideIndex > 0 ? '' : 'none';
//     if (nextBtn) nextBtn.style.display = slideIndex < slides.length - 1 ? '' : 'none';
//   }

//   function show(index) {
//     if (index < 0 || index >= slides.length) return;
//     if (index === slideIndex) { updateArrows(); return; }

//     // hide previous
//     slides[slideIndex].classList.remove('d-block', 'active');
//     slides[slideIndex].classList.add('d-none');

//     // show new
//     slides[index].classList.remove('d-none');
//     slides[index].classList.add('d-block', 'active');

//     // update menu items
//     menuItems.forEach((m, i) => m.classList.toggle('active', i === index));

//     slideIndex = index;
//     updateArrows();
//     console.log('Active slide index:', slideIndex);
//   }

//   // navigation helpers
//   function goNext() { if (slideIndex < slides.length - 1) show(slideIndex + 1); }
//   function goPrev() { if (slideIndex > 0) show(slideIndex - 1); }

//   // attach to arrow buttons (if present)
//   if (prevBtn) prevBtn.addEventListener('click', goPrev);
//   if (nextBtn) nextBtn.addEventListener('click', goNext);

//   // attach click to menu (works whether <li> or <a> is clicked)
//   menuItems.forEach((li, i) => {
//     const anchor = li.querySelector('a');
//     const handler = (e) => { if (e && e.preventDefault) e.preventDefault(); show(i); };
//     if (anchor) anchor.addEventListener('click', handler);
//     else li.addEventListener('click', handler);
//   });

//   // expose global functions so existing inline onclick="currentSlide(2,event)" still works
//   window.nextSlides = goNext;
//   window.prevSlides = goPrev;
//   window.currentSlide = (n, event) => { if (event && event.preventDefault) event.preventDefault(); show(n - 1); };

//   // initial class sanity: ensure every slide has either d-block or d-none
//   slides.forEach((s, i) => {
//     if (!s.classList.contains('d-block') && !s.classList.contains('d-none')) {
//       (i === slideIndex) ? s.classList.add('d-block') : s.classList.add('d-none');
//     }
//   });

//   // make menu reflect initial slide
//   menuItems.forEach((m, i) => m.classList.toggle('active', i === slideIndex));

//   // show/hide arrows correctly at start
//   updateArrows();
// });



// Partner Slider
  // $(function () {
  //   let i = 0,
  //       $slides = $(".carousol"),
  //       $menu = $(".tab-btn"),
  //       $prev = $("#btn-prev"),
  //       $next = $("#btn-next");

  //   function show(n) {
  //     // hide old
  //     $slides.eq(i).stop(true, true).fadeOut();
  //     $menu.eq(i).removeClass("active");

  //     // show new
  //     $slides.eq(n).stop(true, true).fadeIn();
  //     $menu.eq(n).addClass("active");

  //     // toggle arrows
  //     $prev.toggle(n > 0);
  //     $next.toggle(n < $slides.length - 1);

  //     i = n;
  //   }

  //   // Initial state
  //   $slides.hide().eq(0).show();
  //   $menu.removeClass("active").eq(0).addClass("active");
  //   $prev.hide(); // first slide has no prev

  //   // button events
  //   $prev.click(() => show(i - 1));
  //   $next.click(() => show(i + 1));
  //   $menu.click(function (e) {
  //     e.preventDefault();
  //     show($menu.index(this));
  //   });

  //   // keep old inline functions working
  //   window.currentSlide = (n, e) => { if (e) e.preventDefault(); show(n - 1); };
  //   window.nextSlides = () => show(i + 1);
  //   window.prevSlides = () => show(i - 1);
  // });