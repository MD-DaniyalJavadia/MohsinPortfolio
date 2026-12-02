/*================================================
*
* Template name : Mone
* Version       : 1.0.1
* Author        : FlaTheme
* Author URL    : http://themeforest.net/user/flatheme
*
* Table of Contents :
* 1. Page Preloader
* 2. Cursor
* 3. Header Nav Menu
* 4. Scroll To Top
* 5. Sliders
* 6. Lightbox
* 7. Google Maps
* 8. Contact Form
*
================================================*/
"use strict";

var $body = $("body");

/*===============================================
  1. Page Preloader
===============================================*/
$(window).on("load", function () {
  $body.addClass("loaded");
});

if ($body.attr("data-preloader") === "true") {
  $body.append($("<div class='preloader'><div><span>L</span><span>O</span><span>A</span><span>D</span><span>I</span><span>N</span><span>G</span></div></div>"));
}

/*===============================================
  2. Cursor
===============================================*/
var customCursor = document.getElementById("cursor");

if (customCursor) {
  var cursor = document.getElementById("cursor");
  document.addEventListener('mousemove', function(e) {
    cursor.style.left = e.pageX + 'px';
    cursor.style.top = e.pageY + 'px';
  });

  var mouseElms = document.querySelectorAll("a, button, input, textarea, .cursor-link");

  mouseElms.forEach(function(mouseElm) {
    mouseElm.addEventListener("mouseenter", function() {
      cursor.classList.add("scale-cursor");
    });
    mouseElm.addEventListener("mouseleave", function() {
      cursor.classList.remove("scale-cursor");
    });
  });
}


/*===============================================
  3. Header Nav Menu
===============================================*/
var headerNav = $(".nav-box");

if (headerNav.length) {
  var toggleBtn = $("#nav-toggle");
  //
  // Menu Toggle //
  //
  toggleBtn.on("click", function() {
    if (headerNav.hasClass("show")) {
      headerNav.removeClass("show");
      toggleBtn.removeClass("active");
    }
    else {
      headerNav.addClass("show");
      toggleBtn.addClass("active");
    }
  });
  //
  // Close Menu //
  //
  $(document).on("click", function(e) {
    if ( $(e.target).closest(".nav-box, #nav-toggle").length === 0 ) {
      if (headerNav.hasClass("show")) {
        headerNav.removeClass("show");
        toggleBtn.removeClass("active");
      }
    }
  });
}

/*===============================================
  4. Scroll To Top
===============================================*/
var scrollTopBtn = document.querySelector(".scrolltotop");

if (scrollTopBtn) {
  // Show, Hide //
  window.addEventListener("scroll", function() {
    if (window.pageYOffset > 700) { // 700px from top
      scrollTopBtn.classList.add("show");
    } else {
      scrollTopBtn.classList.remove("show");
    }
  });
}


/*===============================================
  5. Sliders
===============================================*/
//
// Portfolio Slider //
//
if (document.querySelector(".portfolio-slider")) {
  new Swiper(".portfolio-slider", {
    slidesPerView: 1,
    spaceBetween: 20,
    grabCursor: true,
    watchOverflow: true,
    breakpoints: {
      768: {
        slidesPerView: 2,
        spaceBetween: 24,
      },
      1200: {
        slidesPerView: 3,
        spaceBetween: 28,
      },
    },
    navigation: {
      nextEl: ".swiper-portfolio-next",
      prevEl: ".swiper-portfolio-prev",
    },
  });
}

//
// Blog Slider //
//
var swiper = new Swiper(".blog-slider", {
  slidesPerView: 1,
  spaceBetween: 24,
  breakpoints: {
    640: {
      slidesPerView: 1,
      spaceBetween: 24,
    },
    768: {
      slidesPerView: 2,
      spaceBetween: 30,
    },
    1024: {
      slidesPerView: 2,
      spaceBetween: 50,
    },
  },
  navigation: {
    nextEl: ".swiper-blog-next",
    prevEl: ".swiper-blog-prev",
  },
});

//
// Clients Slider //
//
var swiper = new Swiper(".clients-slider", {
  slidesPerView: 2,
  spaceBetween: 24,
  breakpoints: {
    640: {
      slidesPerView: 3,
      spaceBetween: 24,
    },
    768: {
      slidesPerView: 4,
      spaceBetween: 30,
    },
    1024: {
      slidesPerView: 5,
      spaceBetween: 50,
    },
  },
});

