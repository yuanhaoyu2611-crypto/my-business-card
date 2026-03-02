// 数据存储键名
const STORAGE_KEYS = {
    CARD_IMAGE: 'business_card_image',
    PERSONAL_INFO: 'personal_info',
    EXPERIENCES: 'experiences',
    USER_ID: 'user_id',
    FRIENDS: 'friends',
    WECHAT_QR: 'wechat_qr'
};

// 全局状态
let currentUserId = null;
let isVisitorMode = false;
let visitorUserId = null;
let visitorUserInfo = null;
let isWechatEnv = false;
let currentOcrResult = null;

// DOM 元素
const elements = {
    cardUpload: document.getElementById('cardUpload'),
    cardPreview: document.getElementById('cardPreview'),
    uploadPlaceholder: document.getElementById('uploadPlaceholder'),
    cardImage: document.getElementById('cardImage'),
    btnChangePhoto: document.getElementById('btnChangePhoto'),
    btnOcr: document.getElementById('btnOcr'),
    ocrLoading: document.getElementById('ocrLoading'),
    infoForm: document.getElementById('infoForm'),
    experienceModal: document.getElementById('experienceModal'),
    experienceForm: document.getElementById('experienceForm'),
    btnAddExperience: document.getElementById('btnAddExperience'),
    btnCloseModal: document.getElementById('btnCloseModal'),
    btnCancel: document.getElementById('btnCancel'),
    experienceList: document.getElementById('experienceList'),
    emptyState: document.getElementById('emptyState'),
    modalTitle: document.getElementById('modalTitle'),
    expCurrent: document.getElementById('expCurrent'),
    // 访客相关
    visitorBanner: document.getElementById('visitorBanner'),
    visitorTargetName: document.getElementById('visitorTargetName'),
    btnCreateMine: document.getElementById('btnCreateMine'),
    btnAddFriendSystem: document.getElementById('btnAddFriendSystem'),
    // 分享相关
    btnShare: document.getElementById('btnShare'),
    shareModal: document.getElementById('shareModal'),
    btnCloseShareModal: document.getElementById('btnCloseShareModal'),
    shareLink: document.getElementById('shareLink'),
    btnCopyLink: document.getElementById('btnCopyLink'),
    myShareId: document.getElementById('myShareId'),
    btnCopyId: document.getElementById('btnCopyId'),
    // 好友相关
    btnAddFriend: document.getElementById('btnAddFriend'),
    addFriendModal: document.getElementById('addFriendModal'),
    btnCloseAddFriend: document.getElementById('btnCloseAddFriend'),
    friendsList: document.getElementById('friendsList'),
    emptyFriends: document.getElementById('emptyFriends'),
    friendCount: document.getElementById('friendCount'),
    // 添加好友标签页
    tabBtnsSmall: document.querySelectorAll('.tab-btn-small'),
    tabById: document.getElementById('tabById'),
    tabScan: document.getElementById('tabScan'),
    friendIdInput: document.getElementById('friendIdInput'),
    btnSearchFriend: document.getElementById('btnSearchFriend'),
    searchResult: document.getElementById('searchResult'),
    scanLinkInput: document.getElementById('scanLinkInput'),
    btnParseLink: document.getElementById('btnParseLink'),
    // 查看好友名片
    viewCardModal: document.getElementById('viewCardModal'),
    btnCloseViewCard: document.getElementById('btnCloseViewCard'),
    viewCardContent: document.getElementById('viewCardContent'),
    // 标签页
    tabBtns: document.querySelectorAll('.tab-btn[data-tab]'),
    tabInfo: document.getElementById('tabInfo'),
    tabFriends: document.getElementById('tabFriends'),
    // 微信相关
    wechatTips: document.getElementById('wechatTips'),
    btnWechatShare: document.getElementById('btnWechatShare'),
    btnWechatShareMain: document.getElementById('btnWechatShareMain'),
    wechatGuideModal: document.getElementById('wechatGuideModal'),
    // OCR
    ocrModal: document.getElementById('ocrModal'),
    btnCloseOcr: document.getElementById('btnCloseOcr'),
    btnOcrCancel: document.getElementById('btnOcrCancel'),
    btnOcrConfirm: document.getElementById('btnOcrConfirm'),
    ocrName: document.getElementById('ocrName'),
    ocrTitle: document.getElementById('ocrTitle'),
    ocrCompany: document.getElementById('ocrCompany'),
    ocrPhone: document.getElementById('ocrPhone'),
    ocrEmail: document.getElementById('ocrEmail'),
    ocrAddress: document.getElementById('ocrAddress'),
    // 创建名片弹窗
    createCardModal: document.getElementById('createCardModal'),
    createCardTargetName: document.getElementById('createCardTargetName')
};

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    checkLocalFile(); // 检查是否在本地打开
    checkWechatEnv();
    initUser();
    checkVisitorMode();
    bindEvents();
    
    if (!isVisitorMode) {
        loadMyData();
    }
});

