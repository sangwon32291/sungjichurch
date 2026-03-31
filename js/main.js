// main.js - Intersection Observer for smooth scrolling animations
document.addEventListener('DOMContentLoaded', () => {

    // Intersection Observer to add 'visible' class to elements when they scroll into view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,    // 10% of the element must be visible
        rootMargin: "0px"
    });

    // Select all elements that should animate on scroll
    const fadeElements = document.querySelectorAll('.fade-in, .slide-up, .stagger-child');
    fadeElements.forEach(el => observer.observe(el));

    // Stagger animation for children inside a container
    const staggerContainers = document.querySelectorAll('.stagger-container');
    staggerContainers.forEach(container => observer.observe(container));

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            // Mobile menu close
            if(navLinks && hamburger) {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
            }

            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });
});

// 카카오내비/카카오맵 앱으로 다이렉트 길찾기 연결 (자동 GPS 실행)
window.findRouteToChurch = function() {
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const destName = encodeURIComponent("성지교회");
    const destLat = "37.5752178";
    const destLng = "126.8122485";

    if (isMobile) {
        // 모바일 기기: 카카오내비 또는 카카오맵 앱을 직접 호출하여 현재 위치를 자동으로 잡도록 함
        const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
        
        if (isIOS) {
            // iOS 앱 호출 스킴
            window.location.href = `kakaonavi://navigate?name=${destName}&x=${destLng}&y=${destLat}&coord_type=wgs84`;
            
            // 미설치 대비 카카오맵 앱 경로 시도
            setTimeout(() => {
                window.location.href = `kakaomap://route?ep=${destLat},${destLng}&by=CAR`;
            }, 400);
            
            // 둘 다 없으면 웹 길찾기로 폴백
            setTimeout(() => {
                window.location.href = `https://map.kakao.com/link/to/${destName},${destLat},${destLng}`;
            }, 800);
        } else {
            // Android 앱 호출 인텐트 (안드로이드는 intent:// 방식이 앱 마켓 유도나 폴백에 더 안전함)
            const naviIntent = `intent://navigate?name=${destName}&x=${destLng}&y=${destLat}&coord_type=wgs84#Intent;scheme=kakaonavi;package=com.locnall.KimGiSa;end`;
            const mapIntent = `intent://route?ep=${destLat},${destLng}&by=CAR#Intent;scheme=kakaomap;package=net.daum.android.map;end`;
            
            // 안드로이드 역시 카카오내비를 최우선 실행
            window.location.href = naviIntent;
            
            setTimeout(() => {
                window.location.href = mapIntent;
            }, 400);
            
            setTimeout(() => {
                window.location.href = `https://map.kakao.com/link/to/${destName},${destLat},${destLng}`;
            }, 800);
        }
    } else {
        // PC 환경 작동
        alert("PC웹 버전에서는 카카오 정책상 '현재 위치'를 직접 한 번 지정해야 할 수 있습니다.\n스마트폰으로 접속하시면 별도 입력 없이 카카오내비로 자동 출발합니다!");
        window.open(`https://map.kakao.com/link/to/${destName},${destLat},${destLng}`, '_blank');
    }
};
