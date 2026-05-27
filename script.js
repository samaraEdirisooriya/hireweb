

const API_BASE_URL = "https://cloud.leonardo.ai/api/rest/v1";
const API_V2_URL = "https://cloud.leonardo.ai/api/rest/v2";

// ─── Translations ────────────────────────────────────────────────────────────
const appTranslations = {
    en: {
        appTitle: "AI Hairstyle Studio",
        uploadTitle: "1. Upload Your Photo",
        uploadDesc: "Upload a clear front-facing selfie. Better photo = more accurate result.",
        takeSelfie: "Take Selfie",
        uploadFile: "Upload File",
        changePhoto: "Change Photo",
        tipsTitle: "Tips for Best Results",
        tip1: "✅ Face the camera directly (front-facing)",
        tip2: "✅ Good lighting — avoid shadows on face",
        tip3: "✅ No sunglasses or hat",
        tip4: "✅ Plain background preferred",
        nextBtn: "Next Step",
        prevBtn: "Back",
        menBtn: "Men",
        womenBtn: "Women",
        selectStyleTitle: "2. Select a Hairstyle",
        selectStyleDesc: "Choose a base style to transform your look.",
        customizeBtn: "Customize",
        customizeTitle: "3. Customize Your Style",
        customizePlaceholder: "Adjust settings and click Generate!",
        controls: "Controls",
        faceAccuracy: "Face Identity Strength",
        accuracyHint: "High = preserves your face more. Low = more creative freedom.",
        hairLength: "Hair Length",
        hairVolume: "Hair Volume",
        hairColor: "Hair Color",
        generateBtn: "Generate Hairstyle",
        generating: "Creating Magic...",
        low: "Low", mid: "Mid", high: "High",
        veryShort: "Very Short", veryLong: "Very Long", long: "Long",
        flat: "Flat", voluminous: "Voluminous",
        stepLabel1: "Upload", stepLabel2: "Style", stepLabel3: "Customize",
        takeSelfieHint: "Capture with camera",
        uploadFileHint: "JPG · PNG",
        capture: "Capture",
        customColor: "Custom:",
        downloadBtn: "Download",
        regenBtn: "Regenerate",
        errorUpload: "Failed to upload image. Please try again.",
        errorGenerate: "Failed to generate hairstyle.",
        errorPhotoRequired: "Please upload a photo first.",
        errorStyleRequired: "Please select a hairstyle.",
        errorAPIKey: "API Key missing. Please check config.js.",
        uploadingStatus: "Uploading photo...",
        uploadDoneStatus: "Photo ready! You can proceed.",
        uploadFailStatus: "Upload failed. Please try again.",
    },
    ko: {
        appTitle: "AI 헤어스타일 스튜디오",
        uploadTitle: "1. 사진 업로드",
        uploadDesc: "정면 셀카를 업로드하세요. 좋은 사진 = 더 정확한 결과.",
        takeSelfie: "셀카 찍기",
        uploadFile: "파일 업로드",
        changePhoto: "사진 변경",
        tipsTitle: "최고의 결과를 위한 팁",
        tip1: "✅ 카메라를 정면으로 바라보세요",
        tip2: "✅ 좋은 조명 — 얼굴 그림자 피하기",
        tip3: "✅ 선글라스나 모자 없이",
        tip4: "✅ 단색 배경 권장",
        nextBtn: "다음 단계",
        prevBtn: "이전",
        menBtn: "남성",
        womenBtn: "여성",
        selectStyleTitle: "2. 헤어스타일 선택",
        selectStyleDesc: "변화를 줄 기본 스타일을 선택하세요.",
        customizeBtn: "맞춤 설정",
        customizeTitle: "3. 스타일 맞춤 설정",
        customizePlaceholder: "설정 후 '생성' 버튼을 클릭하세요!",
        controls: "제어판",
        faceAccuracy: "얼굴 유사도 강도",
        accuracyHint: "높음 = 얼굴 더 보존. 낮음 = 더 창의적인 결과.",
        hairLength: "머리 길이",
        hairVolume: "머리 볼륨",
        hairColor: "머리 색상",
        generateBtn: "헤어스타일 생성",
        generating: "마법을 부리는 중...",
        low: "낮게", mid: "중간", high: "높게",
        veryShort: "아주 짧게", veryLong: "아주 길게", long: "길게",
        flat: "납작하게", voluminous: "풍성하게",
        stepLabel1: "사진 업로드", stepLabel2: "스타일 선택", stepLabel3: "맞춤 설정",
        takeSelfieHint: "카메라로 바로 촬영",
        uploadFileHint: "JPG · PNG",
        capture: "촬영",
        customColor: "커스텀 색상:",
        downloadBtn: "다운로드",
        regenBtn: "다시 생성",
        errorUpload: "이미지 업로드에 실패했습니다.",
        errorGenerate: "헤어스타일 생성에 실패했습니다.",
        errorPhotoRequired: "먼저 사진을 업로드해주세요.",
        errorStyleRequired: "먼저 헤어스타일을 선택해주세요.",
        errorAPIKey: "API 키가 누락되었습니다. config.js를 확인해주세요.",
        uploadingStatus: "사진 업로드 중...",
        uploadDoneStatus: "사진 준비 완료! 다음으로 진행하세요.",
        uploadFailStatus: "업로드 실패. 다시 시도해주세요.",
    }
};

