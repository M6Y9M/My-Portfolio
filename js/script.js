document.addEventListener('DOMContentLoaded', function() {
    initThemeToggle();
    initHeaderScroll();
    initMenuBtn();
    initWorkModal();
    initContactForm();
    initSkillBars();
});

function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;

    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);

    themeToggle.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        console.log(`%c [Theme] 切换到${newTheme}模式`, 'color: #3B82F6;');
    });
}

function initHeaderScroll() {
    const nav = document.querySelector('nav');
    if (!nav) return;

    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });
}

function initMenuBtn() {
    const menuBtn = document.querySelector('.menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');

    if (!menuBtn || !mobileMenu) return;

    menuBtn.addEventListener('click', function() {
        menuBtn.classList.toggle('active');
        mobileMenu.classList.toggle('active');
    });

    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', function() {
            menuBtn.classList.remove('active');
            mobileMenu.classList.remove('active');
        });
    });
}

function initWorkModal() {
    console.log('%c [Work Modal] 初始化作品弹窗模块', 'color: #165DFF; font-weight: bold;');
    
    const workCards = document.querySelectorAll('.work-card');
    const modal = document.querySelector('.modal');
    const modalClose = document.querySelector('.modal-close');
    const modalContent = document.querySelector('.modal-content');

    console.log('%c [Work Modal] DOM元素查询结果:', 'color: #0FC6C2;');
    console.log('  - workCards数量:', workCards.length);
    console.log('  - modal存在:', !!modal);
    console.log('  - modalClose存在:', !!modalClose);
    console.log('  - modalContent存在:', !!modalContent);

    if (!modal || !modalClose) {
        console.warn('%c [Work Modal] 警告：必要DOM元素缺失，模块初始化失败', 'color: #FF6B6B;');
        return;
    }

    const works = [
        {
            title: '品牌视觉识别系统',
            category: '品牌设计',
            description: '为知名科技公司打造完整的品牌视觉识别系统，包括Logo设计、色彩规范、字体系统及应用延展。项目涵盖企业形象设计的各个方面，从基础元素到实际应用场景。',
            image: 'image/work1.jpg',
            client: '科技创新公司',
            year: '2024',
            services: 'Logo设计、VI系统、品牌策略',
            tools: 'Adobe Illustrator、Photoshop'
        },
        {
            title: '电商平台UI设计',
            category: 'UI/UX设计',
            description: '为大型电商平台进行全面的UI升级设计，优化用户体验流程，提升整体视觉品质。通过用户研究和数据分析，打造更加直观、高效的购物体验。',
            image: 'image/zuopin-fengmian-2.png',
            client: '知名电商平台',
            year: '2024',
            services: 'UI设计、UX研究、交互设计',
            tools: 'Figma、Sketch、Adobe XD'
        },
        {
            title: '产品包装设计',
            category: '包装设计',
            description: '为高端护肤品品牌设计系列产品包装，注重环保材料的运用，打造兼具美感与功能性的包装解决方案，提升产品在货架上的视觉竞争力。',
            image: 'image/work3.jpg',
            client: '高端护肤品牌',
            year: '2023',
            services: '包装设计、材质研究、工艺指导',
            tools: 'Adobe Photoshop、Illustrator'
        },
        {
            title: '移动端App设计',
            category: 'UI/UX设计',
            description: '设计一款健康管理类移动应用，从用户调研到界面设计，打造简洁优雅的用户体验。应用涵盖健康数据追踪、目标设定、社交互动等核心功能。',
            image: 'image/work4.jpg',
            client: '健康科技初创',
            year: '2023',
            services: 'App设计、用户体验、交互原型',
            tools: 'Figma、Proto.io'
        },
        {
            title: '企业官网设计',
            category: '网页设计',
            description: '为金融服务企业设计现代化官网，突出专业可信的品牌形象。网站采用响应式设计，确保在各种设备上都有出色的浏览体验。',
            image: 'image/zuopin-fengmian-5.png',
            client: '金融服务机构',
            year: '2023',
            services: '网页设计、前端开发、SEO优化',
            tools: 'Figma、HTML/CSS/JS'
        },
        {
            title: '活动视觉设计',
            category: '活动设计',
            description: '为大型行业峰会设计全套视觉物料，包括主视觉、邀请函、会场布置、宣传海报等。整体设计风格现代大气，有效传达活动主题。',
            image: 'image/zuopin-fengmian-6.png',
            client: '行业协会',
            year: '2022',
            services: '活动视觉、海报设计、物料延展',
            tools: 'Adobe Creative Suite'
        }
    ];

    workCards.forEach((card, index) => {
        card.addEventListener('click', function() {
            console.log('%c [Work Modal] 用户点击作品卡片', 'color: #165DFF;');
            console.log('  - 卡片索引:', index);
            
            try {
                const work = works[index];
                
                if (!work) {
                    console.error('%c [Work Modal] 错误：找不到对应索引的作品数据', 'color: #EF4444;');
                    return;
                }

                console.log('  - 作品数据:', work);

                modalContent.innerHTML = `
                    <img src="${work.image}" alt="${work.title}" class="modal-image">
                    <div class="modal-info">
                        <h3 class="modal-title">${work.title}</h3>
                        <span class="modal-category">${work.category}</span>
                        <p class="modal-description">${work.description}</p>
                        <div class="modal-details">
                            <div class="detail-item">
                                <strong>客户</strong>
                                <span>${work.client}</span>
                            </div>
                            <div class="detail-item">
                                <strong>年份</strong>
                                <span>${work.year}</span>
                            </div>
                            <div class="detail-item">
                                <strong>服务</strong>
                                <span>${work.services}</span>
                            </div>
                            <div class="detail-item">
                                <strong>工具</strong>
                                <span>${work.tools}</span>
                            </div>
                        </div>
                    </div>
                `;

                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
                
                console.log('%c [Work Modal] 弹窗已成功打开', 'color: #22C55E;');
            } catch (error) {
                console.error('%c [Work Modal] 打开弹窗时发生错误:', 'color: #EF4444;', error);
            }
        });
    });

    modalClose.addEventListener('click', function() {
        console.log('%c [Work Modal] 用户点击关闭按钮', 'color: #165DFF;');
        modal.classList.remove('active');
        document.body.style.overflow = '';
        console.log('%c [Work Modal] 弹窗已关闭', 'color: #22C55E;');
    });

    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            console.log('%c [Work Modal] 用户点击遮罩层关闭弹窗', 'color: #165DFF;');
            modal.classList.remove('active');
            document.body.style.overflow = '';
            console.log('%c [Work Modal] 弹窗已关闭', 'color: #22C55E;');
        }
    });

    console.log('%c [Work Modal] 模块初始化完成', 'color: #22C55E; font-weight: bold;');
}

