// 성지교회 주간 업데이트 데이터 (Antigravity 관리자 모드 목업)
const churchData = {
    weeklyTheme: "내가 너와 함께 하리라",
    weeklyVerse: "여호와께서 모세에게 이르시되 내가 반드시 너와 함께 있으리라 네가 그 백성을 애굽에서 인도하여 낸 후에 너희가 이 산에서 하나님을 섬기리니 이것이 내가 너를 보낸 증거니라 (출애굽기 3:12)",
    weeklyNews: [
        "이번 주일 예배 후 새가족 환영회가 있습니다.",
        "수요 기도회에 많은 참석 바랍니다.",
        "다음 주 금요일엔 청년부 특송이 준비되어 있습니다.",
        "성전 미화 및 환경 정리를 위해 자원봉사자를 모집합니다."
    ],
    offeringAccount: {
        bank: "국민은행",
        accountNumber: "123456-78-901234",
        accountName: "성지교회"
    },
    // 매주 업데이트 되는 주일 대예배 순서
    worshipOrder: [
        { step: "예배 부름", content: "인도자", isHighlight: false },
        { step: "신앙 고백", content: "사도신경", isHighlight: false },
        { 
            step: "입례 찬송", 
            content: "찬송가 8장 (거룩 거룩 거룩 전능하신 주님)", 
            isHighlight: true,
            detailTitle: "찬송가 8장",
            detailContent: "1. 거룩 거룩 거룩 전능하신 주님\n이른 아침 우리 주를 찬양합니다\n거룩 거룩 거룩 자비하신 주님\n성삼위 일체 우리 주로다\n\n2. 거룩 거룩 거룩 주의 보좌 앞에\n모든 성도 금면류관 벗어드리네\n천군천사 모두 주께 엎드려서\n영원히 위에 계신 주로다\n\n3. 거룩 거룩 거룩 주의 빛난 영광\n모든 죄인 눈 어두워 보지 못하네\n거룩하신 이가 주님밖에 없네\n온전히 전능하신 주로다\n\n4. 거룩 거룩 거룩 전능하신 주님\n천지만물 모두 주를 찬양합니다\n거룩 거룩 거룩 자비하신 주님\n성삼위 일체 우리 주로다"
        },
        { step: "교 독 문", content: "교독문 13번 (시편 23편)", isHighlight: false },
        { step: "대표 기도", content: "김장로님", isHighlight: false },
        { 
            step: "성경 봉독", 
            content: "출애굽기 3:1-12", 
            isHighlight: true,
            detailTitle: "출애굽기 3:1-12",
            detailContent: "1 모세가 그의 장인 미디안 제사장 이드로의 양 떼를 치더니 그 떼를 광야 서쪽으로 인도하여 하나님의 산 호렙에 이르매\n2 여호와의 사자가 떨기나무 가운데로부터 나오는 불꽃 안에서 그에게 나타나시니라 그가 보니 떨기나무에 불이 붙었으나 그 떨기나무가 사라지지 아니하는지라\n3 이에 모세가 이르되 내가 돌이켜 가서 이 큰 광경을 보리라 떨기나무가 어찌하여 타지 아니하는고 하니 그 때에\n4 여호와께서 그가 보려고 돌이켜 오는 것을 보신지라 하나님이 떨기나무 가운데서 그를 불러 이르시되 모세야 모세야 하시매 그가 이르되 내가 여기 있나이다\n5 하나님이 이르시되 이리로 가까이 오지 말라 네가 선 곳은 거룩한 땅이니 네 발에서 신을 벗으라\n6 또 이르시되 나는 네 조상의 하나님이니 아브라함의 하나님, 이삭의 하나님, 야곱의 하나님이니라 모세가 하나님 뵈옵기를 두려워하여 얼굴을 가리매\n7 여호와께서 이르시되 내가 애굽에 있는 내 백성의 고통을 분명히 보고 그들이 그들의 감독자로 말미암아 부르짖음을 듣고 그 근심을 알고\n8 내가 내려가서 그들을 애굽인의 손에서 건져내고 그들을 그 땅에서 인도하여 아름답고 광대한 땅, 젖과 꿀이 흐르는 땅 곧 가나안 족속, 헷 족속, 아모리 족속, 브리스 족속, 히위 족속, 여부스 족속의 지방에 데려가려 하노라\n9 이제 가라 이스라엘 자손의 부르짖음이 내게 달하고 애굽 사람이 그들을 괴롭히는 학대도 내가 보았으니\n10 이제 내가 너를 바로에게 보내어 너에게 내 백성 이스라엘 자손을 애굽에서 인도하여 내게 하리라\n11 모세가 하나님께 아뢰되 내가 누구이기에 바로에게 가며 이스라엘 자손을 애굽에서 인도하여 내리이까\n12 하나님이 이르시되 내가 반드시 너와 함께 있으리라 네가 그 백성을 애굽에서 인도하여 낸 후에 너희가 이 산에서 하나님을 섬기리니 이것이 내가 너를 보낸 증거니라"
        },
        { step: "찬   양", content: "할렐루야 찬양대", isHighlight: false },
        { 
            step: "설   교", 
            content: "내가 너와 함께 하리라 (담임 목사)", 
            isHighlight: true,
            detailTitle: "내가 너와 함께 하리라",
            detailContent: "출애굽기 3장을 통해 하나님께서 불안하고 막막한 상황에 놓인 모세에게 어떻게 다가오셨는지 묵상합니다.\n\n우리는 때로 자신의 능력 없음을 한탄하지만, 하나님은 우리의 능력을 묻지 않으시고 '내가 함께 하겠다'는 약속을 주십니다.\n\n한 주간 삶의 자리에서, 불타는 떨기나무처럼 꺼지지 않는 하나님의 사랑과 동행하심을 체험하는 성지교회 성도님들이 되시기를 축복합니다."
        },
        { 
            step: "결단 찬양", 
            content: "찬송가 324장 (예수 나를 오라 하네)", 
            isHighlight: true,
            detailTitle: "찬송가 324장",
            detailContent: "1. 예수 나를 오라 하네 예수 나를 오라 하네\n어디든지 주를 따라 주와 같이 같이 가려네\n(후렴) 주의 인도하심 따라 주의 인도하심 따라\n어디든지 주를 따라 주와 같이 같이 가려네\n\n2. 겟세마네 동산까지 주와 함께 가려 하네\n피 땀 흘린 동산까지 주와 함께 함께 가려네\n\n3. 심판하실 자리까지 주와 함께 가려 하네\n심판하실 자리까지 주와 함께 함께 가려네\n\n4. 주가 크신 은혜 내려 나를 항상 돌보시고\n크신 영광 보여 주며 나와 함께 함께 가시네"
        },
        { step: "축   도", content: "윤효석 담임목사", isHighlight: false }
    ]
};

