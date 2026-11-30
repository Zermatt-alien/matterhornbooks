// 마테호른 북스 홈페이지 설정. API_URL = 구글 시트 Apps Script 웹 앱 주소(…/exec). 비우면 예시 데이터로 보이는 미리보기 모드.
// STORE_URL = 네이버 스마트스토어. 도서 탭 '구매 링크'가 비어 있는 책은 여기로 연결됩니다.
window.MB_CONFIG = {
  API_URL: "https://script.google.com/macros/s/AKfycbw8z3Rd2VDyuF_nXZ3PgwjNV5WtiVwnwLwrCGpj64qyJNulpI1V5xoKyd3o40hn8GqJaw/exec",
  STORE_URL: "https://smartstore.naver.com/matterhornbooks",
  // 홈페이지에 보일 책 아이디와 순서 (비우면 도서 탭 전체)
  // 물리학편(phys)은 개정 중이라 잠시 내림(2026-11-29). 다시 올릴 때 맨 앞에 "phys"를 넣으면 됨
  SHOW_BOOKS: ["me1", "me2", "rw1", "rw2"],
  // 정오표 화면에 보일 책 (SHOW_BOOKS에서 내린 책도 정오표는 받을 수 있게)
  ERRATA_BOOKS: ["phys", "me1", "me2", "rw1", "rw2"],
  // 시트 도서 탭에 없거나 비어 있는 칸을 채움 (시트에 값이 있으면 시트가 우선)
  BOOK_INFO: {
    phys: { cover: "assets/img/cover-physics.jpg", errataPdf: "assets/errata/phys-1.pdf" },
    me1: { cover: "assets/img/cover-me1.jpg", errataPdf: "assets/errata/me1-1.pdf", answerPdf: "assets/answers/me1.pdf" },
    me2: { target: "Ⅲ. 화학 변화의 자발성 · Ⅳ. 반응 속도", cover: "assets/img/cover-me2.jpg", errataPdf: "assets/errata/me2-1.pdf", answerPdf: "assets/answers/me2.pdf" },
    rw1: { series: "화학 반응의 세계 유형훈련 300제", title: "1권", target: "Ⅰ. 산 염기 평형", cover: "assets/img/cover-rw1.jpg", errataPdf: "assets/errata/rw1-1.pdf", answerPdf: "assets/answers/rw1.pdf" },
    rw2: { series: "화학 반응의 세계 유형훈련 300제", title: "2권", target: "Ⅱ. 산화·환원 반응", cover: "assets/img/cover-rw2.jpg", errataPdf: "assets/errata/rw2-1.pdf", answerPdf: "assets/answers/rw2.pdf" }
  },
  // 숨길 공지 번호
  HIDE_NOTICES: [1],  // 1 = 물리학편 새 책 공지 (개정 중이라 숨김)
  NOTICE_DATE: "2026-11-17",
  ADD_NOTICES: [
    { id: 3, date: "2026-11-17", category: "안내", pinned: true,
      title: "스마트스토어 구매는 준비 중입니다",
      body: "마테호른 북스를 찾아 주셔서 진심으로 감사드립니다.\n현재 네이버 스마트스토어에서는 아직 책을 구매하실 수 없습니다. 기다리시게 해 드려 죄송합니다.\n구매가 가능해지면 이 공지사항에 다시 알려 드리겠습니다. 조금만 기다려 주시면 감사하겠습니다." }
  ]
};