function initContactForm() {
    console.log('%c [Contact Form] 初始化联系表单模块', 'color: #165DFF; font-weight: bold;');
    
    const form = document.querySelector('.contact-form');
    
    console.log('%c [Contact Form] DOM元素查询结果:', 'color: #0FC6C2;');
    console.log('  - contact-form存在:', !!form);

    if (!form) {
        console.warn('%c [Contact Form] 警告：表单元素不存在，模块初始化失败', 'color: #FF6B6B;');
        return;
    }

    form.addEventListener('submit', function(e) {
        console.log('%c [Contact Form] 用户提交表单', 'color: #165DFF;');
        e.preventDefault();
        
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const message = document.getElementById('message');
        let isValid = true;

        console.log('%c [Contact Form] 获取表单元素:', 'color: #0FC6C2;');
        console.log('  - name元素存在:', !!name);
        console.log('  - email元素存在:', !!email);
        console.log('  - message元素存在:', !!message);

        if (!name || !email || !message) {
            console.error('%c [Contact Form] 错误：必要表单字段缺失', 'color: #EF4444;');
            return;
        }

        console.log('%c [Contact Form] 表单数据:', 'color: #0FC6C2;');
        console.log('  - name:', name.value);
        console.log('  - email:', email.value);
        console.log('  - message:', message.value.substring(0, 50) + (message.value.length > 50 ? '...' : ''));

        console.log('%c [Contact Form] 开始表单验证', 'color: #165DFF;');

        if (!name.value.trim()) {
            console.log('%c [Contact Form] 验证失败：姓名为空', 'color: #EF4444;');
            showError(name, '请输入您的姓名');
            isValid = false;
        } else {
            console.log('%c [Contact Form] 姓名验证通过', 'color: #22C55E;');
            hideError(name);
        }

        if (!email.value.trim() || !isValidEmail(email.value)) {
            console.log('%c [Contact Form] 验证失败：邮箱无效或为空', 'color: #EF4444;');
            showError(email, '请输入有效的邮箱地址');
            isValid = false;
        } else {
            console.log('%c [Contact Form] 邮箱验证通过', 'color: #22C55E;');
            hideError(email);
        }

        if (!message.value.trim()) {
            console.log('%c [Contact Form] 验证失败：留言为空', 'color: #EF4444;');
            showError(message, '请输入您的留言');
            isValid = false;
        } else {
            console.log('%c [Contact Form] 留言验证通过', 'color: #22C55E;');
            hideError(message);
        }

        if (isValid) {
            console.log('%c [Contact Form] 所有验证通过，准备提交', 'color: #22C55E;');
            
            try {
                alert('感谢您的留言！我会尽快与您联系。');
                form.reset();
                console.log('%c [Contact Form] 表单提交成功，已重置表单', 'color: #22C55E; font-weight: bold;');
            } catch (error) {
                console.error('%c [Contact Form] 提交过程中发生错误:', 'color: #EF4444;', error);
            }
        } else {
            console.log('%c [Contact Form] 表单验证未通过，请修正错误后重试', 'color: #FF6B6B;');
        }
    });

    console.log('%c [Contact Form] 模块初始化完成', 'color: #22C55E; font-weight: bold;');
}

function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function showError(field, message) {
    const formGroup = field.parentElement;
    formGroup.classList.add('has-error');
    const errorEl = formGroup.querySelector('.error');
    if (errorEl) {
        errorEl.textContent = message;
    }
}

function hideError(field) {
    const formGroup = field.parentElement;
    formGroup.classList.remove('has-error');
}

function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-fill');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.dataset.width || '80';
                entry.target.style.width = width + '%';
            }
        });
    }, { threshold: 0.5 });

    skillBars.forEach(bar => {
        observer.observe(bar);
    });
}