// ─── State ───────────────────────────────────────────────────────────────────
let currentLanguage = 'ko';
let currentGender = 'men';
let uploadedImageId = null;
let selectedBaseStyle = null;
let selectedHairColorName = 'Natural Black';
let customHexColor = null;
let capturedFile = null;
let webcamStream = null;

// ─── Elements ────────────────────────────────────────────────────────────────
const el = {
    langEn: document.getElementById('lang-en'),
    langKo: document.getElementById('lang-ko'),
    stepItems: document.querySelectorAll('.step-item'),
    stepConnectors: [document.getElementById('conn-1-2'), document.getElementById('conn-2-3')],

    photoUpload: document.getElementById('photo-upload'),
    userImagePreview: document.getElementById('user-image-preview'),
    imagePreviewContainer: document.getElementById('image-preview-container'),
    uploadZone: document.getElementById('upload-zone'),
    uploadStatus: document.getElementById('upload-status'),
    openCameraBtn: document.getElementById('open-camera-btn'),
    closeCameraBtn: document.getElementById('close-camera-btn'),
    captureBtn: document.getElementById('capture-btn'),
    cameraContainer: document.getElementById('camera-container'),
    webcamVideo: document.getElementById('webcam-video'),
    snapshotCanvas: document.getElementById('snapshot-canvas'),

    nextToStyles: document.getElementById('next-to-styles'),
    styleThumbnails: document.getElementById('style-thumbnails'),
    prevToUpload: document.getElementById('prev-to-upload'),
    nextToCustomize: document.getElementById('next-to-customize'),

    generatedImage: document.getElementById('generated-image-display'),
    customizePlaceholder: document.getElementById('customize-placeholder'),
    loadingSpinner: document.getElementById('loading-spinner'),
    loadingText: document.getElementById('loading-text'),
    progressBar: document.getElementById('progress-bar'),
    resultActions: document.getElementById('result-actions'),
    downloadBtn: document.getElementById('download-btn'),
    regenerateBtn: document.getElementById('regenerate-btn'),

    accuracySlider: document.getElementById('accuracy-slider'),
    accuracyValue: document.getElementById('accuracy-value'),
    lengthSlider: document.getElementById('length-slider'),
    lengthValue: document.getElementById('length-value'),
    volumeSlider: document.getElementById('volume-slider'),
    volumeValue: document.getElementById('volume-value'),
    colorPalette: document.getElementById('color-palette'),
    customColorPicker: document.getElementById('custom-color-picker'),
    generateBtn: document.getElementById('generate-btn'),
    prevToStyles: document.getElementById('prev-to-styles'),
};

