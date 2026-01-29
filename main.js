document.addEventListener("DOMContentLoaded", () => {

  /* هنا رسالة ترحيبية عند فتح الموقع وعند تعبئة النموذج*/ 
  alert("نقدر ثقتك بنا💙\nأنت لست وحدك، نحن هنا لدعمك");

  /*رسائل نفسية لدعم الزائر */
  const mentalMessages = [
    "تذكير لطيف: مشاعرك مهمة 💙",
    "خذ نفساً عميقاً… الأمور ستتحسن 🌿",
    "أنت أقوى مما تظن 🤍",
    "طلب المساعدة شجاعة وليس ضعفاً 🌱",
    "اليوم فرصة جديدة للاهتمام بنفسك ☀️"
  ];

  const randomMessage =
    mentalMessages[Math.floor(Math.random() * mentalMessages.length)];

  const mentalBox = document.getElementById("mental-message");
  if (mentalBox) {
    mentalBox.textContent = randomMessage;
  }

  /* ===============================
     📊 شريط التقدم أعلى الصفحة
     =============================== */
  const progressBar = document.createElement("div");
  progressBar.styel.cssText='position: fixed; top:0 height:5px background:#4CAF50; width:0% z-indext:1000; transition:width 0.2s;'
  document.body.appendChild(progressBar);

  window.addEventListener("scroll", () => {
    const winScroll =
      document.documentElement.scrollTop || document.body.scrollTop;
    const height =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    progressBar.style.width = scrolled + "%";
  });

  /*تكبير الصور */
  const images = document.querySelectorAll(".post-img, header img");
  images.forEach(img => {
    img.style.cursor = "pointer";
    img.style.transition = "transform 0.3s ease";

    img.addEventListener("mouseover", () => {
      img.style.transform = "scale(1.02)";
    });

    img.addEventListener("mouseout", () => {
      img.style.transform = "scale(1)";
    });
  });

  /* تاثير الروابط  */
  const navLinks = document.querySelectorAll("nav ul li a");
  navLinks.forEach(link => {
    link.addEventListener("mousedown", () => {
      link.style.opacity = "0.5";
    });
    link.addEventListener("mouseup", () => {
      link.style.opacity = "1";
    });
  });

  /* لظهور الاقسام بسهولة  */
  const sections = document.querySelectorAll(".top-content, .theSider");

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          entry.target.style.transition = "all 0.6s ease-out";
        }
      });
    },
    { threshold: 0.2 }
  );

  sections.forEach(section => {
    section.style.opacity = "0";
    section.style.transform = "translateY(20px)";
    observer.observe(section);
  });

  

  /*رسالة شكر  */
  const contactForm = document.querySelector("form");
  const formMessageBox = document.getElementById("form-message");

  if (contactForm) {
    contactForm.addEventListener("submit", e => {
      e.preventDefault();

      
    });
  }

});

  /*   الجافا كويري*/
$(document).ready(function(){
    
    $('.next').click(function(){
        const now_img = $('.show');
        const next_img =  now_img.next();
        
        if(next_img.length){
          now_img.removeClass('show');
          next_img.addClass('show')
        }
    });

    
    $('.prev').click(function(){
        const now_img = $('.show');
        const prev_img =  now_img.prev();
        
        if(prev_img.length){
          now_img.removeClass('show');
          prev_img.addClass('show')
        }
    });

  });

  const mfaq_title =$(".mfaq-item__title");
  const mfaq_content =$(".mfaq-item__content");

  mfaq_title.click(function(){    /*عند الضغطة الاولى على العنوان تظهر المحتوى وعند الضغطة التانية تختفي*/
       
      const this_title= $(this);
      const this_content=$(this).parent().find(mfaq_content);

      
       this_content.toggle();

       mfaq_content.not(this_content).hide();  // كل المحتويات اخفيهم عدا الي انا ضاغطة عليه

     ///mfaq_content.toggle();
  });    
   
   mfaq_title.show();

















