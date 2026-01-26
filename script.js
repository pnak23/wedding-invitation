function toggleHamburger(element) {
  const hamburger = element.querySelector('.hamburger-animated');
  hamburger.classList.toggle('open');

  const isHamburgerVisible = $('.navbar-toggler').is(':visible');
  const isScrolledLessThan50 = $(document).scrollTop() < 50;

  // Check if menu is now open (after toggle)
  const isMenuOpen = hamburger.classList.contains('open');

  if (isHamburgerVisible && isScrolledLessThan50 && isMenuOpen) {
      $('.mainNav').addClass('hamburgerclicked');
  } else {
      $('.mainNav').removeClass('hamburgerclicked');
  }
}

$(document).ready(function () {

  // 1. AOS Initialization
  AOS.init({
      duration: 1000,
      once: true,
  });

  // 2. Navbar Shrink on Scroll
  $(window).scroll(function () {
      if ($(document).scrollTop() > 50) {
          $('.mainNav').addClass('scrolled');
      } else {
          $('.mainNav').removeClass('scrolled');
      }
  });

  // 3. Smooth Scrolling for Nav Links
  $('.nav-link').on('click', function (event) {
      if (this.hash !== "") {
          // Prevent default anchor click behavior
          event.preventDefault();
          var hash = this.hash;
          $('html, body').animate({
              scrollTop: $(hash).offset().top - 70 // Adjust for fixed navbar height
          }, 800, function () {
              // window.location.hash = hash; // This line can be distracting
          });
      }
  });

  // 4. Countdown Timer
  // Set the date we're counting down to
  var countDownDate = new Date("Feb 21, 2026 17:00:00").getTime();

  // Update the count down every 1 second
  var x = setInterval(function () {
      var now = new Date().getTime();
      var distance = countDownDate - now;

      // Time calculations for days, hours, minutes and seconds
      var days = Math.floor(distance / (1000 * 60 * 60 * 24));
      var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      var seconds = Math.floor((distance % (1000 * 60)) / 1000);

      // Display the result in the respective elements
      $('#days').html(days);
      $('#hours').html(hours);
      $('#minutes').html(minutes);
      $('#seconds').html(seconds);

      // If the count down is finished, write some text
      if (distance < 0) {
          clearInterval(x);
          $('#countdown').html("<h2>The Wedding Day is Here!</h2>");
      }
  }, 1000);

  // 5. Wedding Party Slider (Swiper JS)
  $(function () {
      $('.wedding-party-slider').each(function () {
          new Swiper(this, {
              loop: true,
              slidesPerView: 1,
              spaceBetween: 30,
              pagination: {
                  el: $(this).find('.swiper-pagination')[0],
                  clickable: true
              },
              breakpoints: {
                  640: { slidesPerView: 2, spaceBetween: 20 },
                  768: { slidesPerView: 3, spaceBetween: 40 },
                  1024: { slidesPerView: 4, spaceBetween: 50 }
              }
          });
      });
  });

  // 6. Lightbox2 Initialization
  if (typeof lightbox !== "undefined") {
      lightbox.option({
          resizeDuration: 200,
          wrapAround: true,
          disableScrolling: true
      });
  }
});

window.addEventListener('load', function () {
  const loader = document.getElementById('loader');
  const body = document.body;
  setTimeout(() => {
      loader.classList.add('loader-hidden');
      body.classList.remove('loading');

  }, 2500);
});

// -------- Device Info --------
function getDeviceInfo() {
    const ua = navigator.userAgent;
  
    return {
      deviceType: /Android|iPhone|iPad|iPod/i.test(ua) ? "Mobile" : "Desktop",
      platform: navigator.platform,
      browser: (() => {
        if (ua.includes("Edg")) return "Edge";
        if (ua.includes("Chrome")) return "Chrome";
        if (ua.includes("Safari") && !ua.includes("Chrome")) return "Safari";
        if (ua.includes("Firefox")) return "Firefox";
        return "Unknown";
      })(),
      screen: `${screen.width}x${screen.height}`
    };
  }
  
  // -------- Location Info (IP-based) --------
  async function getLocationInfo() {
    try {
      const res = await fetch("https://ipapi.co/json/");
      if (!res.ok) throw new Error("Location lookup failed");
  
      const data = await res.json();
  
      return {
        country: data.country_name,
        city: data.city,
        ip: data.ip
      };
    } catch (err) {
      console.warn("Location not available");
      return null;
    }
  }
  


document.getElementById("rsvpForm").addEventListener("submit", function (e) {
    e.preventDefault();
  
    const form = e.target;
  
    const data = {
      fullName: form.fullName.value.trim(),
      email: form.email.value.trim(),
      phone: form.phone.value.trim(),
      attendance: form.attendance.value,
      guests: Number(form.guests.value),
    };

    const deviceInfo = getDeviceInfo();
    const locationInfo = getLocationInfo();
  
    // ➕ Final payload
    const payload = {
      ...data,
      device: deviceInfo,
      location: locationInfo,
      submittedAt: new Date().toISOString()
    };
  
    try {
        // const response = await fetch("https://your-api.com/rsvp", {
        //   method: "POST",
        //   headers: {
        //     "Content-Type": "application/json",
        //   },
        //   body: JSON.stringify(data),
        // });
    
        if (!response.ok) {
          throw new Error("Failed to submit");
        }
    
        // const result = await response.json();
        alert("🙏 សូមអរគុណ! ការឆ្លើយតបរបស់អ្នកត្រូវបានបញ្ជូនជោគជ័យ");
        form.reset();
    
        // Close modal
        const modal = bootstrap.Modal.getInstance(
          document.getElementById("rsvpModal")
        );
        modal.hide();
    
      } catch (error) {
        console.error(error);
        alert("❌ មានបញ្ហា សូមព្យាយាមម្ដងទៀត");
      }
  });
  
  