// ─── Hairstyle Data ─────────────────────────────────────────────────────────
const hairstyles = [
    { id: 'men-1',  name: 'Two-Block Cut',   thumbnail: 'Two-Block Cut.png',   prompt: 'two-block undercut hairstyle, shaved faded sides, voluminous textured top, Korean K-pop style' },
    { id: 'men-2',  name: 'Comma Hair',       thumbnail: 'Comma Hair.png',       prompt: 'Korean comma hair, side-swept C-shaped bangs curling inward, middle-length, wispy delicate strands' },
    { id: 'men-3',  name: 'Buzz Cut',         thumbnail: 'Buzz Cut.png',         prompt: 'military buzz cut, extremely short evenly clipped all over, sharp clean hairline edges' },
    { id: 'men-4',  name: 'Permed Waves',     thumbnail: 'Permed Waves.png',     prompt: 'Korean wavy perm hairstyle, naturally bouncy waves with medium length, voluminous airy look' },
    { id: 'men-5',  name: 'Slick Back',       thumbnail: 'Slick Back.png',       prompt: 'slicked-back hair styled rearward with gel, polished glossy finish, professional business look' },
    { id: 'men-6',  name: 'Side Part',        thumbnail: 'Side Part.png',        prompt: 'classic 7:3 side part, neat comb-over, sophisticated and clean formal look' },
    { id: 'men-7',  name: 'Curtain Bangs',    thumbnail: 'Curtain Bangs.png',    prompt: 'curtain bang hairstyle, center-parted bangs that fall and frame both sides of face, soft romantic look' },
    { id: 'men-8',  name: 'Undercut',         thumbnail: 'Undercut.png',         prompt: 'disconnected undercut, closely shaved sides and back, long textured edgy top with movement' },
    { id: 'men-9',  name: 'Textured Crop',    thumbnail: 'Textured Crop.png',    prompt: 'textured French crop with short messy choppy top, faded sides, modern casual street style' },
    { id: 'men-10', name: 'Man Bun',          thumbnail: 'Man Bun.png',          prompt: 'man bun, long hair pulled back and tied in a neat bun on top, artistic stylish look' },
    { id: 'men-11', name: 'Asymmetric',       thumbnail: 'Asymmetric.png',       prompt: 'asymmetric haircut, bold uneven lengths on each side, avant-garde edgy fashion-forward style' },
    { id: 'men-12', name: 'Bleached Blonde',  thumbnail: 'Bleached Blonde.png',  prompt: 'bleached platinum blonde dyed hair, K-pop idol edgy cool tone, uniform bright blonde color' },
];

