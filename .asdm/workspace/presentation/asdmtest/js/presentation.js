/**
 * ASDM 演示站点 JavaScript
 * 支持键盘控制、幻灯片切换、全屏播放、自动播放等功能
 */

(function() {
    'use strict';

    // 状态变量
    let currentSlide = 1;
    let totalSlides = 3;
    let isPlaying = false;
    let playInterval = null;
    let playSpeed = 5000; // 每页停留时间（毫秒）

    // DOM 元素
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const playBtn = document.getElementById('playBtn');
    const fullscreenBtn = document.getElementById('fullscreenBtn');
    const currentPageEl = document.getElementById('currentPage');
    const totalPagesEl = document.getElementById('totalPages');
    const presentation = document.getElementById('presentation');

    // 初始化
    function init() {
        totalSlides = slides.length;
        totalPagesEl.textContent = totalSlides;
        updateSlide();
        bindEvents();
        console.log('ASDM 演示站点已加载，共 ' + totalSlides + ' 页');
    }

    // 绑定事件
    function bindEvents() {
        // 按钮点击事件
        prevBtn.addEventListener('click', prevSlide);
        nextBtn.addEventListener('click', nextSlide);
        playBtn.addEventListener('click', togglePlay);
        fullscreenBtn.addEventListener('click', toggleFullscreen);

        // 键盘事件
        document.addEventListener('keydown', handleKeydown);

        // 全屏变化事件
        document.addEventListener('fullscreenchange', handleFullscreenChange);
    }

    // 键盘控制
    function handleKeydown(e) {
        switch(e.key) {
            case 'ArrowLeft':
                prevSlide();
                break;
            case 'ArrowRight':
            case ' ':
                e.preventDefault();
                nextSlide();
                break;
            case 'f':
            case 'F':
                toggleFullscreen();
                break;
            case 'Escape':
                if (document.fullscreenElement) {
                    document.exitFullscreen();
                }
                break;
            case 'Home':
                goToSlide(1);
                break;
            case 'End':
                goToSlide(totalSlides);
                break;
        }
    }

    // 切换到上一页
    function prevSlide() {
        stopAutoPlay();
        currentSlide = currentSlide > 1 ? currentSlide - 1 : totalSlides;
        updateSlide();
    }

    // 切换到下一页
    function nextSlide() {
        stopAutoPlay();
        currentSlide = currentSlide < totalSlides ? currentSlide + 1 : 1;
        updateSlide();
    }

    // 跳转到指定页
    function goToSlide(n) {
        stopAutoPlay();
        if (n >= 1 && n <= totalSlides) {
            currentSlide = n;
            updateSlide();
        }
    }

    // 更新幻灯片显示
    function updateSlide() {
        slides.forEach((slide, index) => {
            slide.classList.remove('active');
            if (index + 1 === currentSlide) {
                slide.classList.add('active');
            }
        });
        currentPageEl.textContent = currentSlide;
    }

    // 播放/暂停
    function togglePlay() {
        if (isPlaying) {
            stopAutoPlay();
        } else {
            startAutoPlay();
        }
    }

    // 开始自动播放
    function startAutoPlay() {
        isPlaying = true;
        playBtn.classList.add('playing');
        playBtn.textContent = '⏸';
        playInterval = setInterval(() => {
            nextSlide();
        }, playSpeed);
        console.log('自动播放已开始，每页停留 ' + (playSpeed / 1000) + ' 秒');
    }

    // 停止自动播放
    function stopAutoPlay() {
        if (isPlaying) {
            isPlaying = false;
            playBtn.classList.remove('playing');
            playBtn.textContent = '▶';
            if (playInterval) {
                clearInterval(playInterval);
                playInterval = null;
            }
            console.log('自动播放已停止');
        }
    }

    // 全屏切换
    function toggleFullscreen() {
        if (!document.fullscreenElement) {
            presentation.requestFullscreen().then(() => {
                console.log('已进入全屏模式');
            }).catch(err => {
                console.error('全屏切换失败:', err);
            });
        } else {
            document.exitFullscreen().then(() => {
                console.log('已退出全屏模式');
            }).catch(err => {
                console.error('退出全屏失败:', err);
            });
        }
    }

    // 处理全屏变化
    function handleFullscreenChange() {
        if (document.fullscreenElement) {
            fullscreenBtn.textContent = '✕';
        } else {
            fullscreenBtn.textContent = '⛶';
            // 退出全屏时停止自动播放
            stopAutoPlay();
        }
    }

    // 页面加载完成后初始化
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // 暴露 API 供外部调用
    window.presentationAPI = {
        goToSlide: goToSlide,
        next: nextSlide,
        prev: prevSlide,
        play: startAutoPlay,
        pause: stopAutoPlay,
        fullscreen: toggleFullscreen,
        getCurrentSlide: () => currentSlide,
        getTotalSlides: () => totalSlides
    };

})();
