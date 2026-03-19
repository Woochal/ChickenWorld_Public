<div align="center">
<a id="readme-top"></a>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:c3981a,30:d4a84b,60:e8c547,100:c3981a&height=100&section=header&text=&fontSize=0" width="100%"/>

<br>

<img width="3336" height="480" alt="Image" src="https://github.com/user-attachments/assets/5248d65b-6ab7-4ba5-a092-ed21c69f2da5" />

<img width="1994" height="1536" alt="Image" src="https://github.com/user-attachments/assets/30c0b9c4-11ca-4e9e-a546-cf7b5e2cbfac" />

<br><br>

<img width="226" height="87" alt="Image" src="https://github.com/user-attachments/assets/346c2a22-c6bb-4501-b7d7-6c07414596e1" />

### 치킨에 대한 모든 정보를 얻을 수 있는 커뮤니티 서비스

https://www.chickenworld.kr/

</div>

<br>

---

<details>
  <summary>목차</summary>
  <ol>
    <li><a href="#-배경">배경</a></li>
    <li><a href="#-문제-정의">문제 정의</a></li>
    <li><a href="#-솔루션">솔루션</a></li>
    <li>
      <a href="#-기능-소개">기능 소개</a>
      <ul>
        <li><a href="#-도서관">도서관</a></li>
        <li><a href="#-투기장">투기장</a></li>
        <li><a href="#-토론장">토론장</a></li>
        <li><a href="#-시장">시장</a></li>
      </ul>
    </li>
    <li><a href="#-기술-스택">기술 스택</a></li>
    <li><a href="#-로드맵">로드맵</a></li>
  </ol>
</details>

<br>

## 📌 배경

브랜드 치킨의 평균 가격은 6년 사이 약 **27% 상승**했습니다 (2018년 15,400원 → 2024년 19,500원). 가격이 오른 만큼 소비자들은 주문 전 치킨에 대한 정보를 미리 검색하고, 후기와 평점을 참고하는 **신중한 소비** 경향이 뚜렷해지고 있습니다.

<img width="1920" height="1080" alt="Image" src="https://github.com/user-attachments/assets/d472ab93-284d-4138-aad2-21d621ffb8e5" />

실제로 Google Trends 기준, "치킨 추천", "치킨 후기", "치킨 할인" 등 치킨 정보 관련 키워드의 검색량이 이전보다 크게 증가한 것을 확인할 수 있습니다.

<img width="1920" height="1080" alt="Image" src="https://github.com/user-attachments/assets/a57e7ca6-a013-4309-986d-04c4fea3f391" />

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## 🔍 문제 정의

그런데 치킨 정보를 검색할 때, **원하는 정보를 찾지 못하거나 정보를 얻기까지 너무 오랜 시간이 걸리는** 문제가 있습니다. 이유는 아래와 같습니다.

### 1. 정보의 분산 및 부재

모든 치킨 브랜드의 정보를 일괄적으로 정리하여 제공하는 매체가 없습니다. 소비자는 브랜드 홈페이지, 유튜브, 블로그, 배달 앱 등 여러 매체를 돌아다니며 정보를 찾아야 합니다.

### 2. 낮은 정보 신뢰성

| 매체        | 문제점                                |
| ----------- | ------------------------------------- |
| **유튜브**  | 한 사람의 주관적 평가로 객관성이 부족 |
| **블로그**  | 광고를 받고 작성하는 경우가 다수      |
| **배달 앱** | 리뷰 이벤트 등으로 높은 평점을 유도   |

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## 💡 솔루션

| As-is                                 | To-be                                                      |
| ------------------------------------- | ---------------------------------------------------------- |
| 여러 매체를 돌아다니며 오랜 시간 검색 | 모든 브랜드 치킨 정보를 **한 곳에서** 확인                 |
| 찾은 정보가 객관적이지 못해 신뢰 불가 | 유저 평가를 종합한 **객관적이고 신뢰할 수 있는** 정보 제공 |

> **치킨월드**는 치킨을 시키기 전에 항상 찾게 되는 서비스를 목표로 합니다.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## 🎮 기능 소개

치킨월드는 다양한 치킨 정보를 얻을 수 있는 **4가지 핵심 기능**을 제공합니다.

| 기능          | 설명                         |
| ------------- | ---------------------------- |
| 📖 **도서관** | 브랜드 치킨 정보와 유저 평가 |
| ⚔️ **투기장** | 치킨 종류별 유저 선호도      |
| 💬 **토론장** | 치킨에 대한 의견 교류        |
| 🏪 **시장**   | 치킨 할인 정보               |

---

### 📖 도서관

<img width="2894" height="1850" alt="Image" src="https://github.com/user-attachments/assets/9f287747-dadc-4305-8a81-d76dc321a0f6" />