// ─── Color Data ───────────────────────────────────────────────────────────────
const hairColors = [
    { name: 'Natural Black',     prompt: 'natural glossy jet black hair',            hex: '#111111', img: 'black.png' },
    { name: 'Warm Brown',        prompt: 'warm chestnut brown hair',                 hex: '#6B3A2A', img: 'warm brown.png' },
    { name: 'Ash Brown',         prompt: 'cool-toned ash brown hair',                hex: '#7A6B5C', img: 'ash brown.png' },
    { name: 'Red',               prompt: 'vivid deep red burgundy dyed hair',        hex: '#8B0000', img: 'red.png' },
    { name: 'Platinum',          prompt: 'platinum blonde bleached almost white hair', hex: '#E8E4D9', img: 'platinum.png' },
    { name: 'Silver',            prompt: 'metallic silver grey fashionable hair',    hex: '#A8A8A8', img: 'silver.png' },
    { name: 'Grey',              prompt: 'natural salt-and-pepper grey hair',        hex: '#808080', img: 'grey.png' },
    { name: 'Navy Blue',         prompt: 'dark navy blue dyed fashion hair',         hex: '#00008B', img: 'navy blue.png' },
    { name: 'Rose Gold',         prompt: 'trendy rose gold pinkish-blonde balayage hair', hex: '#C58B8B', img: 'rose gold.png' },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function t(key) { return appTranslations[currentLanguage][key] || key; }

const lengthMap = [
    'extremely short buzz-cut length',
    'short above-ear length',
    'medium shoulder-skimming length',
    'long collarbone length',
    'very long past-shoulder blade length'
];
const volumeMap = [
    'flat sleek low-volume close to scalp',
    'natural medium volume',
    'very voluminous big fluffy and full-bodied'
];
const accuracyMap = ['LOW', 'MID', 'HIGH'];
const accuracyLabels = { en: ['Low', 'Mid', 'High'], ko: ['낮게', '중간', '높게'] };

function getLengthText() {
    const labels = { en: ['Very Short','Short','Medium','Long','Very Long'], ko: ['아주 짧게','짧게','중간','길게','아주 길게'] };
    return labels[currentLanguage][parseInt(el.lengthSlider.value)];
}
function getVolumeText() {
    const labels = { en: ['Flat','Normal','Voluminous'], ko: ['납작하게','보통','풍성하게'] };
    return labels[currentLanguage][parseInt(el.volumeSlider.value)];
}
function getAccuracyText() {
    return accuracyLabels[currentLanguage][parseInt(el.accuracySlider.value)];
}

function updateTranslations() {
    document.querySelectorAll('[data-key]').forEach(el_ => {
        const key = el_.getAttribute('data-key');
        if (!appTranslations[currentLanguage][key]) return;
        const span = el_.querySelector('span:not([data-key])');
        if (span) span.textContent = t(key);
        else el_.textContent = t(key);
    });
    el.lengthValue.textContent = getLengthText();
    el.volumeValue.textContent = getVolumeText();
    el.accuracyValue.textContent = getAccuracyText();
}

function updateStepIndicator(step) {
    el.stepItems.forEach((item, i) => {
        item.classList.remove('active', 'completed');
        if (i + 1 < step) item.classList.add('completed');
        if (i + 1 === step) item.classList.add('active');
    });
    // Fill connectors
    el.stepConnectors.forEach((conn, i) => {
        if (conn) conn.classList.toggle('filled', step > i + 1);
    });
}

function showStep(id) {
    document.querySelectorAll('.app-step').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    const stepNum = id === 'step-upload' ? 1 : id === 'step-select-style' ? 2 : 3;
    updateStepIndicator(stepNum);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setStatus(msg, type = 'info') {
    el.uploadStatus.textContent = msg;
    el.uploadStatus.className = `upload-status ${type}`;
}

// ─── Webcam ───────────────────────────────────────────────────────────────────
el.openCameraBtn.addEventListener('click', async () => {
    try {
        webcamStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
        el.webcamVideo.srcObject = webcamStream;
        el.cameraContainer.style.display = 'flex';
    } catch {
        alert('Cannot access camera. Please allow camera access or upload a photo.');
    }
});

el.closeCameraBtn.addEventListener('click', () => stopCamera());

function stopCamera() {
    if (webcamStream) { webcamStream.getTracks().forEach(t => t.stop()); webcamStream = null; }
    el.cameraContainer.style.display = 'none';
}

el.captureBtn.addEventListener('click', () => {
    const video = el.webcamVideo;
    const canvas = el.snapshotCanvas;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0);
    stopCamera();
    canvas.toBlob(async blob => {
        capturedFile = new File([blob], 'selfie.jpg', { type: 'image/jpeg' });
        showPhotoPreview(capturedFile);
        await handleUpload(capturedFile);
    }, 'image/jpeg', 0.92);
});

// ─── File Upload ──────────────────────────────────────────────────────────────
el.photoUpload.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    showPhotoPreview(file);
    await handleUpload(file);
});

function showPhotoPreview(file) {
    el.userImagePreview.src = URL.createObjectURL(file);
    el.uploadZone.style.display = 'block';
}

async function handleUpload(file) {
    el.nextToStyles.disabled = true;
    setStatus(t('uploadingStatus'), 'info');
    try {
        uploadedImageId = await uploadImageToLeonardo(file);
        if (uploadedImageId) {
            el.nextToStyles.disabled = false;
            setStatus(t('uploadDoneStatus'), 'success');
        }
    } catch (err) {
        console.error('Upload Error:', err);
        setStatus(t('uploadFailStatus'), 'error');
    }
}

// ─── Nav Listeners ────────────────────────────────────────────────────────────
el.langKo.addEventListener('click', () => { currentLanguage = 'ko'; el.langKo.classList.add('active'); el.langEn.classList.remove('active'); updateTranslations(); });
el.langEn.addEventListener('click', () => { currentLanguage = 'en'; el.langEn.classList.add('active'); el.langKo.classList.remove('active'); updateTranslations(); });
el.nextToStyles.addEventListener('click', () => showStep('step-select-style'));
el.prevToUpload.addEventListener('click', () => showStep('step-upload'));
el.nextToCustomize.addEventListener('click', () => showStep('step-customize'));
el.prevToStyles.addEventListener('click', () => showStep('step-select-style'));


