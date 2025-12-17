// 网站交互功能

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 资源搜索功能
    const searchInput = document.getElementById('resource-search');
    const searchBtn = document.getElementById('search-btn');
    
    if (searchInput && searchBtn) {
        searchBtn.addEventListener('click', function() {
            const searchTerm = searchInput.value.toLowerCase();
            alert('搜索功能：正在搜索 "' + searchTerm + '"');
            // 实际搜索逻辑可以在这里实现
        });
        
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchBtn.click();
            }
        });
    }
    
    // 项目筛选功能
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectItems = document.querySelectorAll('.project-item');
    
    if (filterBtns.length > 0 && projectItems.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // 移除所有按钮的active类
                filterBtns.forEach(b => b.classList.remove('active'));
                // 给当前按钮添加active类
                this.classList.add('active');
                
                const category = this.getAttribute('data-category');
                
                // 筛选项目
                projectItems.forEach(item => {
                    if (category === 'all' || item.getAttribute('data-category') === category) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }
    
    // 项目排序功能
    const sortBtns = document.querySelectorAll('.sort-btn');
    const projectGrid = document.querySelector('.project-grid');
    
    if (sortBtns.length > 0 && projectGrid && projectItems.length > 0) {
        sortBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // 移除所有按钮的active类
                sortBtns.forEach(b => b.classList.remove('active'));
                // 给当前按钮添加active类
                this.classList.add('active');
                
                const sortBy = this.getAttribute('data-sort');
                
                // 创建项目数组用于排序
                const projectsArray = Array.from(projectItems);
                
                // 排序逻辑
                switch (sortBy) {
                    case 'title-asc':
                        projectsArray.sort((a, b) => {
                            const titleA = a.querySelector('h3').textContent.toLowerCase();
                            const titleB = b.querySelector('h3').textContent.toLowerCase();
                            return titleA.localeCompare(titleB);
                        });
                        break;
                    case 'title-desc':
                        projectsArray.sort((a, b) => {
                            const titleA = a.querySelector('h3').textContent.toLowerCase();
                            const titleB = b.querySelector('h3').textContent.toLowerCase();
                            return titleB.localeCompare(titleA);
                        });
                        break;
                    case 'category':
                        projectsArray.sort((a, b) => {
                            const categoryA = a.getAttribute('data-category');
                            const categoryB = b.getAttribute('data-category');
                            return categoryA.localeCompare(categoryB);
                        });
                        break;
                    case 'default':
                    default:
                        // 恢复默认顺序
                        break;
                }
                
                // 重新排列DOM中的项目
                if (sortBy !== 'default') {
                    projectsArray.forEach(item => {
                        projectGrid.appendChild(item);
                    });
                }
            });
        });
    }
    
    // 日历导航功能
    const prevMonthBtn = document.getElementById('prev-month');
    const nextMonthBtn = document.getElementById('next-month');
    const currentMonthEl = document.getElementById('current-month');
    
    if (prevMonthBtn && nextMonthBtn && currentMonthEl) {
        // 月份数据
        const months = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
        let currentMonthIndex = 2; // 3月
        let currentYear = 2025;
        
        function updateMonthDisplay() {
            currentMonthEl.textContent = months[currentMonthIndex] + ' ' + currentYear;
        }
        
        prevMonthBtn.addEventListener('click', function() {
            currentMonthIndex--;
            if (currentMonthIndex < 0) {
                currentMonthIndex = 11;
                currentYear--;
            }
            updateMonthDisplay();
            alert('切换到上一月：' + months[currentMonthIndex] + ' ' + currentYear);
        });
        
        nextMonthBtn.addEventListener('click', function() {
            currentMonthIndex++;
            if (currentMonthIndex > 11) {
                currentMonthIndex = 0;
                currentYear++;
            }
            updateMonthDisplay();
            alert('切换到下一月：' + months[currentMonthIndex] + ' ' + currentYear);
        });
    }
    
    // 作业提交表单
    const assignmentForm = document.querySelector('.submission-form form');
    
    if (assignmentForm) {
        assignmentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const title = document.getElementById('assignment-title').value;
            const file = document.getElementById('assignment-file').files[0];
            const description = document.getElementById('assignment-description').value;
            
            if (title && file) {
                alert('作业提交成功！\n标题：' + title + '\n文件名：' + file.name);
                // 实际提交逻辑可以在这里实现
            } else {
                alert('请填写所有必填项');
            }
        });
    }
    
    // 讨论区主题发布
    const threadForm = document.querySelector('.create-thread form');
    
    if (threadForm) {
        threadForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const title = document.getElementById('thread-title').value;
            const category = document.getElementById('thread-category').value;
            const content = document.getElementById('thread-content').value;
            
            if (title && category && content) {
                alert('主题发布成功！\n标题：' + title + '\n分类：' + category);
                // 实际发布逻辑可以在这里实现
            } else {
                alert('请填写所有必填项');
            }
        });
    }
    
    // 学习进度跟踪动画
    const progressFills = document.querySelectorAll('.progress-fill');
    
    if (progressFills.length > 0) {
        // 延迟执行动画，让页面加载完成后再显示
        setTimeout(function() {
            progressFills.forEach(fill => {
                const width = fill.style.width;
                fill.style.width = '0%';
                
                // 使用requestAnimationFrame实现平滑动画
                function animateProgress() {
                    const currentWidth = parseInt(fill.style.width) || 0;
                    const targetWidth = parseInt(width);
                    
                    if (currentWidth < targetWidth) {
                        fill.style.width = (currentWidth + 1) + '%';
                        requestAnimationFrame(animateProgress);
                    } else {
                        fill.style.width = width;
                    }
                }
                
                animateProgress();
            });
        }, 500);
    }
    
    // 滚动到顶部按钮
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.textContent = '↑';
    scrollToTopBtn.id = 'scroll-to-top';
    scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        padding: 10px 15px;
        background-color: #1E88E5;
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 1.5rem;
        cursor: pointer;
        display: none;
        z-index: 1000;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
    `;
    
    document.body.appendChild(scrollToTopBtn);
    
    // 滚动事件监听
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.style.display = 'block';
        } else {
            scrollToTopBtn.style.display = 'none';
        }
    });
    
    // 滚动到顶部功能
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // 动态通知栏
    const notifications = [
        { date: '2025-03-18', content: '第4周实训作业开始，请同学们按时完成' },
        { date: '2025-03-20', content: '第1-2周测验成绩已发布，请及时查看' },
        { date: '2025-03-25', content: '案例研讨活动将于本周四下午2点举行' }
    ];
    
    // 创建动态通知
    function createNotification(notification) {
        const notificationEl = document.createElement('div');
        notificationEl.className = 'notification-item';
        notificationEl.innerHTML = `
            <span class="notification-date">${notification.date}</span>
            <p>${notification.content}</p>
        `;
        return notificationEl;
    }
    
    // 将通知添加到页面
    const notificationList = document.querySelector('.notification-list');
    if (notificationList) {
        notifications.forEach(notification => {
            const notificationEl = createNotification(notification);
            notificationList.appendChild(notificationEl);
        });
    }
    
    // 实训安排提醒
    const trainingReminders = [
        {
            title: '第4周：物流模式对比实训',
            time: '3月18日-3月22日',
            task: '对比京东自营物流与顺丰第三方物流差异'
        },
        {
            title: '第5周：仓储规划实训',
            time: '3月25日-3月29日',
            task: '设计小型电商的物流过程方案'
        }
    ];
    
    // 创建实训提醒
    function createTrainingReminder(reminder) {
        const reminderEl = document.createElement('div');
        reminderEl.className = 'training-item';
        reminderEl.innerHTML = `
            <h3>${reminder.title}</h3>
            <p>时间：${reminder.time}</p>
            <p>任务：${reminder.task}</p>
        `;
        return reminderEl;
    }
    
    // 将实训提醒添加到页面
    const trainingList = document.querySelector('.training-list');
    if (trainingList) {
        trainingReminders.forEach(reminder => {
            const reminderEl = createTrainingReminder(reminder);
            trainingList.appendChild(reminderEl);
        });
    }
    
    // 下载按钮点击事件
    const downloadBtns = document.querySelectorAll('.download-btn');
    downloadBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            // 移除e.preventDefault()以允许正常下载
            alert('下载功能：正在下载文件...');
        });
    });
    
    // 开始测验按钮点击事件
    const startBtns = document.querySelectorAll('.start-btn:not(.disabled)');
    startBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            alert('测验功能：正在加载测验...');
        });
    });
    
    // 查看项目详情按钮点击事件 - 允许跳转到详细页面
    // 只对href不为"#"的按钮启用跳转，其他按钮保持默认行为
    const viewBtns = document.querySelectorAll('.view-btn');
    viewBtns.forEach(btn => {
        if (btn.getAttribute('href') === '#') {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                const projectTitle = this.closest('.project-item').querySelector('h3').textContent;
                alert('项目展示：查看 "' + projectTitle + '" 的详细内容');
            });
        }
        // 对于href不为"#"的按钮，允许默认的跳转行为
    });
    
    // 项目预览功能
    function addProjectPreview() {
        const projectItems = document.querySelectorAll('.project-item');
        
        // 创建预览模态框
        const previewModal = document.createElement('div');
        previewModal.id = 'project-preview';
        previewModal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.8);
            z-index: 10000;
            display: none;
            justify-content: center;
            align-items: center;
            padding: 20px;
        `;
        
        // 预览内容容器
        const previewContent = document.createElement('div');
        previewContent.style.cssText = `
            background-color: white;
            padding: 2rem;
            border-radius: 8px;
            max-width: 800px;
            max-height: 80vh;
            overflow-y: auto;
            width: 100%;
        `;
        
        // 关闭按钮
        const closeBtn = document.createElement('button');
        closeBtn.textContent = '×';
        closeBtn.style.cssText = `
            position: absolute;
            top: 20px;
            right: 20px;
            background: none;
            border: none;
            font-size: 3rem;
            color: white;
            cursor: pointer;
        `;
        
        previewModal.appendChild(closeBtn);
        previewModal.appendChild(previewContent);
        document.body.appendChild(previewModal);
        
        // 关闭预览
        function closePreview() {
            previewModal.style.display = 'none';
        }
        
        closeBtn.addEventListener('click', closePreview);
        
        // 点击模态框外部关闭
        previewModal.addEventListener('click', function(e) {
            if (e.target === previewModal) {
                closePreview();
            }
        });
        
        // 为每个项目添加预览按钮
        projectItems.forEach(item => {
            const previewBtn = document.createElement('button');
            previewBtn.textContent = '预览';
            previewBtn.className = 'preview-btn';
            previewBtn.style.cssText = `
                padding: 0.5rem 1.5rem;
                background-color: #FF9800;
                color: white;
                text-decoration: none;
                border-radius: 4px;
                border: none;
                cursor: pointer;
                margin-right: 0.5rem;
                margin-top: 1rem;
            `;
            
            // 获取项目内容
            const projectTitle = item.querySelector('h3').textContent;
            const projectInfo = item.querySelector('.project-content p:nth-child(2)').textContent;
            const projectDesc = item.querySelector('.project-description').textContent;
            const projectTags = item.querySelector('.project-tags').innerHTML;
            
            // 预览点击事件
            previewBtn.addEventListener('click', function() {
                previewContent.innerHTML = `
                    <h3>${projectTitle}</h3>
                    <p>${projectInfo}</p>
                    <h4>项目描述</h4>
                    <p>${projectDesc}</p>
                    <h4>标签</h4>
                    <div class="project-tags">${projectTags}</div>
                    <div style="margin-top: 2rem; text-align: right;">
                        <button id="view-full-report" class="view-btn" style="margin-right: 1rem;">查看完整报告</button>
                        <button id="close-preview" style="padding: 0.5rem 1.5rem; background-color: #666; color: white; border: none; border-radius: 4px; cursor: pointer;">关闭</button>
                    </div>
                `;
                
                // 查看完整报告按钮
                const viewFullBtn = previewContent.querySelector('#view-full-report');
                const originalViewBtn = item.querySelector('.view-btn');
                viewFullBtn.setAttribute('href', originalViewBtn.getAttribute('href'));
                viewFullBtn.addEventListener('click', function(e) {
                    if (viewFullBtn.getAttribute('href') !== '#') {
                        // 跳转到完整报告
                        window.location.href = viewFullBtn.getAttribute('href');
                    } else {
                        alert('项目展示：查看 "' + projectTitle + '" 的详细内容');
                    }
                    closePreview();
                });
                
                // 关闭按钮
                previewContent.querySelector('#close-preview').addEventListener('click', closePreview);
                
                // 显示预览
                previewModal.style.display = 'flex';
            });
            
            // 将预览按钮添加到项目中
            const viewBtn = item.querySelector('.view-btn');
            item.querySelector('.project-content').insertBefore(previewBtn, viewBtn);
        });
    }
    
    // 初始化项目预览功能
    addProjectPreview();
    
    // 提交项目按钮点击事件
    const submitBtn = document.querySelector('.submit-btn');
    if (submitBtn) {
        submitBtn.addEventListener('click', function(e) {
            e.preventDefault();
            alert('项目提交功能：跳转到作业提交页面');
            window.location.href = 'assignments.html';
        });
    }
    
    // 平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});