//
// Testimonial Slider //
//
var swiper = new Swiper(".testimonial-slider", {
  slidesPerView: 1,
  spaceBetween: 40,
  pagination: {
    el: ".swiper-testimonial-pagination",
    type: "progressbar",
  },
});


/*===============================================
  6. Lightbox
===============================================*/
//
// Lightbox - Image //
//
var $lightboxImage = $(".lightbox-image-box");

$lightboxImage.each(function () {
  var $this = $(this);
  $this.magnificPopup({
    type: 'image',
    fixedContentPos: false,
    removalDelay: 200,
    closeOnContentClick: true, 
    image: {
      titleSrc: 'data-image-title'
    }
  });
});

//
// Lightbox - Media //
//
var $lightboxMedia = $(".lightbox-media-box");

$lightboxMedia.each(function() {
  var $this = $(this);
  $this.magnificPopup({
    type: "iframe",
    fixedContentPos: false,
    removalDelay: 200,
    preloader: false,
    iframe: {
      patterns: {
        youtube: {
          index: 'youtube.com/',
          id: 'v=',
          src: '//www.youtube.com/embed/%id%?autoplay=1&rel=0'
        },
          vimeo: {
          index: 'vimeo.com/',
          id: '/',
          src: '//player.vimeo.com/video/%id%?autoplay=1'
        }
      },
      srcAction: "iframe_src" 
    }
  });
});


/*===============================================
  7. Google Maps
===============================================*/
var mapCanvas = $(".gmap");

if (mapCanvas.length) {
  var m,divId,initLatitude, initLongitude, map;

  for (var i = 0; i < mapCanvas.length; i++) {
    m = mapCanvas[i];

    initLatitude = m.dataset["latitude"];
    initLongitude = m.dataset["longitude"];
    divId = "#"+ m["id"];

    map = new GMaps({
      el: divId,
      lat: initLatitude,
      lng: initLongitude,
      zoom: 16,
      scrollwheel: false,
      styles: [
          /* style your map at https://snazzymaps.com/editor and paste JSON here */
      ]
    });

    map.addMarker({
      lat : initLatitude,
      lng : initLongitude
    });
  }
}