// 检查是否在本地打开
function checkLocalFile() {
    if (window.location.protocol === 'file:') {
        showLocalFileWarning();
        return true;
    }
    return false;
}

// 显示本地文件警告
function showLocalFileWarning() {
    const warning = document.createElement('div');
    warning.className = 'local-file-warning';
    warning.innerHTML = `
        <div class="warning-content">
            <h3>⚠️ 当前为本地文件打开</h3>
            <p>二维码分享功能需要部署到网站才能正常使用</p>
            <p>请按 README.md 指引部署到 GitHub Pages 或 Vercel</p>
            <div class="warning-actions">
                <a href="https://github.com/new" target="_blank" class="btn-deploy">
                    🚀 去 GitHub 创建仓库
                </a>
                <button onclick="this.parentElement.parentElement.parentElement.remove()" class="btn-dismiss">
                    我知道了
                </button>
            </div>
        </div>
    `;
    document.body.insertBefore(warning, document.body.firstChild);
}

// 检查微信环境
function checkWechatEnv() {
    const ua = navigator.userAgent.toLowerCase();
    isWechatEnv = ua.indexOf('micromessenger') !== -1;
    
    if (isWechatEnv) {
        elements.btnWechatShareMain.style.display = 'flex';
        elements.btnShare.style.display = 'none';
        
        // 微信内优化提示
        if (window.location.protocol !== 'file:') {
            showWechatWelcome();
        }
    } else {
        elements.wechatTips.style.display = 'block';
    }
}

// 微信内欢迎提示
function showWechatWelcome() {
    // 检查是否是第一次访问
    const hasVisited = localStorage.getItem('hasVisitedInWechat');
    if (!hasVisited) {
        localStorage.setItem('hasVisitedInWechat', 'true');
        
        const welcome = document.createElement('div');
        welcome.className = 'wechat-welcome';
        welcome.innerHTML = `
            <div class="welcome-content">
                <span class="welcome-icon">🎉</span>
                <p>在微信中使用体验更佳！</p>
                <p class="welcome-tip">点击右上角菜单可以分享给好友</p>
                <button onclick="this.parentElement.parentElement.remove()">知道了</button>
            </div>
        `;
        document.body.appendChild(welcome);
        
        setTimeout(() => welcome.remove(), 5000);
    }
}

// 初始化用户ID
function initUser() {
    currentUserId = localStorage.getItem(STORAGE_KEYS.USER_ID);
    if (!currentUserId) {
        currentUserId = generateUserId();
        localStorage.setItem(STORAGE_KEYS.USER_ID, currentUserId);
    }
}

// 生成用户ID
function generateUserId() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let id = '';
    for (let i = 0; i < 6; i++) {
        id += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return id;
}

// 检查访客模式
function checkVisitorMode() {
    const urlParams = new URLSearchParams(window.location.search);
    visitorUserId = urlParams.get('user');
    
    if (visitorUserId && visitorUserId !== currentUserId) {
        isVisitorMode = true;
        loadVisitorData(visitorUserId);
    } else if (visitorUserId === currentUserId) {
        // 访问自己的链接，清除参数
        window.history.replaceState({}, document.title, window.location.pathname);
        loadMyData();
    }
}

// 加载访客数据
function loadVisitorData(userId) {
    const userPrefix = `user_${userId}_`;
    
    visitorUserInfo = localStorage.getItem(`${userPrefix}${STORAGE_KEYS.PERSONAL_INFO}`);
    const visitorCardImage = localStorage.getItem(`${userPrefix}${STORAGE_KEYS.CARD_IMAGE}`);
    const visitorExperiences = localStorage.getItem(`${userPrefix}${STORAGE_KEYS.EXPERIENCES}`);
    
    if (!visitorUserInfo) {
        showToast('该用户不存在', 'error');
        backToHome();
        return;
    }
    
    const info = JSON.parse(visitorUserInfo);
    
    // 显示访客横幅
    elements.visitorBanner.style.display = 'block';
    elements.visitorTargetName.textContent = info.name || '好友';
    
    // 显示访客名片
    if (visitorCardImage) {
        displayCardImage(visitorCardImage);
    }
    
    populateForm(info);
    
    if (visitorExperiences) {
        renderExperiences(JSON.parse(visitorExperiences));
    }
    
    // 禁用编辑
    disableEditMode();
    
    // 检查是否已经是好友
    const friends = JSON.parse(localStorage.getItem(getStorageKey(STORAGE_KEYS.FRIENDS)) || '[]');
    const isFriend = friends.some(f => f.userId === userId);
    
    if (isFriend) {
        elements.btnAddFriendSystem.style.display = 'none';
    } else {
        elements.btnAddFriendSystem.style.display = 'inline-flex';
        elements.btnAddFriendSystem.onclick = () => addFriendDirect(userId);
    }
}