// 화면에 데이터를 렌더링하는 함수
document.addEventListener('DOMContentLoaded', () => {
    // 테마 및 말씀 업데이트
    const themeElement = document.getElementById('weekly-theme');
    const verseElement = document.getElementById('weekly-verse');
    if (themeElement && verseElement) {
        themeElement.textContent = churchData.weeklyTheme;
        verseElement.textContent = churchData.weeklyVerse;
    }

    // 주간 뉴스 업데이트
    const newsList = document.getElementById('news-list');
    if (newsList) {
        churchData.weeklyNews.forEach(news => {
            const li = document.createElement('li');
            li.textContent = news;
            newsList.appendChild(li);
        });
    }

    // 헌금 계좌 업데이트
    const offeringInfo = document.getElementById('offering-info');
    if (offeringInfo) {
        offeringInfo.innerHTML = `<strong>${churchData.offeringAccount.bank}</strong> ${churchData.offeringAccount.accountNumber} <br/> (예금주: ${churchData.offeringAccount.accountName})`;
    }

    // 주일 예배 순서 업데이트 및 모달 연동
    const worshipOrderList = document.getElementById('worship-order-list');
    if (worshipOrderList) {
        churchData.worshipOrder.forEach(item => {
            const li = document.createElement('li');
            li.className = 'order-item';
            
            const stepSpan = document.createElement('span');
            stepSpan.className = 'order-step';
            stepSpan.textContent = item.step;
            
            const contentSpan = document.createElement('span');
            contentSpan.className = 'order-content-text';
            
            const dotLeader = document.createElement('div');
            dotLeader.className = 'dot-leader';
            
            if (item.isHighlight && item.detailContent) {
                contentSpan.classList.add('highlight', 'clickable');
                contentSpan.innerHTML = `${item.content} <i class="fa-solid fa-up-right-from-square small-icon"></i>`;
                contentSpan.setAttribute('title', '클릭하여 내용 보기');
                
                contentSpan.addEventListener('click', () => {
                    openModal(item.detailTitle, item.detailContent);
                });
            } else {
                contentSpan.textContent = item.content;
            }
            
            li.appendChild(stepSpan);
            li.appendChild(dotLeader);
            li.appendChild(contentSpan);
            
            worshipOrderList.appendChild(li);
        });
    }
});

// 모달 조작 함수
function openModal(title, content) {
    const modal = document.getElementById('worship-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    
    if (modal && modalTitle && modalBody) {
        modalTitle.textContent = title;
        // 줄바꿈 적용 방식을 위해 innerHTML 채택 (보안 이슈가 없는 내부 데이터이므로)
        modalBody.innerHTML = content.replace(/\n/g, '<br/>');
        modal.classList.add('show');
        document.body.style.overflow = 'hidden'; // 배경 스크롤 방지
    }
}

function closeModal() {
    const modal = document.getElementById('worship-modal');
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = ''; // 배경 스크롤 복구
    }
}

// 모달 닫기 이벤트 등록
document.addEventListener('DOMContentLoaded', () => {
    const closeBtn = document.querySelector('.modal-close');
    const modalOverlay = document.getElementById('worship-modal');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }
    
    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });
    }
});