/*===============================================
  8. Contact Form
===============================================*/
$("#contactform").on("submit", function(e) {
  var name = $("#name").val();
  var email = $("#email").val();
  var subject = $("#subject").val();
  var message = $("#message").val();

  if (name === "") {
    $("#name").addClass("error-color");
  }
  if (email === "") {
    $("#email").addClass("error-color");
  }
  if (subject === "") {
    $("#subject").addClass("error-color");
  }
  if (message === "") {
    $("#message").addClass("error-color");
  }

  else {
    $.ajax({
      url:"assets/php/contact-form.php",
      data:$(this).serialize(),
      type:"POST",
      success:function(data){
        $("#success").addClass("show-result"); //=== Show Success Message==
        $("#contactform").each(function(){
          this.reset();
        });
      },
      error:function(data){
        $("#error").addClass("show-result"); //===Show Error Message====
      }
    });
    var forms = $("#contactform input, #contactform textarea");
    forms.removeClass("error-color");
  }

  e.preventDefault();
});
   // Animate progress bars when section comes into view
   document.addEventListener('DOMContentLoaded', function() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBars = entry.target.querySelectorAll('.progress-bar');
                progressBars.forEach(bar => {
                    // Reset width to 0 first for animation
                    bar.style.width = '0';
                    // Get the target width from the style attribute
                    setTimeout(() => {
                        const targetWidth = bar.getAttribute('style').split('width:')[1].split('%')[0].trim();
                        bar.style.width = targetWidth + '%';
                    }, 100);
                });
            }
        });
    }, { threshold: 0.1 });
    
    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
        observer.observe(skillsSection);
    }
});
/*===============================================
  9. Reusable Project Details & Certificate Modals
===============================================*/
(function () {
  var PROJECTS_DATA = {
    "game-of-thrones": {
      category: "Featured Project",
      title: "Game of Thrones – The Ancient Chronicles",
      image: "assets/images/game-of-thrones.png",
      alt: "Game of Thrones The Ancient Chronicles fantasy website preview",
      overview:
        "An immersive, fantasy-themed website inspired by the world of Game of Thrones. Designed around a dark atmospheric hero section with medieval serif typography, gold accent rules, and structured navigation for exploring The World, Characters, Houses, and History.",
      features: [
        "Cinematic full-screen hero banner with candlelit medieval tome visuals.",
        "Custom gold-accented typography and thematic UI borders.",
        "Section navigation covering The World, Characters, Houses, and History.",
        "Responsive layout engineered for desktop, tablet, and mobile viewports."
      ],
      technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
      liveUrl: "https://game-of-thrones-the-ancient-chronic.vercel.app/",
      githubUrl: ""
    },
    "band-website": {
      category: "Web Application",
      title: "Band Website",
      image: "assets/images/Capture.PNG",
      alt: "Band Website live concert slider preview",
      overview:
        "A complete multi-page website created for a live music band. It presents full-width concert photography in an interactive hero carousel alongside dedicated sections for band member bios, upcoming tour dates and ticketing, and fan inquiries.",
      features: [
        "Full-width interactive image slider showcasing live tour performances.",
        "Multi-section layout for Band Info, Tour Dates, and Contact details.",
        "Responsive navigation bar with dropdown menu support.",
        "Clean, mobile-friendly design built with semantic HTML, CSS, and JavaScript."
      ],
      technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
      liveUrl: "https://band-website-ten.vercel.app/",
      githubUrl: ""
    },

"perfume-website": {
    category: "E-Commerce Website",
    title: "L'ESSENCE – Luxury Perfume Store",
    image: "assets/images/Perfume Website.png",
    alt: "Luxury perfume e-commerce website storefront preview",
    overview:
        "A luxury-inspired perfume e-commerce website designed to showcase premium fragrances through an elegant and modern storefront. It features curated fragrance collections, sophisticated product presentations, and dedicated sections for accounts, order tracking, and shopping bags, providing a seamless shopping experience.",
    features: [
        "Elegant luxury-inspired design with premium visual presentation.",
        "Curated perfume collections with dedicated product sections.",
        "Dedicated navigation for collections, accounts, and shopping bags.",
        "Order tracking section for a convenient shopping experience.",
        "Responsive and user-friendly layout for desktop and mobile devices."
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
    liveUrl: "https://perfume-website-two-zeta.vercel.app/",
    githubUrl: ""
},


    "shoes-website": {
      category: "E-Commerce UI",
      title: "The Shoes – Footwear Showcase",
      image: "assets/images/resize-imageshoes.png",
      alt: "The Shoes footwear storefront website preview",
      overview:
        "A modern static storefront website designed for showcasing footwear collections. Highlights a striking sneaker hero banner with email newsletter capture, intuitive top navigation for collections and cart views, and responsive product layouts.",
      features: [
        "High-contrast crimson hero banner with integrated email newsletter signup.",
        "Structured navigation covering Shoes, Portfolio, Team, Blogs, Contact, and Cart.",
        "Clean product showcase cards designed for straightforward browsing.",
        "Responsive layout adapting cleanly across desktop and mobile devices."
      ],
      technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
      liveUrl: "",
      githubUrl: ""
    },
    "gym-website": {
      category: "Client UI Concept",
      title: "Atlas Gym – Fitness Center UI",
      image: "assets/images/Atlas Gym.webp",
      alt: "Atlas Gym fitness center website preview",
      overview:
        "A responsive website built for Atlas Gym to help prospective members explore the facility at a glance. Features an impactful dark hero header displaying contact info, operating hours, and location, paired with structured sections for services, trainers, and membership plans.",
      features: [
        "Bold hero section with quick-access contact, working hours, and gym location bar.",
        "Dedicated sections for About Us, Services, Trainers, and Price List.",
        "Bootstrap 5 grid system ensuring consistent alignment across screen sizes.",
        "High-contrast dark aesthetic paired with energetic gold typography accents."
      ],
      technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap 5"],
      liveUrl: "",
      githubUrl: ""
    },
    "netflix-clone": {
      category: "UI Engineering",
      title: "Netflix UI Clone",
      image: "assets/images/Netflix Clone.webp",
      alt: "Netflix UI Clone landing page preview",
      overview:
        "A front-end UI clone of the Netflix landing page crafted using HTML, CSS, and JavaScript. Replicates the signature dark-over-poster hero composition, brand header with Sign In action, and email onboarding bar with responsive spacing.",
      features: [
        "Layered movie-poster mosaic background with dark gradient overlay.",
        "Centered hero typography with email membership onboarding form.",
        "Signature red CTA buttons and smooth hover state transitions.",
        "Responsive styling across mobile, tablet, and desktop breakpoints."
      ],
      technologies: ["HTML5", "CSS3", "JavaScript"],
      liveUrl: "",
      githubUrl: ""
    },
    "counter-app": {
      category: "Angular Component",
      title: "Simple Counter App",
      image: "assets/images/image.png",
      alt: "Angular Simple Counter App interface preview",
      overview:
        "An interactive counter application built with Angular and TypeScript to demonstrate clean component architecture, state management, and event binding. Features a high-contrast minimalist dark interface with instant increment, decrement, and reset actions.",
      features: [
        "Modular Angular component structure written in TypeScript.",
        "Real-time state updates via Angular event and data binding.",
        "Tactile circular controls for increment, decrement, and instant reset.",
        "Minimalist high-contrast layout centered for distraction-free interaction."
      ],
      technologies: ["Angular", "TypeScript", "Components"],
      liveUrl: "",
      githubUrl: ""
    },
    "national-park": {
      category: "Travel Web App",
      title: "National Parks – Travel Guide",
      image: "assets/images/nationpark.PNG",
      alt: "National Parks travel and destinations website preview",
      overview:
        "A responsive travel showcase dedicated to exploring national parks and scenic destinations. Built with Bootstrap 5, it combines an inviting scenic hero section, integrated header search bar, and organized sections for destinations, bookings, services, and photo galleries.",
      features: [
        "Full-bleed scenic hero section with prominent Book Place call-to-action.",
        "Top navigation bar with Destinations, Services, Gallery, and Search input.",
        "Bootstrap 5 responsive layout for clean browsing on mobile and desktop.",
        "Structured destination highlights and visual gallery presentation."
      ],
      technologies: ["HTML5", "CSS3", "Bootstrap 5"],
      liveUrl: "https://national-park-lemon.vercel.app/",
      githubUrl: ""
    }
  };

  var CERTIFICATES_DATA = {
    "sql-itronix": {
      issuer: "Itronix Solutions",
      title: "Microsoft SQL Server",
      date: "16 December 2024",
      credentialType: "Certificate of Completion",
      skills: "Microsoft SQL Server",
      image: "assets/images/1778821810009.jpg",
      downloadName: "Mohsin-Microsoft-SQL-Server-Itronix.jpg",
      alt: "Itronix Solutions Certificate of Completion in Microsoft SQL Server issued December 16, 2024"
    },
    "csharp-testdome": {
      issuer: "TestDome",
      title: "C# and .NET",
      date: "22 April 2026",
      credentialType: "Public Skills Test (Top 25%)",
      skills: "C# & .NET",
      image: "assets/images/1778822165408.jpg",
      downloadName: "Mohsin-CSharp-DOTNET-TestDome.jpg",
      alt: "TestDome Certificate for C# and .NET ranking in the top 25 percent issued April 22, 2026"
    },
    "sql-testdome": {
      issuer: "TestDome",
      title: "SQL",
      date: "23 December 2024",
      credentialType: "Public Skills Test (Top 25%)",
      skills: "SQL",
      image: "assets/images/1778822216238.jpg",
      downloadName: "Mohsin-SQL-TestDome.jpg",
      alt: "TestDome Certificate for SQL ranking in the top 25 percent issued December 23, 2024"
    },
    "techwiz-aptech": {
      issuer: "Aptech",
      title: "Techwiz 5 – Global I.T. Competition",
      date: "14 November 2024",
      credentialType: "Certificate of Participation (Sep 18–23, 2024)",
      skills: "Tech Innovation & Team Competition",
      image: "assets/images/Screenshot 2026-06-02 114621.png",
      downloadName: "Mohsin-Techwiz-5-Aptech.png",
      alt: "Aptech Certificate of Participation for Techwiz 5 Global I.T. Competition issued November 14, 2024"
    }
  };

  function isValidHttpUrl(url) {
    if (!url || typeof url !== "string") return false;
    try {
      var parsed = new URL(url);
      return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch (e) {
      return false;
    }
  }

  function createActionLink(href, label, extraClass) {
    var link = document.createElement("a");
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = extraClass;

    var span = document.createElement("span");
    span.setAttribute("data-text", label);
    span.textContent = label;
    link.appendChild(span);
    return link;
  }

  var projectModalEl = document.getElementById("projectDetailsModal");
  if (projectModalEl) {
    projectModalEl.addEventListener("show.bs.modal", function (event) {
      var trigger = event.relatedTarget;
      var projectId = trigger ? trigger.getAttribute("data-project-id") : null;
      var project = projectId ? PROJECTS_DATA[projectId] : null;
      if (!project) return;

      document.getElementById("projectModalCategory").textContent = project.category;
      document.getElementById("projectModalTitle").textContent = project.title;

      var imgEl = document.getElementById("projectModalImg");
      imgEl.src = project.image;
      imgEl.alt = project.alt;

      document.getElementById("projectModalOverview").textContent = project.overview;

      var featuresEl = document.getElementById("projectModalFeatures");
      featuresEl.innerHTML = "";
      project.features.forEach(function (item) {
        var li = document.createElement("li");
        li.textContent = item;
        featuresEl.appendChild(li);
      });

      var techEl = document.getElementById("projectModalTech");
      techEl.innerHTML = "";
      project.technologies.forEach(function (tech) {
        var badge = document.createElement("span");
        badge.className = "project-tech-badge";
        badge.textContent = tech;
        techEl.appendChild(badge);
      });

      var linksEl = document.getElementById("projectModalLinks");
      linksEl.innerHTML = "";
      if (isValidHttpUrl(project.liveUrl)) {
        linksEl.appendChild(
          createActionLink(project.liveUrl, "Live Demo", "button button-sm button-dot")
        );
      }
      if (isValidHttpUrl(project.githubUrl)) {
        linksEl.appendChild(
          createActionLink(project.githubUrl, "View Code", "button button-sm button-dot button-white")
        );
      }

      var bodyEl = projectModalEl.querySelector(".portfolio-modal-body");
      if (bodyEl) bodyEl.scrollTop = 0;
    });
  }

  var certModalEl = document.getElementById("certModal");
  var certStageEl = document.getElementById("certModalStage");
  var certZoomBtn = document.getElementById("certZoomToggle");

  function setCertZoom(zoomed) {
    if (!certStageEl || !certZoomBtn) return;
    certStageEl.classList.toggle("is-zoomed", zoomed);
    certZoomBtn.setAttribute("aria-pressed", zoomed ? "true" : "false");
    var span = certZoomBtn.querySelector("span");
    var label = zoomed ? "Fit to Screen" : "Zoom In";
    if (span) {
      span.setAttribute("data-text", label);
      span.textContent = label;
    }
  }

  if (certModalEl) {
    certModalEl.addEventListener("show.bs.modal", function (event) {
      var trigger = event.relatedTarget;
      var certId = trigger ? trigger.getAttribute("data-cert-id") : null;
      var cert = certId ? CERTIFICATES_DATA[certId] : null;
      if (!cert) return;

      setCertZoom(false);

      document.getElementById("certModalIssuer").textContent = cert.issuer;
      document.getElementById("certModalTitle").textContent = cert.title;

      var certImgEl = document.getElementById("modalCertImg");
      certImgEl.src = cert.image;
      certImgEl.alt = cert.alt;

      var metaEl = document.getElementById("certModalMeta");
      metaEl.innerHTML = "";
      [
        ["Issuer", cert.issuer],
        ["Issued", cert.date],
        ["Credential", cert.credentialType],
        ["Focus", cert.skills]
      ].forEach(function (pair) {
        var wrap = document.createElement("div");
        wrap.className = "cert-modal-meta-item";
        var strong = document.createElement("strong");
        strong.textContent = pair[0] + ": ";
        wrap.appendChild(strong);
        wrap.appendChild(document.createTextNode(pair[1]));
        metaEl.appendChild(wrap);
      });

      var downloadEl = document.getElementById("certModalDownload");
      if (downloadEl) {
        if (cert.image) {
          downloadEl.href = cert.image;
          downloadEl.setAttribute("download", cert.downloadName || "certificate");
          downloadEl.classList.remove("d-none");
        } else {
          downloadEl.classList.add("d-none");
        }
      }

      var bodyEl = certModalEl.querySelector(".portfolio-modal-body");
      if (bodyEl) bodyEl.scrollTop = 0;
    });

    certModalEl.addEventListener("hidden.bs.modal", function () {
      setCertZoom(false);
    });
  }

  if (certZoomBtn && certStageEl) {
    certZoomBtn.addEventListener("click", function () {
      setCertZoom(!certStageEl.classList.contains("is-zoomed"));
    });

    var modalCertImg = document.getElementById("modalCertImg");
    if (modalCertImg) {
      modalCertImg.addEventListener("click", function () {
        setCertZoom(!certStageEl.classList.contains("is-zoomed"));
      });
    }
  }
})();