// 直接添加好友（从访客横幅）
function addFriendDirect(friendId) {
    const userInfo = localStorage.getItem(`user_${friendId}_${STORAGE_KEYS.PERSONAL_INFO}`);
    if (!userInfo) {
        showToast('用户不存在', 'error');
        return;
    }
    
    const info = JSON.parse(userInfo);
    const friends = JSON.parse(localStorage.getItem(getStorageKey(STORAGE_KEYS.FRIENDS)) || '[]');
    
    if (friends.some(f => f.userId === friendId)) {
        showToast('已经是好友了');
        return;
    }
    
    friends.push({
        userId: friendId,
        name: info.name,
        title: info.title,
        company: info.company,
        position: info.title,
        addedAt: new Date().toISOString()
    });
    
    localStorage.setItem(getStorageKey(STORAGE_KEYS.FRIENDS), JSON.stringify(friends));
    showToast('名片好友添加成功！');
    elements.btnAddFriendSystem.style.display = 'none';
}

// 加载我的数据
function loadMyData() {
    loadCardImage();
    loadPersonalInfo();
    loadExperiences();
    loadFriends();
}

// 禁用编辑模式
function disableEditMode() {
    const inputs = document.querySelectorAll('#infoForm input, #infoForm textarea');
    inputs.forEach(input => input.disabled = true);
    
    elements.btnChangePhoto.style.display = 'none';
    elements.btnOcr.style.display = 'none';
    elements.btnShare.style.display = 'none';
    elements.btnWechatShareMain.style.display = 'none';
    elements.btnAddExperience.style.display = 'none';
    elements.btnAddFriend.style.display = 'none';
    document.querySelector('.btn-save').style.display = 'none';
}

// 返回首页
function backToHome() {
    window.location.href = window.location.pathname;
}

// 创建我的名片
function createMyCard() {
    // 生成新的用户ID
    currentUserId = generateUserId();
    localStorage.setItem(STORAGE_KEYS.USER_ID, currentUserId);
    
    // 清除访客模式
    isVisitorMode = false;
    visitorUserId = null;
    
    // 清空所有数据，准备创建新名片
    const keys = Object.values(STORAGE_KEYS);
    for (const key of keys) {
        if (key !== STORAGE_KEYS.USER_ID) {
            localStorage.removeItem(getStorageKey(key));
        }
    }
    
    // 刷新页面
    window.location.href = window.location.pathname;
}

// 显示创建名片弹窗
function showCreateCardModal() {
    const info = visitorUserInfo ? JSON.parse(visitorUserInfo) : {};
    elements.createCardTargetName.textContent = info.name || '好友';
    elements.createCardModal.classList.add('active');
}

// 关闭创建名片弹窗
function closeCreateCardModal() {
    elements.createCardModal.classList.remove('active');
}

// 确认创建名片
function confirmCreateCard() {
    closeCreateCardModal();
    createMyCard();
}