모든 브랜드 치킨의 정보를 한 곳에서 확인할 수 있는 **치킨 백과사전**입니다.

- **기초 정보 제공** — 가격, 원산지, 영양정보 등 브랜드 치킨의 상세 정보 열람
- **유저 코멘트 & 평점** — 해당 치킨에 대한 유저들의 코멘트와 평점 확인
- **검색 & 필터링** — 이름 검색, 종류별·브랜드별 필터로 원하는 치킨을 빠르게 탐색

---

### ⚔️ 투기장

<img width="894" height="445" alt="Image" src="https://github.com/user-attachments/assets/4719d5a6-0fc6-40ce-aecd-0112749db9f7" />

치킨 종류별 **유저 선호도**를 파악할 수 있는 기능입니다.

- 카테고리별로 치킨을 선택하여 토너먼트 형식으로 비교
- 양쪽에 제시되는 치킨 중 더 선호하는 치킨을 선택하며 진행
- 최종 우승 치킨이 유저의 가장 선호하는 치킨으로 기록
- 우승 횟수가 곧 유저들의 **선호도 지표**로 활용

---

### 💬 토론장

<img width="882" height="438" alt="Image" src="https://github.com/user-attachments/assets/aab261bb-24d8-4ff3-95a0-f98bfb782a89" />

치킨에 대한 다양한 의견을 교류할 수 있는 **주간 찬반 토론** 기능입니다.

- 매주 새로운 치킨 관련 토론 주제가 제시
- 찬성·반대 진영에 합류하여 격일로 주장을 작성
- 각 진영의 인기 주장 상위 3개가 대표 주장으로 선정
- 토론 종료 후 **AI 모델이 양측 주장을 분석하여 승자를 판정**하고 판정 근거를 제공
- 베팅 시스템을 통해 토론에 대한 참여도 향상

---

### 🏪 시장

치킨 할인 정보를 확인할 수 있는 기능입니다.

> 🚧 현재 개발 진행 중입니다.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## 🛠 기술 스택

### Frontend

> **Language** : <img src="https://shields.io/badge/JavaScript-F7DF1E?logo=JavaScript&logoColor=000&style=flat" alt="JavaScript">  
> **Library & Framework** : <img src="https://img.shields.io/badge/React-61DAFB.svg?style=flat&logo=react&logoColor=black" alt="React"><img src="https://img.shields.io/badge/Three.js-000000.svg?style=flat&logo=threedotjs&logoColor=white" alt="Three.js"><img src="https://img.shields.io/badge/React%20three%20fiber-8A2BE2" alt="Three.js"><img src="https://img.shields.io/badge/GSAP-88CE02.svg?style=flat&logo=greensock&logoColor=white" alt="GSAP"><img src="https://img.shields.io/badge/Styled_Components-DB7093.svg?style=flat&logo=styledcomponents&logoColor=white" alt="Styled Components"> <img src="https://img.shields.io/badge/React%20Query-FF4154?logo=reactquery&logoColor=fff" alt="React Query">  
> **Build Tool** : <img src="https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=fff " alt="Vite">  
> **Deploy** : <img src="https://img.shields.io/badge/Vercel-%23000000.svg?logo=vercel&logoColor=white" alt="Vercel">

### Backend

> **Language** : <img src="https://img.shields.io/badge/Java-%23ED8B00.svg?logo=openjdk&logoColor=white" alt="Java">  
> **Framework** : <img src="https://img.shields.io/badge/Spring%20Boot-6DB33F?logo=springboot&logoColor=fff)" alt="Spring Boot">  
> **Database** : <img src="https://img.shields.io/badge/MySQL-4479A1?logo=mysql&logoColor=fff" alt="Mysql">  
> **Infrastructure** : <img src="https://custom-icon-badges.demolab.com/badge/AWS-%23FF9900.svg?logo=aws&logoColor=white" alt="AWS">

### Design

> <img src="https://img.shields.io/badge/Figma-F24E1E?logo=figma&logoColor=white" alt="Figma"><img src="https://img.shields.io/badge/Blender-%23F5792A.svg?logo=blender&logoColor=white" alt="Blender">

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## 🗺 로드맵

- [x] 도서관 기능 (치킨 백과사전, 검색/필터링)
- [x] 투기장 기능 (선호도 토너먼트)
- [x] 토론장 기능 (주간 찬반 토론 + AI 판정)
- [x] 랜딩 페이지
- [ ] 시장 기능 (치킨 할인 정보)
- [ ] 광장 기능 (커뮤니티)
- [ ] 리워드 샵
- [ ] 데스크톱 / 모바일 앱 출시

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<br>

<img src="https://capsule-render.vercel.app/api?type=rect&color=0:c3981a,30:d4a84b,60:e8c547,100:c3981a&height=40&section=footer&text=&fontSize=0" width="100%"/>
