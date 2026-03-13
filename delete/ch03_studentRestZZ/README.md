# ch03_student - 학생 정보 관리 시스템

## 프로젝트 설명
ch02_studentcopy의 **학생 정보 관리 기능**에 ch03_word의 **라우팅 및 데이터 관리 기술**을 적용한 교육용 프로젝트입니다.

## 사용 기술
- **React 19.1.0**
- **React Router DOM 7.6.0** - 페이지 라우팅 (ch03_word의 기술)
- **Custom Hook (useFetch)** - 데이터 페칭 (ch03_word의 기술)
- **JSON 데이터베이스** - 학생 정보 저장 (ch03_word의 기술)
- **REST API** - CRUD 작업

## 폴더 구조
```
src/
├── components/
│   ├── Header.jsx           # 헤더 및 네비게이션
│   ├── StudentList.jsx      # 학생 목록 조회
│   ├── StudentDetail.jsx    # 학생 상세 정보
│   ├── StudentCreate.jsx    # 학생 추가
│   ├── StudentUpdate.jsx    # 학생 정보 수정
│   ├── StudentDelete.jsx    # 학생 정보 삭제
│   └── EmptyPage.jsx        # 404 페이지
├── hooks/
│   └── useFetch.js          # 커스텀 데이터 페칭 훅
├── db/
│   └── data.json            # 학생 데이터베이스
├── App.js                    # 라우팅 설정
├── App.css                   # 스타일시트
└── index.js                  # 진입점
```

## 라우팅 구조 (ch03_word 기술 적용)
| 경로 | 컴포넌트 | 기능 |
|------|---------|------|
| `/` | StudentList | 학생 목록 조회 |
| `/create` | StudentCreate | 새 학생 추가 |
| `/student/:id` | StudentDetail | 학생 상세 정보 조회 |
| `/student/:id/update` | StudentUpdate | 학생 정보 수정 |
| `/student/:id/delete` | StudentDelete | 학생 정보 삭제 |
| `*` | EmptyPage | 존재하지 않는 페이지 |

## 설치 및 실행

### 1. 의존성 설치
```bash
npm install
```

### 2. JSON 서버 실행 (localhost:3010)
```bash
npm install -g json-server
json-server --watch src/db/data.json --port 3010
```

### 3. React 개발 서버 실행
```bash
npm start
```

## 주요 학습 포인트

### 1. React Router DOM 사용 (ch03_word에서 적용)
- `BrowserRouter`로 라우팅 설정
- `Routes`와 `Route`로 경로별 컴포넌트 연결
- `Link`로 페이지 이동
- `useParams`, `useNavigate` 훅으로 동적 라우팅

### 2. Custom Hook - useFetch (ch03_word 기술)
- API에서 데이터를 자동으로 페칭
- 컴포넌트에서 간단하게 사용 가능
- 재사용성 높은 코드

### 3. JSON 데이터베이스 (ch03_word 기술)
- `db/data.json` 파일로 데이터 관리
- 서버 없이 로컬에서 CRUD 테스트 가능
- `json-server` 패키지로 RESTful API 제공

### 4. REST API 호출
```javascript
// GET - 데이터 조회
fetch(url).then(res => res.json())

// POST - 새 데이터 추가
fetch(url, { method: "POST", body: JSON.stringify(data) })

// PATCH - 데이터 수정
fetch(url, { method: "PATCH", body: JSON.stringify(data) })

// DELETE - 데이터 삭제
fetch(url, { method: "DELETE" })
```

## 실행 결과
- ✅ 학생 목록 조회
- ✅ 학생 상세 정보 선택
- ✅ 새로운 학생 추가
- ✅ 학생 정보 수정
- ✅ 학생 정보 삭제
- ✅ URL 라우팅으로 페이지 네비게이션

## 교육 활용
이 프로젝트는 다음 개념을 학습하기 위해 설계되었습니다:
- React의 상태 관리 (useState)
- 효과 관리 (useEffect)
- Custom Hooks 개발
- React Router의 기본 사용법
- RESTful API 호출
- 컴포넌트 분리 및 구조화
- CSS를 통한 스타일링

## 참고
- `ch02_studentcopy`: 원본 CRUD 기능 (모드 기반)
- `ch03_word`: 라우팅, 커스텀 훅, JSON DB 기술 출처