// 绑定事件
function bindEvents() {
    // 名片上传
    if (!isVisitorMode) {
        elements.cardPreview.addEventListener('click', (e) => {
            if (e.target !== elements.btnChangePhoto) {
                elements.cardUpload.click();
            }
        });
        
        elements.btnChangePhoto.addEventListener('click', (e) => {
            e.stopPropagation();
            elements.cardUpload.click();
        });
        
        elements.cardUpload.addEventListener('change', handleCardUpload);
        
        // 个人信息表单
        elements.infoForm.addEventListener('submit', savePersonalInfo);
        
        // OCR按钮
        elements.btnOcr.addEventListener('click', startOCR);
        
        // OCR弹窗
        elements.btnCloseOcr.addEventListener('click', closeOcrModal);
        elements.btnOcrCancel.addEventListener('click', closeOcrModal);
        elements.btnOcrConfirm.addEventListener('click', applyOcrResult);
        elements.ocrModal.addEventListener('click', (e) => {
            if (e.target === elements.ocrModal) closeOcrModal();
        });
        
        // 经历相关
        elements.btnAddExperience.addEventListener('click', () => openModal());
        elements.experienceForm.addEventListener('submit', saveExperience);
        
        // 分享
        elements.btnShare.addEventListener('click', openShareModal);
        elements.btnCopyLink.addEventListener('click', copyShareLink);
        elements.btnCopyId.addEventListener('click', copyShareId);
        
        // 好友
        elements.btnAddFriend.addEventListener('click', openAddFriendModal);
        elements.btnSearchFriend.addEventListener('click', searchFriend);
        elements.btnParseLink.addEventListener('click', parseShareLink);
        
        // 标签页
        elements.tabBtns.forEach(btn => {
            btn.addEventListener('click', () => switchTab(btn));
        });
    }
    
    // 访客模式按钮
    if (isVisitorMode) {
        elements.btnCreateMine.addEventListener('click', showCreateCardModal);
    }
    
    // 经历弹窗
    elements.btnCloseModal.addEventListener('click', closeModal);
    elements.btnCancel.addEventListener('click', closeModal);
    elements.experienceModal.addEventListener('click', (e) => {
        if (e.target === elements.experienceModal) closeModal();
    });
    
    // 至今复选框
    elements.expCurrent.addEventListener('change', (e) => {
        const expEndDate = document.getElementById('expEndDate');
        expEndDate.disabled = e.target.checked;
        if (e.target.checked) expEndDate.value = '';
    });
    
    // 分享弹窗
    elements.btnCloseShareModal.addEventListener('click', closeShareModal);
    elements.shareModal.addEventListener('click', (e) => {
        if (e.target === elements.shareModal) closeShareModal();
    });
    
    // 微信分享
    elements.btnWechatShare.addEventListener('click', showWechatGuide);
    elements.btnWechatShareMain.addEventListener('click', showWechatGuide);
    
    // 添加好友弹窗
    elements.btnCloseAddFriend.addEventListener('click', closeAddFriendModal);
    elements.addFriendModal.addEventListener('click', (e) => {
        if (e.target === elements.addFriendModal) closeAddFriendModal();
    });
    
    // 添加好友标签页切换
    elements.tabBtnsSmall.forEach(btn => {
        btn.addEventListener('click', () => {
            elements.tabBtnsSmall.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const tab = btn.dataset.tab;
            document.querySelectorAll('.add-friend-tab-content').forEach(content => {
                content.classList.remove('active');
            });
            document.getElementById(`tab${tab.charAt(0).toUpperCase() + tab.slice(1)}`).classList.add('active');
        });
    });
    
    elements.friendIdInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') searchFriend();
    });
    
    // 查看好友名片
    elements.btnCloseViewCard.addEventListener('click', closeViewCardModal);
    elements.viewCardModal.addEventListener('click', (e) => {
        if (e.target === elements.viewCardModal) closeViewCardModal();
    });
}

// 切换标签页
function switchTab(btn) {
    elements.tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    const tab = btn.dataset.tab;
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(`tab${tab.charAt(0).toUpperCase() + tab.slice(1)}`).classList.add('active');
}

// ============== OCR 名片识别 ==============

async function startOCR() {
    if (!elements.cardImage.src || elements.cardImage.style.display === 'none') {
        showToast('请先上传名片图片', 'error');
        return;
    }
    
    elements.ocrLoading.style.display = 'flex';
    
    try {
        const result = await Tesseract.recognize(
            elements.cardImage.src,
            'chi_sim+eng',
            { logger: m => console.log(m) }
        );
        
        const parsedInfo = parseBusinessCard(result.data.text);
        currentOcrResult = parsedInfo;
        showOcrModal(parsedInfo);
        
    } catch (error) {
        console.error('OCR识别失败:', error);
        showToast('识别失败，请手动填写', 'error');
    } finally {
        elements.ocrLoading.style.display = 'none';
    }
}

function parseBusinessCard(text) {
    const lines = text.split('\n').map(l => l.trim()).filter(l => l);
    const fullText = text.replace(/\n/g, ' ');
    
    const result = { name: '', title: '', company: '', phone: '', email: '', address: '' };
    
    // 提取电话
    const phoneMatch = fullText.match(/1[3-9]\d{9}|(\d{3,4}-)?\d{7,8}/);
    if (phoneMatch) result.phone = phoneMatch[0];
    
    // 提取邮箱
    const emailMatch = fullText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
    if (emailMatch) result.email = emailMatch[0];
    
    // 提取姓名和职位
    const titleKeywords = ['经理', '总监', '工程师', '总裁', 'CEO', 'CTO', 'COO', 'VP', 'Manager', 'Director'];
    const companyKeywords = ['公司', '科技', '集团', '企业', 'Co.', 'Ltd', 'Inc', 'Corp'];
    
    for (const line of lines) {
        if (!result.name && line.length >= 2 && line.length <= 4 && /^[\u4e00-\u9fa5]{2,4}$/.test(line)) {
            if (!titleKeywords.some(kw => line.includes(kw))) {
                result.name = line;
                continue;
            }
        }
        
        if (!result.title && titleKeywords.some(kw => line.includes(kw))) {
            result.title = line;
        }
        
        if (!result.company && companyKeywords.some(kw => line.includes(kw))) {
            result.company = line;
        }
    }
    
    return result;
}