el.lengthSlider.addEventListener('input', () => el.lengthValue.textContent = getLengthText());
el.volumeSlider.addEventListener('input', () => el.volumeValue.textContent = getVolumeText());
el.accuracySlider.addEventListener('input', () => el.accuracyValue.textContent = getAccuracyText());

el.generateBtn.addEventListener('click', handleGeneration);
el.regenerateBtn.addEventListener('click', handleGeneration);

el.customColorPicker.addEventListener('input', e => {
    customHexColor = e.target.value;
    selectedHairColorName = null;
    document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('selected'));
});

// ─── Leonardo API ─────────────────────────────────────────────────────────────
async function uploadImageToLeonardo(file) {
    if (!API_KEY || API_KEY.includes('YOUR')) {
        alert(t('errorAPIKey')); return null;
    }
    const ext = file.name.split('.').pop().toLowerCase() === 'png' ? 'png' : 'jpg';
    const initResp = await fetch(`${API_BASE_URL}/init-image`, {
        method: 'POST',
        headers: { 'accept': 'application/json', 'content-type': 'application/json', 'authorization': `Bearer ${API_KEY}` },
        body: JSON.stringify({ extension: ext })
    });
    const initData = await initResp.json();
    const { uploadInitImage } = initData;
    const fields = JSON.parse(uploadInitImage.fields);
    const formData = new FormData();
    for (const k in fields) formData.append(k, fields[k]);
    formData.append('file', file);
    try {
        await fetch(uploadInitImage.url, { method: 'POST', body: formData, mode: 'no-cors' });
    } catch (e) { console.warn('S3 CORS (expected):', e.message); }
    return uploadInitImage.id;
}

async function handleGeneration() {
    if (!uploadedImageId) { alert(t('errorPhotoRequired')); return; }
    if (!selectedBaseStyle) { alert(t('errorStyleRequired')); return; }

    el.customizePlaceholder.style.display = 'none';
    el.generatedImage.style.display = 'none';
    el.resultActions.style.display = 'none';
    el.loadingSpinner.style.display = 'flex';
    el.generateBtn.disabled = true;
    el.regenerateBtn.disabled = true;

    // Fake progress animation
    let prog = 0;
    const progTimer = setInterval(() => {
        prog = Math.min(prog + Math.random() * 5, 90);
        el.progressBar.style.width = prog + '%';
    }, 800);

    try {
        const url = await generateHairstyleImage();
        clearInterval(progTimer);
        el.progressBar.style.width = '100%';
        if (url) {
            el.generatedImage.src = url;
            el.generatedImage.style.display = 'block';
            el.downloadBtn.href = url;
            el.resultActions.style.display = 'flex';
        }
    } catch (err) {
        clearInterval(progTimer);
        console.error('Gen Error:', err);
        alert(t('errorGenerate') + '\n' + err.message);
        el.customizePlaceholder.style.display = 'flex';
    } finally {
        el.loadingSpinner.style.display = 'none';
        el.generateBtn.disabled = false;
        el.regenerateBtn.disabled = false;
        el.progressBar.style.width = '0%';
    }
}

