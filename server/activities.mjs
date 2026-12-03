export const ACTIVITY_TEMPLATES = [
  {
    "id": "p02-globalization",
    "session": 1,
    "sourcePdfPage": 2,
    "title": "세계화로 3행시 대회 · 세계화를 한 단어로 정의하기",
    "instructions": [
      "세계화로 3행시 대회",
      "세계화를 한 단어로 정의하기"
    ],
    "fields": [
      {
        "key": "acrostic_se",
        "label": "세 :",
        "type": "textarea",
        "required": true
      },
      {
        "key": "acrostic_gye",
        "label": "계 :",
        "type": "textarea",
        "required": true
      },
      {
        "key": "acrostic_hwa",
        "label": "화 :",
        "type": "textarea",
        "required": true
      },
      {
        "key": "definition",
        "label": "세계화는 ___ 이다.",
        "type": "text",
        "required": true
      },
      {
        "key": "reason",
        "label": "왜냐하면 ___ 이기 때문이다.",
        "type": "textarea",
        "required": true
      }
    ],
    "requiresWorksheetPhoto": true
  },
  {
    "id": "p03-glocalization",
    "session": 2,
    "sourcePdfPage": 3,
    "title": "글로컬라이제이션 전략 세우기",
    "instructions": [
      "다음 중 한 가지 경우를 선택하여 글로컬라이제이션 전략을 세워보자.",
      "메뉴, 인테리어, 판매 대상, 전략 등을 고민해보세요!"
    ],
    "fields": [
      {
        "key": "choice",
        "label": "한 가지 경우 선택",
        "type": "select",
        "required": true,
        "options": [
          "선택 1: 에티오피아에 S 커피 매장 열기",
          "선택 2: 프랑스에서 김치를 활용한 메뉴 개발"
        ]
      },
      {
        "key": "strategy",
        "label": "전략 작성",
        "type": "textarea",
        "required": true
      }
    ],
    "requiresWorksheetPhoto": true,
    "choiceDescriptions": [
      "커피의 원산지로 알려진 아프리카 에티오피아에 S 커피 매장을 열려고 한다. 현지의 기후, 실내 장식, 메뉴, 판매 대상 등을 고려하여 효과적인 계획을 수립해 보자.",
      "미식의 나라로 알려진 프랑스에 식당을 열기 위해 김치를 활용한 메뉴를 개발하려고 한다. 현지의 식문화, 유럽인의 입맛, 식당 분위기 등을 고려하여 매력적인 메뉴를 만들어 보자."
    ]
  },
  {
    "id": "p05-country-match",
    "session": 4,
    "sourcePdfPage": 5,
    "title": "♥ 국가 소개팅 ♥",
    "instructions": [
      "다양한 국가들이 저마다의 이유로 서로 손을 잡고 연합을 구성하고 있습니다. 우리도 어떤 국가의 입장이 되었다고 생각해 봅시다."
    ],
    "fields": [
      {
        "key": "country",
        "label": "나는 ___ 입니다.",
        "type": "text",
        "required": true
      },
      {
        "key": "strength",
        "label": "내가 잘하는 것은 ___ 입니다.",
        "type": "textarea",
        "required": true
      },
      {
        "key": "partner",
        "label": "___ 와 사귀고 싶습니다.",
        "type": "text",
        "required": true
      },
      {
        "key": "reason",
        "label": "왜냐하면 ___ (이)기 때문입니다.",
        "type": "textarea",
        "required": true
      }
    ],
    "requiresWorksheetPhoto": true,
    "example": "나는 대한민국입니다. 내가 잘하는 것은 반도체·자동차 생산입니다. 사우디아라비아와 사귀고 싶습니다. 왜냐하면 사우디아라비아는 석유가 많고 첨단 기술을 서로 교환할 수 있기 때문입니다."
  },
  {
    "id": "p06-separation",
    "session": 5,
    "sourcePdfPage": 6,
    "title": "♥ 나는야 지역 분리 인플루언서 ♥",
    "instructions": [
      "지역 분리 움직임 사례를 보고 어떤 사례인지 맞춘 뒤, 해당 게시물의 헤시태그(#)를 달아줍시다.",
      "여러분은 어떤 입장에 조금 더 공감 가시나요?"
    ],
    "fields": [
      {
        "key": "region",
        "label": "어느 지역 사례인가요?",
        "type": "text",
        "required": true
      },
      {
        "key": "hashtags",
        "label": "게시물의 해시태그",
        "type": "tags",
        "required": true,
        "givenTag": "# 영어vs프랑스어",
        "blankSlots": 11,
        "minFilledUnspecified": true
      },
      {
        "key": "position",
        "label": "저는 ( 캐나다 / 퀘벡 )의 입장에 조금 더 공감돼요.",
        "type": "select",
        "required": true,
        "options": [
          "캐나다",
          "퀘벡"
        ]
      },
      {
        "key": "reason",
        "label": "그 이유는",
        "type": "textarea",
        "required": true
      }
    ],
    "requiresWorksheetPhoto": true,
    "sourceHasImageStimulus": true,
    "notes": [
      "원본에는 게시물 이미지가 자극 자료로 포함됨. 원본 PDF 해당 페이지를 함께 제공해야 함.",
      "해시태그 빈칸 11개에 모두 채우라는 명시가 없으므로 11개를 전부 필수로 강제하지 말 것."
    ]
  },
  {
    "id": "p07-currency",
    "session": 6,
    "sourcePdfPage": 7,
    "title": "나는야 한중일 경제 블록 화폐 디자이너",
    "instructions": [
      "동아시아 3국(한국, 중국, 일본)이 함께 경제 블록을 만들었다고 가정하고, 공용 화폐를 디자인해 봅시다. 한국, 중국, 일본의 특징이 모두 들어가야 합니다."
    ],
    "fields": [
      {
        "key": "unit",
        "label": "화폐의 단위는?",
        "type": "text",
        "required": true
      },
      {
        "key": "note1_value",
        "label": "1번째 지폐: 얼마짜리 지폐인가요?",
        "type": "text",
        "required": true
      },
      {
        "key": "note1_krw",
        "label": "1번째 지폐: 한국 돈으로 얼마인가요?",
        "type": "text",
        "required": true
      },
      {
        "key": "note2_value",
        "label": "2번째 지폐: 얼마짜리 지폐인가요?",
        "type": "text",
        "required": true
      },
      {
        "key": "note2_krw",
        "label": "2번째 지폐: 한국 돈으로 얼마인가요?",
        "type": "text",
        "required": true
      },
      {
        "key": "note3_value",
        "label": "3번째 지폐: 얼마짜리 지폐인가요?",
        "type": "text",
        "required": true
      },
      {
        "key": "note3_krw",
        "label": "3번째 지폐: 한국 돈으로 얼마인가요?",
        "type": "text",
        "required": true
      }
    ],
    "requiresWorksheetPhoto": true,
    "drawingAreas": 3,
    "example": {
      "value": "100루(RU)",
      "krw": "10,000원(WON)"
    },
    "notes": [
      "첫 지폐 블록의 100루와 10,000원은 예시. 그 아래 3개의 빈 지폐 디자인·금액 칸이 있음.",
      "그림은 원본 학습지에 그리고 필수 사진으로 증빙한다. 별도의 그림 설명 필수문항을 임의 추가하지 않는다."
    ]
  },
  {
    "id": "p08-map-app",
    "session": 7,
    "sourcePdfPage": 8,
    "title": "지도 앱 기획자 되어보기!",
    "instructions": [
      "당신은 새로운 지도 앱을 만드는 스타트업 대표입니다. 여러분만의 지도 앱을 제작해 보세요!"
    ],
    "fields": [
      {
        "key": "app_name",
        "label": "① 지도 앱의 이름을 정해보자.",
        "type": "text",
        "required": true
      },
      {
        "key": "target",
        "label": "② 누구를 위한 지도인가?",
        "type": "textarea",
        "required": true
      },
      {
        "key": "needs",
        "label": "③ 이 사람에게 어떤 정보가 필요할까?",
        "type": "textarea",
        "required": true
      },
      {
        "key": "spatial",
        "label": "④ 지도에 어떤 정보를 표시할까? • 공간 정보",
        "type": "textarea",
        "required": true
      },
      {
        "key": "attribute",
        "label": "④ 지도에 어떤 정보를 표시할까? • 속성 정보",
        "type": "textarea",
        "required": true
      }
    ],
    "requiresWorksheetPhoto": true,
    "drawingAreas": [
      {
        "label": "⑤ 앱 마크 디자인",
        "evidence": "worksheetPhoto"
      }
    ],
    "examples": {
      "target": "고등학생, 연인, 관광객, 가족, 운전자, 운동하는 사람",
      "needs": "맛집 / 화장실 / 주차장 / 위험지역 / 버스정류장 / 조용한 장소"
    }
  },
  {
    "id": "p09-community-map",
    "session": 8,
    "sourcePdfPage": 9,
    "title": "직접 해보는 커뮤니티 매핑",
    "instructions": [
      "우리 학급만의 ‘맛집 지도’를 친구들과 함께! 만들어 봅시다.",
      "상황: 점심시간에 우리 학급이 다 같이 외식하기로 함.",
      "조건: (1) 선생님 차를 타고 이동한다고 가정. (대중교통 X) (2) 제한 시간은 단원고 점심시간인 60분 (3) 식사 소요 시간은 최소 10분 (4) 최소 2곳 이상의 맛집을 추가할 것. (5) 맛있어야(?) 함: 대충 때우기 금지"
    ],
    "fields": [],
    "requiresWorksheetPhoto": true,
    "externalActivity": true,
    "externalLinkLabels": [
      "세시지 2-1",
      "세시지 2-2"
    ],
    "needsTeacherReview": true,
    "reviewReason": "원본에는 지도에서 실행하는 QR 외부 활동만 있고 답변 입력 칸이 없음. 활동 내용 제출 방식을 확정해야 하며 임의의 새 필수 서술 문항을 추가하지 말 것."
  },
  {
    "id": "p10-gis-overlay",
    "session": 9,
    "sourcePdfPage": 10,
    "title": "GIS 중첩 분석을 통한 편의점 입지 결정!",
    "instructions": [
      "GIS 기법을 활용하여, 편의점의 입지를 결정해 봅시다!",
      "1. 왼쪽의 구글 드라이브 링크에서 이미지 파일을 모두 다운로드 받습니다.",
      "2. ChatGPT에게 다운로드한 사진을 첨부하고, 아래의 프롬포트를 입력합니다."
    ],
    "fields": [],
    "requiresWorksheetPhoto": true,
    "externalActivity": true,
    "sourcePrompt": "위 4가지 자료를 활용하여 중첩 분석을 하고자 함. 각각 사진의 투명도를 조정하여 겹친 후 나에게 사진으로 제공해 줘. 그리고 어디가 편의점이 입지 하기에 가장 적절한지 몇 개의 후보 위치를 알려줘.",
    "needsTeacherReview": true,
    "reviewReason": "원본에 별도 서술 답변 칸이 없는 외부 ChatGPT 활동. 생성한 중첩 이미지/결과를 제출하는 방식에 대한 교사 결정 필요."
  },
  {
    "id": "p23-landform",
    "session": 16,
    "sourcePdfPage": 23,
    "title": "세계 대지형 프로필 만들기!",
    "instructions": [
      "세계 대지형 중에서 하나를 골라, 해당 지형의 프로필을 만들어 봅시다. (안정육괴, 고기 습곡 산지, 신기 습곡 산지 중 택 1)"
    ],
    "fields": [
      {
        "key": "landform",
        "label": "선택한 세계 대지형",
        "type": "select",
        "required": true,
        "options": [
          "안정육괴",
          "고기 습곡 산지",
          "신기 습곡 산지"
        ]
      },
      {
        "key": "name",
        "label": "□ 이름 :",
        "type": "text",
        "required": true
      },
      {
        "key": "height",
        "label": "□ 해발고도 : ☆☆☆☆☆",
        "type": "rating",
        "required": true,
        "options": [
          1,
          2,
          3,
          4,
          5
        ]
      },
      {
        "key": "resources",
        "label": "□ 보유 자원 :",
        "type": "textarea",
        "required": true
      },
      {
        "key": "features",
        "label": "□ 특이 사항 :",
        "type": "textarea",
        "required": true
      }
    ],
    "requiresWorksheetPhoto": true,
    "drawingAreas": [
      {
        "label": "모습 그리기",
        "evidence": "worksheetPhoto"
      }
    ],
    "notes": [
      "해발고도는 원본에서 별 5개를 표시하는 상대 평가 형식. 고도 m 입력으로 바꾸지 말 것."
    ]
  },
  {
    "id": "p26-relocation",
    "session": 19,
    "sourcePdfPage": 26,
    "title": "세계 인구 재배치 프로젝트!",
    "instructions": [
      "당신은 ‘세계 인구 재배치 프로젝트’의 책임자입니다. 인구 1억 명을 한 지역으로 이주시켜야 합니다. 다음 지역 중 하나를 선택하고, 사람들이 이곳으로 이동하도록 만들려면, 어떤 변화가 필요할지 2가지 제시하세요."
    ],
    "fields": [
      {
        "key": "region",
        "label": "선택 지역 :",
        "type": "select",
        "required": true,
        "options": [
          "사하라 사막",
          "시베리아",
          "아마존 열대 우림",
          "안데스 고원",
          "북극권"
        ]
      },
      {
        "key": "change1",
        "label": "필요한 변화 (1) :",
        "type": "textarea",
        "required": true
      },
      {
        "key": "factor1",
        "label": "어떤 인구 분포 요인과 관련되는가?",
        "type": "select",
        "required": true,
        "options": [
          "자연",
          "인문"
        ]
      },
      {
        "key": "change2",
        "label": "필요한 변화 (2) :",
        "type": "textarea",
        "required": true
      },
      {
        "key": "factor2",
        "label": "어떤 인구 분포 요인과 관련되는가?",
        "type": "select",
        "required": true,
        "options": [
          "자연",
          "인문"
        ]
      }
    ],
    "requiresWorksheetPhoto": true
  },
  {
    "id": "p27-population-news",
    "session": 20,
    "sourcePdfPage": 27,
    "title": "나는야 인구 문제 리포터!",
    "instructions": [
      "2050년의 세계를 상상해 보세요. 세계 인구 증가와 관련하여 실제 뉴스에 등장할 법한 사건 하나를 만들고, 그 사건을 설명하는 뉴스 헤드라인과 핵심 내용을 작성해 보세요."
    ],
    "fields": [
      {
        "key": "headline",
        "label": "1. 뉴스 제목 (= 헤드라인)",
        "type": "text",
        "required": true
      },
      {
        "key": "country",
        "label": "2. 사건 발생 국가",
        "type": "text",
        "required": true
      },
      {
        "key": "problem",
        "label": "3. 어떤 문제가 발생했는가?",
        "type": "textarea",
        "required": true
      },
      {
        "key": "cause",
        "label": "4. 왜 그 문제가 발생했는가?",
        "type": "textarea",
        "required": true
      }
    ],
    "requiresWorksheetPhoto": true
  },
  {
    "id": "p28-population-manual",
    "session": 21,
    "sourcePdfPage": 28,
    "title": "우리 마을 인구 사용 설명서!",
    "instructions": [
      "“우리 마을의 인구 구조가 크게 변한다면?” 우리 지역이 다음 두 상황 중 하나가 되었다고 가정하세요.",
      "① 어린이와 청소년이 지금보다 훨씬 많아진다. ② 노인 인구가 지금보다 훨씬 많아진다.",
      "우리 마을에서 사라질 것 1가지, 새롭게 생길 것 2가지, 가장 먼저 바뀌어야 할 공간 1곳을 결정하세요."
    ],
    "fields": [
      {
        "key": "situation",
        "label": "내가 선택한 상황",
        "type": "select",
        "required": true,
        "options": [
          "① 어린이와 청소년이 지금보다 훨씬 많아진다.",
          "② 노인 인구가 지금보다 훨씬 많아진다."
        ]
      },
      {
        "key": "disappear",
        "label": "우리 마을에서 사라질 것 1가지 (+왜?)",
        "type": "textarea",
        "required": true
      },
      {
        "key": "appear",
        "label": "우리 마을에서 새롭게 생길 것 1가지 (+왜?)",
        "type": "textarea",
        "required": true
      },
      {
        "key": "space",
        "label": "가장 먼저 바뀌어야 할 공간 1가지 (+왜?)",
        "type": "textarea",
        "required": true
      }
    ],
    "requiresWorksheetPhoto": true,
    "needsTeacherReview": true,
    "reviewReason": "원본 지시문 ‘새롭게 생길 것 2가지’와 실제 표 ‘새롭게 생길 것 1가지’가 불일치. 원본 표 1칸 구조 보존; 교사 확인 전 임의 수정 금지."
  },
  {
    "id": "p30-migration-mbti",
    "session": 22,
    "sourcePdfPage": 30,
    "title": "해보자! ★ 이주 성향 MBTI ★",
    "instructions": [
      "아래의 활동을 통해 나의 이주 성격을 알아보자!",
      "밸런스 질문에 따라, 1점(전혀 그렇지 않다) ~ 5점(매우 그렇다)에 체크 표시(√)"
    ],
    "fields": [],
    "requiresWorksheetPhoto": true,
    "mbtiGroups": [
      {
        "code": "G/H",
        "questions": [
          "새로운 지역에서 살아볼 기회가 생기면 설렌다.",
          "익숙한 환경을 떠나는 것이 크게 두렵지 않다.",
          "친구나 가족과 떨어지더라도 새로운 경험을 위해 이주할 수 있다.",
          "평생 살던 곳이라도 더 좋은 기회가 있다면 떠날 수 있다.",
          "새로운 도시에서 처음부터 인간관계를 만들어 보는 것도 재미있을 것 같다."
        ],
        "low": "H",
        "high": "G"
      },
      {
        "code": "W/L",
        "questions": [
          "월급이 높은 곳이라면 생활환경이 조금 불편해도 갈 수 있다.",
          "이주할 지역을 선택할 때 가장 먼저 일자리와 소득을 확인할 것 같다.",
          "힘들더라도 경제적으로 더 성장할 수 있는 지역을 선택하고 싶다.",
          "살기 좋은 환경보다 높은 연봉이 더 매력적으로 느껴진다.",
          "이주를 결정할 때 ‘얼마나 벌 수 있는가’를 중요하게 생각한다."
        ],
        "low": "L",
        "high": "W"
      },
      {
        "code": "R/S",
        "questions": [
          "아무도 가보지 않은 지역에서 살아보는 것도 재미있을 것 같다.",
          "성공 가능성이 있다면 실패할 가능성이 있어도 도전한다.",
          "새로운 나라의 언어를 잘 몰라도 일단 가볼 수 있다.",
          "안정적인 삶보다 새로운 기회를 선택하는 편이다.",
          "이주 후 예상하지 못한 문제가 생겨도 어떻게든 해결할 수 있다고 생각한다."
        ],
        "low": "S",
        "high": "R"
      },
      {
        "code": "P/O",
        "questions": [
          "이주하기 전에 집, 직장, 교통 등을 꼼꼼하게 조사할 것이다.",
          "중요한 일을 할 때 미리 계획을 세워두는 편이다.",
          "이주할 지역을 정하면 구체적인 생활 계획부터 세울 것 같다.",
          "예상하지 못한 상황이 생기는 것을 별로 좋아하지 않는다.",
          "즉흥적으로 이주하기보다는 충분히 준비한 뒤 움직이고 싶다."
        ],
        "low": "O",
        "high": "P"
      }
    ],
    "scoreRange": [
      1,
      5
    ],
    "threshold": {
      "low": [
        5,
        15
      ],
      "high": [
        16,
        25
      ]
    },
    "computedOutputs": [
      "각 그룹 합계",
      "나의 이주 MBTI는? 나는 ___ 형 이주자!"
    ]
  },
  {
    "id": "p31-mayor",
    "session": 23,
    "sourcePdfPage": 31,
    "title": "시장님은 처음이라 ♪(´▽｀)",
    "instructions": [
      "여러분은 이주민이 급증한 도시에 부임한 초임 시장입니다. 노동력 부족 문제를 해결하면서 지역 주민과 이주민이 함께 살아갈 수 있도록 정책 하나를 제안하세요.",
      "1. 우리 도시의 변화: 이주민 증가로 나타날 긍정적 변화와 갈등을 각각 1개씩 쓰시오.",
      "2. 시장으로서 펼칠 나의 정책: 두 집단(기존 주민 vs 이주민)이 함께 살아가기 위한 정책 하나를 제안하고, 그 이유를 설명하시오.",
      "3. 정책의 한계: 이 정책으로 혜택을 보는 집단과 불편을 겪을 수 있는 집단을 각각 쓰시오. 그리고 왜?"
    ],
    "fields": [
      {
        "key": "positive",
        "label": "긍정적 변화 :",
        "type": "textarea",
        "required": true
      },
      {
        "key": "conflict",
        "label": "갈등 :",
        "type": "textarea",
        "required": true
      },
      {
        "key": "policy_name",
        "label": "정책명 :",
        "type": "text",
        "required": true
      },
      {
        "key": "policy",
        "label": "정책의 내용 :",
        "type": "textarea",
        "required": true
      },
      {
        "key": "reason",
        "label": "이러한 정책을 제안한 이유 :",
        "type": "textarea",
        "required": true
      },
      {
        "key": "benefit",
        "label": "혜택 :",
        "type": "text",
        "required": true
      },
      {
        "key": "disadvantage",
        "label": "불편 :",
        "type": "text",
        "required": true
      },
      {
        "key": "limit_reason",
        "label": "왜? :",
        "type": "textarea",
        "required": true
      }
    ],
    "requiresWorksheetPhoto": true
  },
  {
    "id": "p32-food-contract",
    "session": 23,
    "sourcePdfPage": 32,
    "title": "식량 에이전트 : 긴급 식량 수입 계약하기!",
    "instructions": [
      "세계적인 이상기후로 일부 지역의 식량 생산량이 감소했습니다. 여러분은 국가의 식량 확보 담당자입니다. 쌀·밀·옥수수 중 하나를 선택하고, 안정적으로 식량을 확보할 계획을 세워야 합니다."
    ],
    "fields": [
      {
        "key": "crop",
        "label": "① 내가 확보할 식량은? 선택한 작물 :",
        "type": "select",
        "required": true,
        "options": [
          "쌀",
          "밀",
          "옥수수"
        ]
      },
      {
        "key": "crop_reason",
        "label": "선택 이유 :",
        "type": "textarea",
        "required": true
      },
      {
        "key": "region",
        "label": "② 어디에서 확보할 것인가? 주요 생산 지역 :",
        "type": "text",
        "required": true
      },
      {
        "key": "region_reason",
        "label": "선택 근거 :",
        "type": "textarea",
        "required": true
      },
      {
        "key": "strategy_crop",
        "label": "③ 우리나라는 ___ 을",
        "type": "text",
        "required": true
      },
      {
        "key": "strategy_region",
        "label": "___ 에서 확보하겠다.",
        "type": "text",
        "required": true
      },
      {
        "key": "strategy_reason",
        "label": "그 이유는 ___ 이기 때문이다.",
        "type": "textarea",
        "required": true
      }
    ],
    "requiresWorksheetPhoto": true,
    "notes": [
      "인구 단원 PDF p31과 같은 23차시로 인쇄됨. 제목·페이지를 함께 표기하여 구분."
    ]
  },
  {
    "id": "p33-food-ceo",
    "session": 24,
    "sourcePdfPage": 33,
    "title": "글로벌 식량 기업 CEO의 최종 선택",
    "instructions": [
      "여러분은 글로벌 곡물 기업의 CEO입니다. 다음 전략 중 하나를 선택해 이윤을 확보하고, 그로 인해 발생할 수 있는 문제와 해결 방안을 제시하세요."
    ],
    "fields": [
      {
        "key": "strategy",
        "label": "① 나의 경영 전략 선택",
        "type": "select",
        "required": true,
        "options": [
          "A 곡물 사재기",
          "B 유통 혁신",
          "C 고수익 시장 집중"
        ]
      },
      {
        "key": "profit",
        "label": "② 기대하는 이윤: 이 전략으로 어떻게 돈을 벌 수 있을까?",
        "type": "textarea",
        "required": true
      },
      {
        "key": "problem",
        "label": "③ 예상되는 문제: 식량 가격, 사람들의 식량 확보에 이 선택이 어떤 영향을 미칠까?",
        "type": "textarea",
        "required": true
      },
      {
        "key": "ethical",
        "label": "④ 윤리적 CEO의 역할 (지속가능경영): 이윤을 추구하면서 식량 문제를 악화시키지 않는 방법은?",
        "type": "textarea",
        "required": true
      }
    ],
    "requiresWorksheetPhoto": true
  },
  {
    "id": "p34-zero-hunger-campaign",
    "session": 24,
    "sourcePdfPage": 34,
    "title": "나는야 단원고 2030 제로 헝거 캠페인 기획자",
    "instructions": [
      "여러분은 WFP의 제로 헝거 캠페인을 홍보하는 콘텐츠 기획자입니다. 단원고 학생들이 세계 식량 문제에 관심을 갖고 행동하도록 SNS 게시물 한 개를 기획하세요. 단순히 불쌍함을 강조하기보다, 문제의 원인이나 해결을 위한 행동이 드러나도록 구성하세요."
    ],
    "fields": [
      {
        "key": "slogan",
        "label": "캠페인 문구 (사람들의 관심을 끌 한 문장)",
        "type": "textarea",
        "required": true
      },
      {
        "key": "hashtags",
        "label": "핵심 해시태그",
        "type": "tags",
        "required": true,
        "blankSlots": 12,
        "minFilledUnspecified": true
      }
    ],
    "requiresWorksheetPhoto": true,
    "notes": [
      "원본 4행×3열 해시태그 칸. 전부 작성하라는 명시 없으므로 12개 전체 필수 강제 금지.",
      "같은 PDF p34 오른쪽에 제로 헝거 틱톡 챌린지라는 별도 활동이 있음."
    ]
  },
  {
    "id": "p34-zero-hunger-challenge",
    "session": 24,
    "sourcePdfPage": 34,
    "title": "내가 만드는 제로 헝거 틱톡 챌린지",
    "instructions": [
      "아무 노래나 일단 틀어~ ♪ so su su su supernova ♪ You You You You like it's magnetic ♪",
      "코로나 시기부터 SNS에서 챌린지가 유행하고 있습니다. 댄스 챌린지 말고, 제로 헝거 캠페인 챌린지를 구상 해볼까요?"
    ],
    "fields": [
      {
        "key": "name",
        "label": "챌린지 이름",
        "type": "text",
        "required": true
      },
      {
        "key": "action",
        "label": "참여자가 해야 할 행동",
        "type": "textarea",
        "required": true
      }
    ],
    "requiresWorksheetPhoto": true
  },
  {
    "id": "p35-smile-curve",
    "session": 25,
    "sourcePdfPage": 35,
    "title": "직접 그리는 Smile 곡선!",
    "instructions": [
      "한 제품이 소비자에게 전달되기까지는 다양한 활동이 필요합니다. 하지만 모든 활동에서 만들어지는 부가 가치가 같은 것은 아닙니다. 여러분은 글로벌 기업의 입지 전략 담당자입니다. 아래의 (A), (B), (C)에 들어가야 할 주요 기능을 알맞게 배치하세요."
    ],
    "fields": [
      {
        "key": "manufacturing",
        "label": "제조, 표준화된 서비스",
        "type": "select",
        "required": true,
        "options": [
          "A",
          "B",
          "C"
        ]
      },
      {
        "key": "research",
        "label": "기초 및 응용 연구 개발, 디자인, 상업화",
        "type": "select",
        "required": true,
        "options": [
          "A",
          "B",
          "C"
        ]
      },
      {
        "key": "marketing",
        "label": "마케팅, 광고 및 브랜드 관리, 물류, 판매 후 서비스",
        "type": "select",
        "required": true,
        "options": [
          "A",
          "B",
          "C"
        ]
      }
    ],
    "requiresWorksheetPhoto": true,
    "sourceHasImageStimulus": true,
    "diagramDescription": "U자 곡선에서 A 왼쪽 위, B 오른쪽 위, C 가운데 아래. 실제 원본 그래프와 함께 표시."
  },
  {
    "id": "p36-energy-future",
    "session": 26,
    "sourcePdfPage": 36,
    "title": "인류 에너지 소비의 미래를 설계하라!",
    "instructions": [
      "여러분은 2050년 미래 사회의 에너지 정책을 결정하는 에너지 전략가입니다. 인류가 안정적으로 에너지를 사용하면서 환경 문제까지 해결할 수 있도록 미래의 에너지 소비 구조를 설계해 보세요."
    ],
    "fields": [
      {
        "key": "coal",
        "label": "① 에너지 활용 비중 선정하기: 석탄 (%)",
        "type": "number",
        "required": true
      },
      {
        "key": "oil",
        "label": "석유 (%)",
        "type": "number",
        "required": true
      },
      {
        "key": "gas",
        "label": "천연가스 (%)",
        "type": "number",
        "required": true
      },
      {
        "key": "renewable",
        "label": "신·재생 E (%)",
        "type": "number",
        "required": true
      },
      {
        "key": "pros_cons",
        "label": "② 위 비율을 채택할 경우의 장·단점은 무엇일까요? (환경, 경제, 미래 등등의 관점에서)",
        "type": "textarea",
        "required": true
      },
      {
        "key": "slogan",
        "label": "③ 내가 설계한 에너지 비율을 홍보하는 슬로건 만들기",
        "type": "textarea",
        "required": true
      }
    ],
    "requiresWorksheetPhoto": true,
    "suggestedValidation": "각 비율 0~100, 합계 100. 원본에 합계 규칙이 직접 쓰여 있지는 않으므로 교사 검토 설정으로 구분.",
    "example": "더 나은 우리의 미래를 위한, 신재생 에너지 사회!"
  },
  {
    "id": "p37-energy-date",
    "session": 27,
    "sourcePdfPage": 37,
    "title": "♥ 에너지 자원 소개팅 ♥",
    "instructions": [
      "석탄, 석유, 천연가스가 여러분에게 자신을 어필하고 있습니다. 우리나라의 에너지 장관이라면 누구를 선택하시겠습니까? 각자의 장단점을 고려해 최고의 에너지 파트너를 선택하세요!"
    ],
    "fields": [
      {
        "key": "coal",
        "label": "1. 각각의 매력 포인트 1가지씩! — 석탄",
        "type": "textarea",
        "required": true
      },
      {
        "key": "oil",
        "label": "1. 각각의 매력 포인트 1가지씩! — 석유",
        "type": "textarea",
        "required": true
      },
      {
        "key": "gas",
        "label": "1. 각각의 매력 포인트 1가지씩! — 천연가스",
        "type": "textarea",
        "required": true
      },
      {
        "key": "partner",
        "label": "2. 우리나라의 에너지 파트너 1순위 선정하기!",
        "type": "textarea",
        "required": true
      }
    ],
    "requiresWorksheetPhoto": true,
    "sourceHasImageStimulus": true,
    "notes": [
      "원본 1번은 세 자원의 매력 포인트를 한 답변칸에 쓰도록 구성. 모바일에서 자원별 입력칸으로 분리할 경우 같은 질문의 하위 항목임을 표시. 별도 선택 이유 필수문항 추가 금지."
    ]
  },
  {
    "id": "p38-energy-factcheck",
    "session": 28,
    "sourcePdfPage": 38,
    "title": "친환경 에너지 가짜 뉴스 팩트체크",
    "instructions": [
      "SNS에 다음과 같은 게시물이 올라왔습니다. 여러분은 팩트체커입니다. 게시물의 주장이 사실인지 판단하고, 지리적 근거를 들어 올바른 정보로 수정하세요!"
    ],
    "fields": [
      {
        "key": "factcheck",
        "label": "게시물의 사실 판단·지리적 근거·올바른 정보로 수정",
        "type": "textarea",
        "required": true
      }
    ],
    "requiresWorksheetPhoto": true,
    "stimulus": "태양광 발전은 태양빛을 이용하기 때문에 날씨가 흐리거나 비가 오는 날에도 맑은 날과 똑같은 양의 전기를 생산할 수 있다. 풍력 발전은 바람을 이용하므로 바람이 강하게 불수록 발전량이 무한정 증가하며, 바람이 가장 강한 지역이 최고의 발전 입지이다. 바이오 에너지는 식물과 미생물을 활용하기 때문에 생산 과정에서 환경 문제가 발생하지 않으며, 식량 생산에도 영향을 주지 않는다. 수력 발전은 물의 흐름을 이용하므로 하천의 유량이나 낙차와 관계없이 물만 있다면 어디서든 효율적으로 전기를 생산할 수 있다. 지열 발전은 지구 내부의 열을 이용하므로 화산 활동이나 판의 경계와 관계없이 세계 어느 지역에서나 동일한 조건으로 전기를 생산할 수 있다.",
    "notes": [
      "답변 라벨은 원본 지시문을 요약한 접근성 라벨이며 별도의 새 문항을 뜻하지 않음."
    ]
  },
  {
    "id": "p39-environment-prescription",
    "session": 29,
    "sourcePdfPage": 39,
    "title": "환경 문제 긴급 처방전",
    "instructions": [
      "여러분은 세계 환경 문제 해결을 위한 긴급 처방 전문가입니다. 아래 환경 문제 중 하나를 선택하여 원인과 영향을 진단하고, 이를 해결할 수 있는 가장 효과적인 처방을 내려보세요!"
    ],
    "fields": [
      {
        "key": "disease",
        "label": "병명 :",
        "type": "text",
        "required": true
      },
      {
        "key": "cause_damage",
        "label": "발생 원인 및 예상되는 피해 :",
        "type": "textarea",
        "required": true
      },
      {
        "key": "solution",
        "label": "나만의 해결 처방 :",
        "type": "textarea",
        "required": true
      }
    ],
    "requiresWorksheetPhoto": true,
    "notes": [
      "원본 지시문은 ‘아래 환경 문제’라 하나 별도 선택 목록이 텍스트 추출에 없음. 병명 자유입력 유지, 선택 항목을 임의 생성하지 말 것."
    ]
  },
  {
    "id": "p40-environment-citizen",
    "session": 30,
    "sourcePdfPage": 40,
    "title": "나는 환경 이슈를 해결하는 세계시민!",
    "instructions": [
      "환경 문제를 해결하기 위해서, 여러분이 할 수 있는 일을 생각해 보세요. 여러분이 꿈꾸는 장래 희망과 연관 지어서, 무엇을 할 수 있을지 고민해 보세요!"
    ],
    "fields": [
      {
        "key": "dream",
        "label": "나의 장래 희망 :",
        "type": "text",
        "required": true
      },
      {
        "key": "solution",
        "label": "환경 문제 해결 방안 :",
        "type": "textarea",
        "required": true
      }
    ],
    "requiresWorksheetPhoto": true
  },
  {
    "id": "p42-conflict-mediation",
    "session": 31,
    "sourcePdfPage": 42,
    "title": "세계 분쟁 해결을 위한 국제 중재단",
    "instructions": [
      "여러분은 UN에서 파견한 국제 분쟁 중재단입니다. 다음 분쟁 중 하나를 선택하고, 분쟁 당사국들이 받아들일 수 있는 해결 방안을 제시하세요. 단, 반드시 분쟁이 발생한 지역의 지리적 특성을 활용해야 합니다."
    ],
    "fields": [
      {
        "key": "region",
        "label": "내가 선택한 분쟁 지역과 당사국은?",
        "type": "textarea",
        "required": true
      },
      {
        "key": "cause",
        "label": "왜 분쟁이 발생하였는가?",
        "type": "textarea",
        "required": true
      },
      {
        "key": "solution",
        "label": "내가 생각하는 해결 방안은?",
        "type": "textarea",
        "required": true
      },
      {
        "key": "benefits",
        "label": "이 해결 방안이 양측에 어떤 이익을 가져다줄 수 있는가?",
        "type": "textarea",
        "required": true
      }
    ],
    "requiresWorksheetPhoto": true,
    "notes": [
      "원본 PDF p42에 31차시로 인쇄. 앞 p41은 32차시이므로 차시 순 정렬 시 재배치할 것.",
      "분쟁 명칭 목록·지도는 PDF p43 추가 자료 참고. 학생용 선택문항으로 임의 정답형 강제 금지."
    ]
  },
  {
    "id": "p41-dark-tourism",
    "session": 32,
    "sourcePdfPage": 41,
    "title": "우리 마을 다크 투어리즘 여행 기획자",
    "instructions": [
      "여러분은 우리 마을을 전문적으로 소개하는 여행 기획자입니다. 우리 마을에 남아 있는 역사적 아픔과 기억의 장소를 찾아 다크 투어리즘 여행 코스를 만들어 보세요. 단순히 관광하는 여행이 아니라, 과거의 사건을 기억하고 오늘날 우리에게 주는 교훈을 전달하는 여행이어야 합니다."
    ],
    "fields": [
      {
        "key": "place",
        "label": "우리 마을 또는 인근 지역에서 역사적 비극과 아픔을 간직한 장소",
        "type": "textarea",
        "required": true
      },
      {
        "key": "event",
        "label": "그곳에서 무슨 사건이 있었나요?",
        "type": "textarea",
        "required": true
      },
      {
        "key": "course",
        "label": "어떻게 코스를 짜고 싶나요?",
        "type": "textarea",
        "required": true
      },
      {
        "key": "lesson",
        "label": "여행자에게 전달하고 싶은 역사적 교훈 한 문장",
        "type": "textarea",
        "required": true
      }
    ],
    "requiresWorksheetPhoto": true
  }
];