function showOcrModal(info) {
    elements.ocrName.value = info.name || '';
    elements.ocrTitle.value = info.title || '';
    elements.ocrCompany.value = info.company || '';
    elements.ocrPhone.value = info.phone || '';
    elements.ocrEmail.value = info.email || '';
    elements.ocrAddress.value = info.address || '';
    
    elements.ocrModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeOcrModal() {
    elements.ocrModal.classList.remove('active');
    document.body.style.overflow = '';
    currentOcrResult = null;
}

function applyOcrResult() {
    document.getElementById('name').value = elements.ocrName.value;
    document.getElementById('title').value = elements.ocrTitle.value;
    document.getElementById('company').value = elements.ocrCompany.value;
    document.getElementById('phone').value = elements.ocrPhone.value;
    document.getElementById('email').value = elements.ocrEmail.value;
    document.getElementById('location').value = elements.ocrAddress.value;
    
    closeOcrModal();
    showToast('名片信息已填入，请检查确认');
}

// ============== 微信相关功能 ==============

function showWechatGuide() {
    elements.wechatGuideModal.classList.add('active');
}

function closeWechatGuide() {
    elements.wechatGuideModal.classList.remove('active');
}

// ============== 名片功能 ==============

function handleCardUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    if (!file.type.startsWith('image/')) {
        showToast('请上传图片文件', 'error');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = (event) => {
        const imageData = event.target.result;
        localStorage.setItem(getStorageKey(STORAGE_KEYS.CARD_IMAGE), imageData);
        displayCardImage(imageData);
        showToast('名片上传成功');
    };
    reader.readAsDataURL(file);
}

function getStorageKey(key) {
    return `user_${currentUserId}_${key}`;
}

function displayCardImage(imageData) {
    elements.uploadPlaceholder.style.display = 'none';
    elements.cardImage.src = imageData;
    elements.cardImage.style.display = 'block';
    if (!isVisitorMode) {
        elements.btnChangePhoto.style.display = 'block';
        elements.btnOcr.style.display = 'flex';
    }
    elements.cardPreview.classList.add('has-image');
}

function loadCardImage() {
    const imageData = localStorage.getItem(getStorageKey(STORAGE_KEYS.CARD_IMAGE));
    if (imageData) displayCardImage(imageData);
}

function savePersonalInfo(e) {
    e.preventDefault();
    
    const info = {
        name: document.getElementById('name').value,
        title: document.getElementById('title').value,
        company: document.getElementById('company').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        location: document.getElementById('location').value,
        website: document.getElementById('website').value,
        bio: document.getElementById('bio').value,
        wechatId: document.getElementById('wechatId').value
    };
    
    localStorage.setItem(getStorageKey(STORAGE_KEYS.PERSONAL_INFO), JSON.stringify(info));
    showToast('个人信息保存成功');
}

function populateForm(info) {
    if (info.name) document.getElementById('name').value = info.name;
    if (info.title) document.getElementById('title').value = info.title;
    if (info.company) document.getElementById('company').value = info.company;
    if (info.email) document.getElementById('email').value = info.email;
    if (info.phone) document.getElementById('phone').value = info.phone;
    if (info.location) document.getElementById('location').value = info.location;
    if (info.website) document.getElementById('website').value = info.website;
    if (info.bio) document.getElementById('bio').value = info.bio;
    if (info.wechatId) document.getElementById('wechatId').value = info.wechatId;
}

function loadPersonalInfo() {
    const info = JSON.parse(localStorage.getItem(getStorageKey(STORAGE_KEYS.PERSONAL_INFO)) || '{}');
    populateForm(info);
}

function loadExperiences() {
    const experiences = JSON.parse(localStorage.getItem(getStorageKey(STORAGE_KEYS.EXPERIENCES)) || '[]');
    renderExperiences(experiences);
}

function renderExperiences(experiences) {
    elements.experienceList.innerHTML = '';
    
    if (experiences.length === 0) {
        elements.emptyState.style.display = 'block';
        elements.experienceList.style.display = 'none';
        return;
    }
    
    elements.emptyState.style.display = 'none';
    elements.experienceList.style.display = 'flex';
    
    experiences.sort((a, b) => new Date(b.startDate) - new Date(a.startDate));
    
    experiences.forEach(exp => {
        const item = createExperienceElement(exp);
        elements.experienceList.appendChild(item);
    });
}

function createExperienceElement(exp) {
    const div = document.createElement('div');
    div.className = 'experience-item';
    div.dataset.id = exp.id;
    
    const endDateText = exp.current ? '至今' : formatDate(exp.endDate);
    const dateRange = `${formatDate(exp.startDate)} - ${endDateText}`;
    
    const editButtons = isVisitorMode ? '' : `
        <div class="exp-actions">
            <button class="btn-edit" onclick="editExperience('${exp.id}')">编辑</button>
            <button class="btn-delete" onclick="deleteExperience('${exp.id}')">删除</button>
        </div>
    `;
    
    div.innerHTML = `
        <div class="exp-header">
            <div>
                <div class="exp-company">${escapeHtml(exp.company)}</div>
                <div class="exp-position">${escapeHtml(exp.position)}</div>
            </div>
            ${editButtons}
        </div>
        <div class="exp-date">${dateRange}</div>
        ${exp.description ? `<div class="exp-description">${escapeHtml(exp.description)}</div>` : ''}
    `;
    
    return div;
}

function openModal(experience = null) {
    elements.experienceModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    if (experience) {
        elements.modalTitle.textContent = '编辑职业经历';
        document.getElementById('experienceId').value = experience.id;
        document.getElementById('expCompany').value = experience.company;
        document.getElementById('expPosition').value = experience.position;
        document.getElementById('expStartDate').value = experience.startDate;
        document.getElementById('expEndDate').value = experience.endDate;
        document.getElementById('expCurrent').checked = experience.current;
        document.getElementById('expDescription').value = experience.description || '';
        document.getElementById('expEndDate').disabled = experience.current;
    } else {
        elements.modalTitle.textContent = '添加职业经历';
        elements.experienceForm.reset();
        document.getElementById('experienceId').value = '';
        document.getElementById('expEndDate').disabled = false;
    }
}

function closeModal() {
    elements.experienceModal.classList.remove('active');
    document.body.style.overflow = '';
}

function saveExperience(e) {
    e.preventDefault();
    
    const id = document.getElementById('experienceId').value;
    const experience = {
        id: id || Date.now().toString(),
        company: document.getElementById('expCompany').value.trim(),
        position: document.getElementById('expPosition').value.trim(),
        startDate: document.getElementById('expStartDate').value,
        endDate: document.getElementById('expEndDate').value,
        current: document.getElementById('expCurrent').checked,
        description: document.getElementById('expDescription').value.trim()
    };
    
    const experiences = JSON.parse(localStorage.getItem(getStorageKey(STORAGE_KEYS.EXPERIENCES)) || '[]');
    
    if (id) {
        const index = experiences.findIndex(exp => exp.id === id);
        if (index !== -1) experiences[index] = experience;
    } else {
        experiences.push(experience);
    }
    
    localStorage.setItem(getStorageKey(STORAGE_KEYS.EXPERIENCES), JSON.stringify(experiences));
    renderExperiences(experiences);
    closeModal();
    showToast(id ? '经历更新成功' : '经历添加成功');
}

function editExperience(id) {
    const experiences = JSON.parse(localStorage.getItem(getStorageKey(STORAGE_KEYS.EXPERIENCES)) || '[]');
    const experience = experiences.find(exp => exp.id === id);
    if (experience) openModal(experience);
}

function deleteExperience(id) {
    if (!confirm('确定要删除这条职业经历吗？')) return;
    
    let experiences = JSON.parse(localStorage.getItem(getStorageKey(STORAGE_KEYS.EXPERIENCES)) || '[]');
    experiences = experiences.filter(exp => exp.id !== id);
    
    localStorage.setItem(getStorageKey(STORAGE_KEYS.EXPERIENCES), JSON.stringify(experiences));
    renderExperiences(experiences);
    showToast('经历删除成功');
}

// ============== 分享功能 ==============

function openShareModal() {
    elements.shareModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    const shareUrl = `${window.location.origin}${window.location.pathname}?user=${currentUserId}`;
    elements.shareLink.value = shareUrl;
    elements.myShareId.textContent = currentUserId;
    
    document.getElementById('qrcode').innerHTML = '';
    new QRCode(document.getElementById('qrcode'), {
        text: shareUrl,
        width: 150,
        height: 150,
        colorDark: '#667eea',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.M
    });
}

function closeShareModal() {
    elements.shareModal.classList.remove('active');
    document.body.style.overflow = '';
}

function copyShareLink() {
    elements.shareLink.select();
    document.execCommand('copy');
    showToast('链接已复制到剪贴板');
}

function copyShareId() {
    navigator.clipboard.writeText(currentUserId).then(() => {
        showToast('名片ID已复制');
    });
}

// ============== 好友功能 ==============

function loadFriends() {
    const friends = JSON.parse(localStorage.getItem(getStorageKey(STORAGE_KEYS.FRIENDS)) || '[]');
    renderFriends(friends);
}

function renderFriends(friends) {
    elements.friendsList.innerHTML = '';
    elements.friendCount.textContent = friends.length;
    
    if (friends.length === 0) {
        elements.emptyFriends.style.display = 'block';
        elements.friendsList.style.display = 'none';
        return;
    }
    
    elements.emptyFriends.style.display = 'none';
    elements.friendsList.style.display = 'flex';
    
    friends.forEach(friend => {
        const item = createFriendElement(friend);
        elements.friendsList.appendChild(item);
    });
}

function createFriendElement(friend) {
    const div = document.createElement('div');
    div.className = 'friend-item';
    div.dataset.id = friend.userId;
    
    const avatarInitial = friend.name ? friend.name.charAt(0).toUpperCase() : '?';
    
    div.innerHTML = `
        <div class="friend-avatar">${avatarInitial}</div>
        <div class="friend-info">
            <div class="friend-name">${escapeHtml(friend.name || '未知用户')}</div>
            <div class="friend-position">${escapeHtml(friend.position || '')} @ ${escapeHtml(friend.company || '')}</div>
        </div>
        <div class="friend-actions">
            <button class="btn-view-card" onclick="viewFriendCard('${friend.userId}')">查看名片</button>
            <button class="btn-remove-friend" onclick="removeFriend('${friend.userId}')">删除</button>
        </div>
    `;
    
    return div;
}

function openAddFriendModal() {
    elements.addFriendModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    elements.friendIdInput.value = '';
    elements.searchResult.innerHTML = '';
    elements.scanLinkInput.value = '';
}

function closeAddFriendModal() {
    elements.addFriendModal.classList.remove('active');
    document.body.style.overflow = '';
}

function searchFriend() {
    const friendId = elements.friendIdInput.value.trim().toUpperCase();
    if (!friendId) {
        showToast('请输入名片ID', 'error');
        return;
    }
    
    if (friendId === currentUserId) {
        showToast('不能添加自己为好友', 'error');
        return;
    }
    
    const friends = JSON.parse(localStorage.getItem(getStorageKey(STORAGE_KEYS.FRIENDS)) || '[]');
    if (friends.some(f => f.userId === friendId)) {
        showToast('该用户已经是你的名片好友', 'error');
        return;
    }
    
    const userInfo = localStorage.getItem(`user_${friendId}_${STORAGE_KEYS.PERSONAL_INFO}`);
    
    if (!userInfo) {
        elements.searchResult.innerHTML = `
            <div style="text-align: center; padding: 30px; color: #999;">
                <p>未找到该用户</p>
                <p style="font-size: 0.85rem; margin-top: 8px;">请确认ID是否正确</p>
            </div>
        `;
        return;
    }
    
    const info = JSON.parse(userInfo);
    elements.searchResult.innerHTML = `
        <div class="found-user">
            <div class="found-user-avatar">${(info.name || '?').charAt(0).toUpperCase()}</div>
            <div class="found-user-info">
                <div class="found-user-name">${escapeHtml(info.name || '未知用户')}</div>
                <div class="found-user-position">${escapeHtml(info.position || '')} @ ${escapeHtml(info.company || '')}</div>
            </div>
            <button class="btn-add-found" onclick="addFriend('${friendId}')">添加</button>
        </div>
    `;
}

function parseShareLink() {
    const link = elements.scanLinkInput.value.trim();
    if (!link) {
        showToast('请输入分享链接', 'error');
        return;
    }
    
    try {
        const url = new URL(link);
        const userId = url.searchParams.get('user');
        
        if (!userId) {
            showToast('无效的分享链接', 'error');
            return;
        }
        
        elements.friendIdInput.value = userId;
        
        elements.tabBtnsSmall.forEach(b => b.classList.remove('active'));
        document.querySelector('[data-tab="byId"]').classList.add('active');
        document.querySelectorAll('.add-friend-tab-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById('tabById').classList.add('active');
        
        searchFriend();
    } catch (e) {
        showToast('链接格式错误', 'error');
    }
}

function addFriend(friendId) {
    const userInfo = localStorage.getItem(`user_${friendId}_${STORAGE_KEYS.PERSONAL_INFO}`);
    if (!userInfo) {
        showToast('用户不存在', 'error');
        return;
    }
    
    const info = JSON.parse(userInfo);
    const friends = JSON.parse(localStorage.getItem(getStorageKey(STORAGE_KEYS.FRIENDS)) || '[]');
    
    friends.push({
        userId: friendId,
        name: info.name,
        title: info.title,
        company: info.company,
        position: info.title,
        addedAt: new Date().toISOString()
    });
    
    localStorage.setItem(getStorageKey(STORAGE_KEYS.FRIENDS), JSON.stringify(friends));
    renderFriends(friends);
    closeAddFriendModal();
    showToast('名片好友添加成功！');
    
    document.querySelector('.tab-btn[data-tab="friends"]').click();
}

function viewFriendCard(friendId) {
    const userInfo = localStorage.getItem(`user_${friendId}_${STORAGE_KEYS.PERSONAL_INFO}`);
    const userExperiences = localStorage.getItem(`user_${friendId}_${STORAGE_KEYS.EXPERIENCES}`);
    
    if (!userInfo) {
        showToast('无法获取好友信息', 'error');
        return;
    }
    
    const info = JSON.parse(userInfo);
    const experiences = userExperiences ? JSON.parse(userExperiences) : [];
    
    const avatarInitial = info.name ? info.name.charAt(0).toUpperCase() : '?';
    
    let experiencesHtml = '';
    if (experiences.length > 0) {
        experiencesHtml = `
            <div class="view-card-experiences">
                <h5>职业经历</h5>
                ${experiences.map(exp => `
                    <div class="view-exp-item">
                        <div class="view-exp-company">${escapeHtml(exp.company)}</div>
                        <div class="view-exp-position">${escapeHtml(exp.position)}</div>
                        <div class="view-exp-date">${formatDate(exp.startDate)} - ${exp.current ? '至今' : formatDate(exp.endDate)}</div>
                    </div>
                `).join('')}
            </div>
        `;
    }
    
    elements.viewCardContent.innerHTML = `
        <div class="view-card-header">
            <div class="view-card-avatar">${avatarInitial}</div>
            <div class="view-card-basic">
                <h4>${escapeHtml(info.name || '未知用户')}</h4>
                <p>${escapeHtml(info.title || '')} @ ${escapeHtml(info.company || '')}</p>
            </div>
        </div>
        <div class="view-card-info">
            ${info.email ? `
                <div class="view-card-item">
                    <div class="view-card-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                            <polyline points="22,6 12,13 2,6"></polyline>
                        </svg>
                    </div>
                    <div class="view-card-detail">
                        <label>邮箱</label>
                        <span>${escapeHtml(info.email)}</span>
                    </div>
                </div>
            ` : ''}
            ${info.phone ? `
                <div class="view-card-item">
                    <div class="view-card-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                        </svg>
                    </div>
                    <div class="view-card-detail">
                        <label>电话</label>
                        <span>${escapeHtml(info.phone)}</span>
                    </div>
                </div>
            ` : ''}
            ${info.wechatId ? `
                <div class="view-card-item">
                    <div class="view-card-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348z"/>
                        </svg>
                    </div>
                    <div class="view-card-detail">
                        <label>微信号</label>
                        <span>${escapeHtml(info.wechatId)}</span>
                    </div>
                </div>
            ` : ''}
            ${info.location ? `
                <div class="view-card-item">
                    <div class="view-card-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                            <circle cx="12" cy="10" r="3"></circle>
                        </svg>
                    </div>
                    <div class="view-card-detail">
                        <label>所在地</label>
                        <span>${escapeHtml(info.location)}</span>
                    </div>
                </div>
            ` : ''}
        </div>
        ${info.bio ? `
            <div class="view-card-bio">
                <label>个人简介</label>
                <p>${escapeHtml(info.bio)}</p>
            </div>
        ` : ''}
        ${experiencesHtml}
    `;
    
    elements.viewCardModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeViewCardModal() {
    elements.viewCardModal.classList.remove('active');
    document.body.style.overflow = '';
}

function removeFriend(friendId) {
    if (!confirm('确定要删除这位名片好友吗？')) return;
    
    let friends = JSON.parse(localStorage.getItem(getStorageKey(STORAGE_KEYS.FRIENDS)) || '[]');
    friends = friends.filter(f => f.userId !== friendId);
    
    localStorage.setItem(getStorageKey(STORAGE_KEYS.FRIENDS), JSON.stringify(friends));
    renderFriends(friends);
    showToast('名片好友已删除');
}

// ============== 工具函数 ==============

function formatDate(dateString) {
    if (!dateString) return '';
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    return `${year}.${month}`;
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}