async function generateHairstyleImage() {
    const lengthPrompt = lengthMap[parseInt(el.lengthSlider.value)];
    const volumePrompt = volumeMap[parseInt(el.volumeSlider.value)];
    const strengthLevel = accuracyMap[parseInt(el.accuracySlider.value)];

    let colorPrompt;
    if (customHexColor) {
        colorPrompt = `hair colored in the exact hue of ${customHexColor}`;
    } else {
        const found = hairColors.find(c => c.name === selectedHairColorName);
        colorPrompt = found ? found.prompt : selectedHairColorName + ' hair color';
    }

    const prompt = [
        'An ultra-photorealistic portrait photograph of the same person from the reference photo,',
        'exact same facial features, skin tone, face shape, and identity preserved,',
        `${selectedBaseStyle.prompt},`,
        `${lengthPrompt} hair length,`,
        `${volumePrompt},`,
        `${colorPrompt},`,
        'clean plain light-grey studio background, professional soft box studio lighting,',
        'facing directly forward, neutral relaxed expression,',
        'sharp focus on hair and face, high-end beauty editorial photography style.',
    ].join(' ');

    console.log('🎯 Prompt:', prompt);
    console.log('🔒 Strength:', strengthLevel);

    const body = {
        model: "flux-pro-2.0",
        parameters: {
            width: 768,
            height: 1024,
            prompt: prompt,
            quantity: 1,
            seed: Math.floor(Math.random() * 2147483647),
            guidances: {
                image_reference: [
                    { image: { id: uploadedImageId, type: "UPLOADED" }, strength: strengthLevel }
                ]
            }
        },
        public: false
    };

    const resp = await fetch(`${API_V2_URL}/generations`, {
        method: 'POST',
        headers: { 'accept': 'application/json', 'content-type': 'application/json', 'authorization': `Bearer ${API_KEY}` },
        body: JSON.stringify(body)
    });

    if (!resp.ok) {
        const err = await resp.text();
        console.error('API Error:', err);
        throw new Error(`API Error ${resp.status}: ${err}`);
    }

    const data = await resp.json();
    console.log('Generation started:', data);

    const generationId = data?.generate?.generationId || data?.sdGenerationJob?.generationId;
    if (!generationId) throw new Error('No generationId returned: ' + JSON.stringify(data));

    // Poll for result
    for (let i = 0; i < 40; i++) {
        await new Promise(r => setTimeout(r, 3000));
        el.loadingText.textContent = `${t('generating')} (${Math.min(i * 3 + 3, 120)}s)`;

        const poll = await fetch(`${API_BASE_URL}/generations/${generationId}`, {
            headers: { 'authorization': `Bearer ${API_KEY}` }
        });
        const pollData = await poll.json();
        const gen = pollData.generations_by_pk || pollData.generations_v2?.[0];

        if (gen?.status === 'COMPLETE') return gen.generated_images[0].url;
        if (gen?.status === 'FAILED') throw new Error('Leonardo returned FAILED status');
    }
    throw new Error('Generation timed out after 120 seconds');
}

// ─── Render Functions ─────────────────────────────────────────────────────────
function renderThumbnails() {
    el.styleThumbnails.innerHTML = '';
    hairstyles.forEach(style => {
        const card = document.createElement('div');
        card.className = 'style-card' + (selectedBaseStyle?.id === style.id ? ' selected' : '');
        card.innerHTML = `
            <img src="thumbnails/${style.thumbnail}" alt="${style.name}" onerror="this.src='https://placehold.co/200x240/1a1a2e/a855f7?text=${encodeURIComponent(style.name)}'">
            <div class="style-info"><div class="style-name">${style.name}</div></div>
        `;
        card.addEventListener('click', () => {
            document.querySelectorAll('.style-card').forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            selectedBaseStyle = style;
            el.nextToCustomize.disabled = false;
        });
        el.styleThumbnails.appendChild(card);
    });
}

function renderColorPalette() {
    el.colorPalette.innerHTML = '';
    hairColors.forEach(color => {
        const swatch = document.createElement('div');
        swatch.className = 'color-swatch' + (selectedHairColorName === color.name ? ' selected' : '');
        swatch.style.backgroundImage = `url('colors/${color.img}')`;
        swatch.style.backgroundColor = color.hex;
        swatch.title = color.name;
        swatch.addEventListener('click', () => {
            document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('selected'));
            swatch.classList.add('selected');
            selectedHairColorName = color.name;
            customHexColor = null;
        });
        el.colorPalette.appendChild(swatch);
    });
}

// ─── Init ─────────────────────────────────────────────────────────────────────
    document.addEventListener('DOMContentLoaded', () => {
    updateTranslations();
    renderThumbnails();
    renderColorPalette();
    updateStepIndicator(1);
    el.langKo.classList.add('active');
    el.langEn.classList.remove('active');
    if (!API_KEY || API_KEY.includes('YOUR')) console.warn('⚠️ API Key not set in config.js');
});
