테스트 전용. 운영 main 브랜치에 업로드하지 마세요.
기존 v6 디자인 유지. 캐시 미지원 환경 대응 및 Functions 호출 경로 제한.
Node 모의 RSS 테스트: node --experimental-default-type=module tests/blog-test.mjs
실제 Cloudflare Preview에서 /api/latest-posts 및 메인 화면 확인 필요.
썸네일은 실제 RSS 이미지 제공 여부 미확인으로 추가하지 않았습니다.
