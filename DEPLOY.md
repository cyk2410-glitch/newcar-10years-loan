# 종합 자동차 홈페이지 V9 배포 안내
기존 newcar-10years-loan Cloudflare Pages 프로젝트의 연결 GitHub 저장소를 사용합니다. 새 프로젝트를 만들지 않습니다.
1. 기존 저장소 백업 후 별도 테스트 브랜치에 ZIP 내부 파일을 반영합니다. functions/, lib/, _routes.json 필수. 이전 뉴스 관리자/API 파일은 제거합니다.
2. Cloudflare Preview 배포에서 /api/latest-posts 응답의 posts 6개, warnings 빈 배열, 날짜 최신순을 확인합니다. 홈페이지 원본 보기에서 blog-grid 내부 실제 제목 및 링크를 확인합니다.
3. 검증 후 운영 브랜치에 반영합니다. 기존 빌드 설정은 유지합니다.
4. 운영 주소는 기존 sitemap의 https://newcar-10years-loan.pages.dev/ 기준입니다. 실제 대표 주소가 다르면 prepare_domain.py로 변경하세요.
5. 운영 배포 후 robots.txt, sitemap.xml, canonical 및 원본 HTML 확인. Google Search Console 및 네이버 서치어드바이저 URL 검사와 사이트맵 제출. 실제 색인 및 AI 인용은 별도 확인 대상입니다.
뉴스 KV 및 비밀번호는 필요 없습니다. 모의 테스트: node --experimental-default-type=module tests/blog-test.mjs
