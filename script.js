(function () {
    'use strict';
  
    // ---------- 滚动淡入 ----------
    var reveals = document.querySelectorAll('.reveal');
  
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('show');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
      );
  
      reveals.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      reveals.forEach(function (el) {
        el.classList.add('show');
      });
    }
  
    // ---------- 数字滚动动画 ----------
    var statSection = document.querySelector('#stats');
    var statNums = document.querySelectorAll('.stat-num');
    var statStarted = false;
  
    function animateNumber(el) {
      var target = parseInt(el.getAttribute('data-target'), 10);
      var duration = 1600;
      var startTime = null;
  
      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        var progress = Math.min((timestamp - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target);
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = target;
        }
      }
  
      requestAnimationFrame(step);
    }
  
    function startCounters() {
      if (statStarted) return;
      statStarted = true;
      statNums.forEach(function (el) {
        animateNumber(el);
      });
    }
  
    if (statSection && statNums.length) {
      if ('IntersectionObserver' in window) {
        var statObserver = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                startCounters();
                statObserver.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.3 }
        );
        statObserver.observe(statSection);
      } else {
        startCounters();
      }
    }
  })();
/* ---------- 返回顶部按钮 ---------- */
const toTop = document.getElementById('toTop');

window.addEventListener('scroll', function () {
  // 往下滚超过 400px 就显示，回到顶部就藏起来
  toTop.classList.toggle('show', window.scrollY > 400);
});

toTop.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});