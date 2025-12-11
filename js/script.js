// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 添加平滑滚动效果
    addSmoothScrolling();
    
    // 添加导航栏高亮效果
    highlightNavLink();
    
    // 添加区块动画效果
    addSectionAnimations();
    
    // 添加返回顶部按钮（如果需要）
    // addBackToTopButton();
});

// 平滑滚动效果
function addSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // 考虑导航栏高度
                    behavior: 'smooth'
                });
            }
        });
    });
}

// 导航栏高亮效果
function highlightNavLink() {
    const navLinks = document.querySelectorAll('.nav-link');
    const currentUrl = window.location.pathname;
    
    navLinks.forEach(link => {
        const linkUrl = new URL(link.href).pathname;
        
        if (currentUrl === linkUrl) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// 区块动画效果
function addSectionAnimations() {
    const sections = document.querySelectorAll('.section');
    
    // 初始状态设置为不可见
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // 滚动监听，当区块进入视口时显示
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        observer.observe(section);
    });
}

// 返回顶部按钮（可选功能，当前未使用）
function addBackToTopButton() {
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
        color: white;
        border: none;
        font-size: 20px;
        cursor: pointer;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
    `;
    
    document.body.appendChild(backToTopBtn);
    
    // 滚动监听显示/隐藏按钮
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.style.opacity = '1';
            backToTopBtn.style.visibility = 'visible';
        } else {
            backToTopBtn.style.opacity = '0';
            backToTopBtn.style.visibility = 'hidden';
        }
    });
    
    // 点击返回顶部
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// 添加页面加载动画
document.addEventListener('DOMContentLoaded', function() {
    // 移除加载动画（如果有的话）
    const loader = document.querySelector('.loader');
    if (loader) {
        loader.style.display = 'none';
    }
    
    // 添加页面元素渐入效果
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// 鼠标悬停效果增强
function enhanceHoverEffects() {
    const hoverElements = document.querySelectorAll('.hobby-item, .skill-item, .social-link');
    
    hoverElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// 初始化所有增强效果
document.addEventListener('DOMContentLoaded', function() {
    enhanceHoverEffects();
    initImageModal();
});

// 图片放大查看功能
function initImageModal() {
    // 创建模态框元素
    const modal = document.createElement('div');
    modal.className = 'image-modal';
    
    // 创建关闭按钮
    const closeBtn = document.createElement('span');
    closeBtn.className = 'modal-close';
    closeBtn.innerHTML = '&times;';
    
    // 创建模态框内容图片
    const modalImg = document.createElement('img');
    modalImg.className = 'modal-content';
    
    // 添加缩放相关样式和属性
    modalImg.style.transformOrigin = 'center center';
    modalImg.style.transform = 'scale(1)';
    modalImg.style.transition = 'transform 0.1s ease';
    modalImg.style.cursor = 'grab';
    
    // 缩放比例变量
    let scale = 1;
    const minScale = 0.5;
    const maxScale = 3;
    const scaleStep = 0.1;
    
    // 将元素添加到模态框
    modal.appendChild(closeBtn);
    modal.appendChild(modalImg);
    
    // 将模态框添加到页面
    document.body.appendChild(modal);
    
    // 获取所有可点击图片
    const images = document.querySelectorAll('.grid-image');
    
    // 图片点击事件
    images.forEach(img => {
        img.addEventListener('click', function() {
            // 检查是否是真实图片（排除占位符div）
            if (this.tagName === 'IMG') {
                modalImg.src = this.src;
                modalImg.alt = this.alt;
                modal.classList.add('active');
                
                // 重置缩放比例
                scale = 1;
                modalImg.style.transform = 'scale(1)';
                
                // 禁止页面滚动
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    // 关闭模态框函数
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        
        // 重置缩放比例
        scale = 1;
        modalImg.style.transform = 'scale(1)';
    }
    
    // 关闭按钮点击事件
    closeBtn.addEventListener('click', closeModal);
    
    // 点击模态框背景关闭
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // ESC键关闭
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
    
    // 滚轮缩放功能
    modalImg.addEventListener('wheel', function(e) {
        e.preventDefault();
        
        // 根据滚轮方向调整缩放比例
        if (e.deltaY < 0) {
            // 向上滚动，放大
            scale = Math.min(scale + scaleStep, maxScale);
        } else {
            // 向下滚动，缩小
            scale = Math.max(scale - scaleStep, minScale);
        }
        
        // 应用缩放变换
        modalImg.style.transform = `scale(${scale})`;
    });
    
    // 触摸设备支持：双指缩放（基础实现）
    let touchStartDistance = 0;
    let touchStartScale = 1;
    
    modalImg.addEventListener('touchstart', function(e) {
        if (e.touches.length === 2) {
            // 计算两指初始距离
            const touch1 = e.touches[0];
            const touch2 = e.touches[1];
            touchStartDistance = Math.hypot(
                touch2.clientX - touch1.clientX,
                touch2.clientY - touch1.clientY
            );
            touchStartScale = scale;
        }
    });
    
    modalImg.addEventListener('touchmove', function(e) {
        if (e.touches.length === 2) {
            e.preventDefault();
            
            // 计算当前两指距离
            const touch1 = e.touches[0];
            const touch2 = e.touches[1];
            const currentDistance = Math.hypot(
                touch2.clientX - touch1.clientX,
                touch2.clientY - touch1.clientY
            );
            
            // 计算缩放比例
            const scaleFactor = currentDistance / touchStartDistance;
            scale = Math.min(Math.max(touchStartScale * scaleFactor, minScale), maxScale);
            
            // 应用缩放变换
            modalImg.style.transform = `scale(${scale})`;
        }
    });
}