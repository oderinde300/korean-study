import { useState, useEffect, useCallback } from "react";

// ============================================================
// PERSISTENT STORAGE HOOK (localStorage)
// ============================================================
function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (e) {
      console.error("localStorage write failed:", e);
    }
  };

  return [storedValue, setValue];
}

// ============================================================
// DATA
// ============================================================

const FLASHCARD_DECKS = [
  {
    id: "hangul-vowels",
    title: "Hangul — Vowels",
    category: "Alphabet",
    cards: [
      { front: "ㅏ", back: "a", romanization: "a", example: "아 (a) — Ah!" },
      { front: "ㅓ", back: "eo", romanization: "eo", example: "어 (eo) — Oh (softer)" },
      { front: "ㅗ", back: "o", romanization: "o", example: "오 (o) — Oh!" },
      { front: "ㅜ", back: "u", romanization: "u", example: "우 (u) — Woo" },
      { front: "ㅡ", back: "eu", romanization: "eu", example: "으 (eu) — Uh (flat)" },
      { front: "ㅣ", back: "i", romanization: "i", example: "이 (i) — Ee" },
      { front: "ㅐ", back: "ae", romanization: "ae", example: "애 (ae) — Like 'bed'" },
      { front: "ㅔ", back: "e", romanization: "e", example: "에 (e) — Like 'egg'" },
      { front: "ㅑ", back: "ya", romanization: "ya", example: "야 (ya) — Ya!" },
      { front: "ㅕ", back: "yeo", romanization: "yeo", example: "여 (yeo) — Yuh" },
    ],
  },
  {
    id: "hangul-consonants",
    title: "Hangul — Consonants",
    category: "Alphabet",
    cards: [
      { front: "ㄱ", back: "g/k", romanization: "g/k", example: "가 (ga) — Go" },
      { front: "ㄴ", back: "n", romanization: "n", example: "나 (na) — I/me" },
      { front: "ㄷ", back: "d/t", romanization: "d/t", example: "다 (da) — All" },
      { front: "ㄹ", back: "r/l", romanization: "r/l", example: "라 (ra) — La" },
      { front: "ㅁ", back: "m", romanization: "m", example: "마 (ma) — Ma" },
      { front: "ㅂ", back: "b/p", romanization: "b/p", example: "바 (ba) — Bar" },
      { front: "ㅅ", back: "s", romanization: "s", example: "사 (sa) — Four" },
      { front: "ㅇ", back: "silent/ng", romanization: "ng", example: "아 (a) — Silent at start" },
      { front: "ㅈ", back: "j", romanization: "j", example: "자 (ja) — Ja" },
      { front: "ㅎ", back: "h", romanization: "h", example: "하 (ha) — Ha!" },
    ],
  },
  {
    id: "greetings",
    title: "Greetings & Basics",
    category: "Phrases",
    cards: [
      { front: "안녕하세요", back: "Hello (formal)", romanization: "Annyeonghaseyo", example: "안녕하세요! Nice to meet you." },
      { front: "안녕", back: "Hi / Bye (informal)", romanization: "Annyeong", example: "안녕! See you later." },
      { front: "감사합니다", back: "Thank you (formal)", romanization: "Gamsahamnida", example: "도와줘서 감사합니다. Thank you for helping." },
      { front: "고마워", back: "Thanks (informal)", romanization: "Gomawo", example: "고마워! You're the best." },
      { front: "죄송합니다", back: "I'm sorry (formal)", romanization: "Joesonghamnida", example: "늦어서 죄송합니다. Sorry I'm late." },
      { front: "괜찮아요", back: "It's okay / Are you okay?", romanization: "Gwaenchanayo", example: "괜찮아요? Are you alright?" },
      { front: "네", back: "Yes", romanization: "Ne", example: "네, 맞아요. Yes, that's right." },
      { front: "아니요", back: "No", romanization: "Aniyo", example: "아니요, 다릅니다. No, it's different." },
      { front: "이름이 뭐예요?", back: "What is your name?", romanization: "Ireumi mwoyeyo?", example: "이름이 뭐예요? 저는 토비예요." },
      { front: "반갑습니다", back: "Nice to meet you", romanization: "Bangapseumnida", example: "처음 뵙겠습니다. 반갑습니다!" },
    ],
  },
  {
    id: "numbers",
    title: "Numbers (Native Korean)",
    category: "Numbers",
    cards: [
      { front: "하나", back: "One", romanization: "Hana", example: "사과 하나 주세요. One apple, please." },
      { front: "둘", back: "Two", romanization: "Dul", example: "커피 둘 주세요. Two coffees, please." },
      { front: "셋", back: "Three", romanization: "Set", example: "셋까지 세요. Count to three." },
      { front: "넷", back: "Four", romanization: "Net", example: "넷이서 갑시다. Let's go as four." },
      { front: "다섯", back: "Five", romanization: "Daseot", example: "다섯 시에 만나요. Meet at five o'clock." },
      { front: "여섯", back: "Six", romanization: "Yeoseot", example: "여섯 명이에요. There are six people." },
      { front: "일곱", back: "Seven", romanization: "Ilgop", example: "일곱 살이에요. I am seven years old." },
      { front: "여덟", back: "Eight", romanization: "Yeodeol", example: "여덟 개 있어요. There are eight." },
      { front: "아홉", back: "Nine", romanization: "Ahop", example: "아홉 시예요. It is nine o'clock." },
      { front: "열", back: "Ten", romanization: "Yeol", example: "열 명 왔어요. Ten people came." },
    ],
  },
  {
    id: "daily-phrases",
    title: "Daily Life Phrases",
    category: "Phrases",
    cards: [
      { front: "밥 먹었어요?", back: "Have you eaten?", romanization: "Bap meogeosseoyo?", example: "밥 먹었어요? — A common Korean greeting." },
      { front: "어디예요?", back: "Where is it?", romanization: "Eodiyeyo?", example: "화장실 어디예요? Where is the restroom?" },
      { front: "얼마예요?", back: "How much is it?", romanization: "Eolmayeyo?", example: "이거 얼마예요? How much is this?" },
      { front: "모르겠어요", back: "I don't know", romanization: "Moreugesseoyo", example: "길을 모르겠어요. I don't know the way." },
      { front: "도와주세요", back: "Please help me", romanization: "Dowajuseyo", example: "도와주세요! Please help me!" },
      { front: "천천히 말해주세요", back: "Please speak slowly", romanization: "Cheoncheonhi malhaejuseyo", example: "천천히 말해주세요. I'm still learning." },
      { front: "화장실이 어디예요?", back: "Where is the restroom?", romanization: "Hwajangsiri eodiyeyo?", example: "실례지만 화장실이 어디예요?" },
      { front: "배고파요", back: "I'm hungry", romanization: "Baegopayo", example: "배고파요. 뭐 먹을까요? I'm hungry. What shall we eat?" },
      { front: "피곤해요", back: "I'm tired", romanization: "Pigonhaeyo", example: "오늘 많이 피곤해요. I'm very tired today." },
      { front: "좋아요", back: "It's good / I like it", romanization: "Joayo", example: "한국 음식 좋아요! I like Korean food!" },
    ],
  },
  {
    id: "grammar-basics",
    title: "Grammar — Core Patterns",
    category: "Grammar",
    cards: [
      { front: "저는 ___ 이에요/예요", back: "I am ___", romanization: "Jeoneun ___ ieyo/yeyo", example: "저는 학생이에요. I am a student." },
      { front: "___ 있어요", back: "There is ___ / I have ___", romanization: "___ isseoyo", example: "시간 있어요? Do you have time?" },
      { front: "___ 없어요", back: "There is no ___ / I don't have ___", romanization: "___ eopseoyo", example: "돈 없어요. I have no money." },
      { front: "___ 주세요", back: "Please give me ___", romanization: "___ juseyo", example: "물 주세요. Please give me water." },
      { front: "___ 하고 싶어요", back: "I want to ___", romanization: "___ hago sipeoyo", example: "여행하고 싶어요. I want to travel." },
      { front: "___ 할 수 있어요", back: "I can ___", romanization: "___ hal su isseoyo", example: "한국어 할 수 있어요. I can speak Korean." },
      { front: "___ 해야 해요", back: "I have to ___", romanization: "___ haeya haeyo", example: "공부해야 해요. I have to study." },
      { front: "___ 좋아해요", back: "I like ___", romanization: "___ joahaeyo", example: "음악 좋아해요. I like music." },
      { front: "얼마나 걸려요?", back: "How long does it take?", romanization: "Eolmana geollyeoyo?", example: "거기까지 얼마나 걸려요?" },
      { front: "___ 때문에", back: "Because of ___", romanization: "___ ttaemune", example: "비 때문에 못 갔어요. I couldn't go because of rain." },
    ],
  },
];

// 20 word groups × 30 words each
const generateWordGroups = () => {
  const groups = [
    {
      id: 1, title: "Everyday Essentials", theme: "Beginner · Daily Life",
      words: [
        { korean: "물", romanization: "mul", meaning: "Water", sentence: "물 한 잔 주세요. (Please give me a glass of water.)", synonyms: ["음료 (drink)", "H₂O"] },
        { korean: "밥", romanization: "bap", meaning: "Rice / Meal", sentence: "밥 먹었어요? (Have you eaten?)", synonyms: ["식사 (meal)", "쌀 (uncooked rice)"] },
        { korean: "집", romanization: "jip", meaning: "House / Home", sentence: "저는 집에 있어요. (I am at home.)", synonyms: ["가정 (household)", "거주지 (residence)"] },
        { korean: "학교", romanization: "hakgyo", meaning: "School", sentence: "학교에 가요. (I'm going to school.)", synonyms: ["교육기관 (educational institution)"] },
        { korean: "친구", romanization: "chingu", meaning: "Friend", sentence: "친구와 밥을 먹었어요. (I ate with a friend.)", synonyms: ["벗 (pal)", "동반자 (companion)"] },
        { korean: "사람", romanization: "saram", meaning: "Person / People", sentence: "많은 사람이 있어요. (There are many people.)", synonyms: ["인간 (human)", "인물 (figure)"] },
        { korean: "시간", romanization: "sigan", meaning: "Time", sentence: "시간이 없어요. (I have no time.)", synonyms: ["때 (moment)", "기간 (period)"] },
        { korean: "날", romanization: "nal", meaning: "Day", sentence: "오늘은 좋은 날이에요. (Today is a good day.)", synonyms: ["하루 (one day)", "일 (day/sun)"] },
        { korean: "일", romanization: "il", meaning: "Work / Day / Thing", sentence: "일이 많아요. (There's a lot of work.)", synonyms: ["업무 (duties)", "작업 (task)"] },
        { korean: "나라", romanization: "nara", meaning: "Country", sentence: "한국은 아름다운 나라예요. (Korea is a beautiful country.)", synonyms: ["국가 (nation)", "국토 (territory)"] },
        { korean: "이름", romanization: "ireum", meaning: "Name", sentence: "이름이 뭐예요? (What is your name?)", synonyms: ["성함 (formal name)", "명칭 (designation)"] },
        { korean: "말", romanization: "mal", meaning: "Word / Speech / Language", sentence: "한국말을 배워요. (I'm learning Korean.)", synonyms: ["언어 (language)", "단어 (word)"] },
        { korean: "눈", romanization: "nun", meaning: "Eye / Snow", sentence: "눈이 와요. (Snow is falling.)", synonyms: ["시선 (gaze)", "설 (snow/formal)"] },
        { korean: "손", romanization: "son", meaning: "Hand", sentence: "손을 씻으세요. (Please wash your hands.)", synonyms: ["손가락 (finger)"] },
        { korean: "발", romanization: "bal", meaning: "Foot", sentence: "발이 아파요. (My foot hurts.)", synonyms: ["발걸음 (footstep)"] },
        { korean: "머리", romanization: "meori", meaning: "Head / Hair", sentence: "머리가 아파요. (I have a headache.)", synonyms: ["두뇌 (brain)", "헤어 (hair)"] },
        { korean: "몸", romanization: "mom", meaning: "Body", sentence: "몸이 좋지 않아요. (I don't feel well.)", synonyms: ["신체 (physical body)"] },
        { korean: "마음", romanization: "maeum", meaning: "Heart / Mind", sentence: "마음이 편해요. (My mind is at ease.)", synonyms: ["심장 (heart organ)", "생각 (thought)"] },
        { korean: "길", romanization: "gil", meaning: "Road / Way / Path", sentence: "이 길이 맞아요? (Is this the right way?)", synonyms: ["도로 (road)", "경로 (route)"] },
        { korean: "돈", romanization: "don", meaning: "Money", sentence: "돈이 많으면 좋겠어요. (I wish I had a lot of money.)", synonyms: ["화폐 (currency)", "자금 (funds)"] },
        { korean: "음식", romanization: "eumsik", meaning: "Food", sentence: "한국 음식이 맛있어요. (Korean food is delicious.)", synonyms: ["먹거리 (edibles)", "식품 (food product)"] },
        { korean: "책", romanization: "chaek", meaning: "Book", sentence: "책을 읽어요. (I'm reading a book.)", synonyms: ["서적 (publication)", "도서 (library book)"] },
        { korean: "차", romanization: "cha", meaning: "Car / Tea", sentence: "차를 타요. (I'm taking a car.)", synonyms: ["자동차 (automobile)", "음료 (beverage)"] },
        { korean: "문", romanization: "mun", meaning: "Door / Gate", sentence: "문을 열어주세요. (Please open the door.)", synonyms: ["출입구 (entrance)", "관문 (gateway)"] },
        { korean: "방", romanization: "bang", meaning: "Room", sentence: "방이 깨끗해요. (The room is clean.)", synonyms: ["실 (chamber)", "공간 (space)"] },
        { korean: "가방", romanization: "gabang", meaning: "Bag", sentence: "가방이 무거워요. (The bag is heavy.)", synonyms: ["백 (bag/English loanword)", "짐 (luggage)"] },
        { korean: "옷", romanization: "ot", meaning: "Clothes", sentence: "옷을 입어요. (I'm wearing clothes.)", synonyms: ["의복 (clothing)", "패션 (fashion)"] },
        { korean: "꽃", romanization: "kkot", meaning: "Flower", sentence: "꽃이 예뻐요. (The flower is pretty.)", synonyms: ["화초 (flowering plant)"] },
        { korean: "나무", romanization: "namu", meaning: "Tree / Wood", sentence: "나무가 높아요. (The tree is tall.)", synonyms: ["수목 (trees)", "목재 (timber)"] },
        { korean: "하늘", romanization: "haneul", meaning: "Sky", sentence: "하늘이 파래요. (The sky is blue.)", synonyms: ["창공 (blue sky)", "대기 (atmosphere)"] },
      ],
    },
    {
      id: 2, title: "Family & Relationships", theme: "Beginner · People",
      words: [
        { korean: "가족", romanization: "gajok", meaning: "Family", sentence: "가족이 소중해요. (Family is precious.)", synonyms: ["식구 (household members)"] },
        { korean: "엄마", romanization: "eomma", meaning: "Mom (informal)", sentence: "엄마, 밥 주세요. (Mom, give me food.)", synonyms: ["어머니 (mother, formal)", "모 (母)"] },
        { korean: "아빠", romanization: "appa", meaning: "Dad (informal)", sentence: "아빠가 집에 왔어요. (Dad came home.)", synonyms: ["아버지 (father, formal)", "부 (父)"] },
        { korean: "형", romanization: "hyeong", meaning: "Older brother (said by male)", sentence: "형이 밥을 사줬어요. (My older brother bought food.)", synonyms: ["오빠 (older brother, female speaker)"] },
        { korean: "누나", romanization: "nuna", meaning: "Older sister (said by male)", sentence: "누나가 예뻐요. (My older sister is pretty.)", synonyms: ["언니 (older sister, female speaker)"] },
        { korean: "동생", romanization: "dongsaeng", meaning: "Younger sibling", sentence: "동생이 귀여워요. (My younger sibling is cute.)", synonyms: ["남동생 (younger brother)", "여동생 (younger sister)"] },
        { korean: "할머니", romanization: "halmeoni", meaning: "Grandmother", sentence: "할머니가 요리를 잘 해요. (My grandmother cooks well.)", synonyms: ["조모 (formal grandmother)"] },
        { korean: "할아버지", romanization: "harabeoji", meaning: "Grandfather", sentence: "할아버지가 건강하세요. (Grandfather is healthy.)", synonyms: ["조부 (formal grandfather)"] },
        { korean: "남편", romanization: "nampyeon", meaning: "Husband", sentence: "남편이 친절해요. (My husband is kind.)", synonyms: ["배우자 (spouse)"] },
        { korean: "아내", romanization: "anae", meaning: "Wife", sentence: "아내가 의사예요. (My wife is a doctor.)", synonyms: ["배우자 (spouse)", "부인 (formal wife)"] },
        { korean: "아들", romanization: "adeul", meaning: "Son", sentence: "아들이 공부를 잘해요. (My son studies well.)", synonyms: ["자녀 (children)"] },
        { korean: "딸", romanization: "ttal", meaning: "Daughter", sentence: "딸이 노래를 좋아해요. (My daughter loves singing.)", synonyms: ["자녀 (children)"] },
        { korean: "아기", romanization: "agi", meaning: "Baby", sentence: "아기가 자요. (The baby is sleeping.)", synonyms: ["영아 (infant)", "아이 (child)"] },
        { korean: "선생님", romanization: "seonsaengnim", meaning: "Teacher", sentence: "선생님, 질문이 있어요. (Teacher, I have a question.)", synonyms: ["교사 (teacher/formal)", "강사 (instructor)"] },
        { korean: "학생", romanization: "haksaeng", meaning: "Student", sentence: "저는 대학생이에요. (I am a university student.)", synonyms: ["학습자 (learner)", "제자 (disciple/student)"] },
        { korean: "의사", romanization: "uisa", meaning: "Doctor", sentence: "의사에게 가야 해요. (I need to see a doctor.)", synonyms: ["의원 (physician)", "전문의 (specialist)"] },
        { korean: "간호사", romanization: "ganhosa", meaning: "Nurse", sentence: "간호사가 친절해요. (The nurse is kind.)", synonyms: ["의료진 (medical staff)"] },
        { korean: "경찰", romanization: "gyeongchal", meaning: "Police", sentence: "경찰을 불러주세요. (Please call the police.)", synonyms: ["경관 (officer)"] },
        { korean: "이웃", romanization: "iut", meaning: "Neighbor", sentence: "이웃이 친해요. (My neighbor is friendly.)", synonyms: ["옆집 사람 (next door person)"] },
        { korean: "손님", romanization: "sonnim", meaning: "Guest / Customer", sentence: "손님이 많아요. (There are many customers.)", synonyms: ["고객 (client)", "방문객 (visitor)"] },
        { korean: "주인", romanization: "juin", meaning: "Owner / Host", sentence: "주인이 없어요. (The owner is not here.)", synonyms: ["사장 (boss)", "집주인 (landlord)"] },
        { korean: "남자", romanization: "namja", meaning: "Man / Male", sentence: "저 남자는 누구예요? (Who is that man?)", synonyms: ["남성 (male gender)"] },
        { korean: "여자", romanization: "yeoja", meaning: "Woman / Female", sentence: "저 여자가 가수예요. (That woman is a singer.)", synonyms: ["여성 (female gender)"] },
        { korean: "어른", romanization: "eoreun", meaning: "Adult", sentence: "어른처럼 행동해요. (Behave like an adult.)", synonyms: ["성인 (adult/formal)"] },
        { korean: "아이", romanization: "ai", meaning: "Child", sentence: "아이가 놀아요. (The child is playing.)", synonyms: ["어린이 (children)", "꼬마 (little one)"] },
        { korean: "노인", romanization: "noin", meaning: "Elderly person", sentence: "노인을 존중해요. (Respect the elderly.)", synonyms: ["어르신 (senior/respectful)", "노령자"] },
        { korean: "연인", romanization: "yeonin", meaning: "Lover / Romantic partner", sentence: "연인과 여행해요. (Travelling with my partner.)", synonyms: ["애인 (sweetheart)", "파트너 (partner)"] },
        { korean: "동료", romanization: "dongnyeo", meaning: "Colleague", sentence: "동료와 점심을 먹어요. (Having lunch with a colleague.)", synonyms: ["직장동료 (coworker)"] },
        { korean: "상사", romanization: "sangsa", meaning: "Boss / Superior", sentence: "상사에게 보고해요. (Reporting to my boss.)", synonyms: ["윗사람 (superior)", "사장 (company head)"] },
        { korean: "팀", romanization: "tim", meaning: "Team", sentence: "팀이 이겼어요. (The team won.)", synonyms: ["그룹 (group)", "조 (unit/group)"] },
      ],
    },
    {
      id: 3, title: "Food & Eating", theme: "Beginner · Food",
      words: [
        { korean: "맛있다", romanization: "masitda", meaning: "Delicious", sentence: "이 김치가 정말 맛있다! (This kimchi is really delicious!)", synonyms: ["맛나다 (tasty)", "훌륭하다 (excellent)"] },
        { korean: "맵다", romanization: "maepda", meaning: "Spicy", sentence: "너무 매워요. (It's too spicy.)", synonyms: ["얼얼하다 (numbing spice)"] },
        { korean: "달다", romanization: "dalda", meaning: "Sweet", sentence: "이 케이크가 달아요. (This cake is sweet.)", synonyms: ["달콤하다 (sweetly sweet)"] },
        { korean: "짜다", romanization: "jjada", meaning: "Salty", sentence: "국이 너무 짜요. (The soup is too salty.)", synonyms: ["짭짤하다 (pleasantly salty)"] },
        { korean: "김치", romanization: "kimchi", meaning: "Kimchi (fermented vegetables)", sentence: "김치 없으면 밥 못 먹어요. (Can't eat rice without kimchi.)", synonyms: ["발효채소 (fermented vegetables)"] },
        { korean: "비빔밥", romanization: "bibimbap", meaning: "Mixed rice bowl", sentence: "비빔밥 하나 주세요. (One bibimbap please.)", synonyms: ["혼합밥 (mixed rice)"] },
        { korean: "냉면", romanization: "naengmyeon", meaning: "Cold noodles", sentence: "여름에 냉면이 맛있어요. (Cold noodles are delicious in summer.)", synonyms: ["차가운 국수 (cold noodle)"] },
        { korean: "불고기", romanization: "bulgogi", meaning: "Marinated grilled beef", sentence: "불고기를 좋아해요. (I love bulgogi.)", synonyms: ["구이 (grilled meat)"] },
        { korean: "삼겹살", romanization: "samgyeopsal", meaning: "Pork belly", sentence: "삼겹살 먹으러 가요! (Let's go eat pork belly!)", synonyms: ["돼지고기 (pork)"] },
        { korean: "떡볶이", romanization: "tteokbokki", meaning: "Spicy rice cakes", sentence: "떡볶이가 너무 매워요. (Tteokbokki is very spicy.)", synonyms: ["분식 (street food snack)"] },
        { korean: "된장찌개", romanization: "doenjang jjigae", meaning: "Soybean paste stew", sentence: "된장찌개는 건강에 좋아요. (Doenjang jjigae is healthy.)", synonyms: ["찌개 (stew)"] },
        { korean: "순두부찌개", romanization: "sundubu jjigae", meaning: "Soft tofu stew", sentence: "순두부찌개는 따뜻해요. (Soft tofu stew is warm.)", synonyms: ["두부요리 (tofu dish)"] },
        { korean: "국", romanization: "guk", meaning: "Soup", sentence: "국을 마셔요. (I'm drinking soup.)", synonyms: ["탕 (broth/soup)", "찌개 (stew)"] },
        { korean: "반찬", romanization: "banchan", meaning: "Side dishes", sentence: "반찬이 많아요. (There are many side dishes.)", synonyms: ["곁들임 (accompaniment)"] },
        { korean: "식당", romanization: "sikdang", meaning: "Restaurant", sentence: "저 식당에 가요. (Let's go to that restaurant.)", synonyms: ["음식점 (eatery)", "레스토랑 (restaurant)"] },
        { korean: "시장", romanization: "sijang", meaning: "Market", sentence: "전통 시장에 갔어요. (I went to a traditional market.)", synonyms: ["마트 (mart)", "장 (market/informal)"] },
        { korean: "편의점", romanization: "pyeonuijeom", meaning: "Convenience store", sentence: "편의점에서 샀어요. (I bought it from a convenience store.)", synonyms: ["CU", "GS25"] },
        { korean: "계산", romanization: "gyesan", meaning: "Bill / Payment", sentence: "계산해 주세요. (Please give me the bill.)", synonyms: ["결제 (payment)", "지불 (pay)"] },
        { korean: "주문", romanization: "jumun", meaning: "Order", sentence: "주문할게요. (I'll order.)", synonyms: ["오더 (order)", "요청 (request)"] },
        { korean: "숟가락", romanization: "sutgarak", meaning: "Spoon", sentence: "숟가락으로 먹어요. (I eat with a spoon.)", synonyms: ["스푼 (spoon)"] },
        { korean: "젓가락", romanization: "jeotgarak", meaning: "Chopsticks", sentence: "젓가락질이 어려워요. (Using chopsticks is difficult.)", synonyms: ["箸 (Chinese character for chopsticks)"] },
        { korean: "커피", romanization: "keopi", meaning: "Coffee", sentence: "커피 한 잔 마셔요. (I'm drinking a cup of coffee.)", synonyms: ["카페인 음료 (caffeinated drink)"] },
        { korean: "차", romanization: "cha", meaning: "Tea", sentence: "녹차가 좋아요. (I like green tea.)", synonyms: ["녹차 (green tea)", "음료 (beverage)"] },
        { korean: "과일", romanization: "gwail", meaning: "Fruit", sentence: "과일을 매일 먹어요. (I eat fruit every day.)", synonyms: ["열매 (fruit/botanical)"] },
        { korean: "야채", romanization: "yachae", meaning: "Vegetables", sentence: "야채를 많이 먹으세요. (Eat a lot of vegetables.)", synonyms: ["채소 (vegetables/formal)", "나물 (seasoned greens)"] },
        { korean: "고기", romanization: "gogi", meaning: "Meat", sentence: "고기를 좋아해요. (I like meat.)", synonyms: ["육류 (meat category)"] },
        { korean: "생선", romanization: "saengseon", meaning: "Fish", sentence: "생선회를 먹어요. (I'm eating raw fish.)", synonyms: ["어류 (fish/category)", "물고기 (fish/general)"] },
        { korean: "계란", romanization: "gyeran", meaning: "Egg", sentence: "계란 프라이 만들어요. (I'm making fried eggs.)", synonyms: ["달걀 (egg/alternative)", "에그 (egg/loanword)"] },
        { korean: "빵", romanization: "ppang", meaning: "Bread", sentence: "아침에 빵을 먹어요. (I eat bread in the morning.)", synonyms: ["베이커리 (bakery item)"] },
        { korean: "냉장고", romanization: "naengjanggo", meaning: "Refrigerator", sentence: "냉장고에 넣어요. (Put it in the fridge.)", synonyms: ["냉동고 (freezer)"] },
      ],
    },
    {
      id: 4, title: "Getting Around", theme: "Beginner · Transport",
      words: [
        { korean: "지하철", romanization: "jihacheol", meaning: "Subway", sentence: "지하철을 타요. (I take the subway.)", synonyms: ["전철 (metro/rail)", "메트로 (metro)"] },
        { korean: "버스", romanization: "beoseu", meaning: "Bus", sentence: "버스 정류장이 어디예요? (Where is the bus stop?)", synonyms: ["대중교통 (public transport)"] },
        { korean: "택시", romanization: "taeksi", meaning: "Taxi", sentence: "택시를 불러요. (I'll call a taxi.)", synonyms: ["카카오택시 (KakaoTaxi)", "캡 (cab)"] },
        { korean: "기차", romanization: "gicha", meaning: "Train", sentence: "기차로 부산에 가요. (I go to Busan by train.)", synonyms: ["열차 (rail train)", "KTX"] },
        { korean: "비행기", romanization: "bihaenggi", meaning: "Airplane", sentence: "비행기를 타고 한국에 왔어요. (I came to Korea by plane.)", synonyms: ["항공기 (aircraft)"] },
        { korean: "공항", romanization: "gonghang", meaning: "Airport", sentence: "공항이 멀어요. (The airport is far.)", synonyms: ["인천공항 (Incheon Airport)"] },
        { korean: "역", romanization: "yeok", meaning: "Station", sentence: "다음 역에서 내려요. (I get off at the next station.)", synonyms: ["정거장 (stop)", "터미널 (terminal)"] },
        { korean: "정류장", romanization: "jeongnyujang", meaning: "Bus stop", sentence: "정류장에서 기다려요. (Wait at the bus stop.)", synonyms: ["버스 정류소 (bus stop)"] },
        { korean: "티켓", romanization: "tiket", meaning: "Ticket", sentence: "티켓 두 장 주세요. (Two tickets please.)", synonyms: ["표 (ticket/Korean)", "승차권 (ride ticket)"] },
        { korean: "출발", romanization: "chulbal", meaning: "Departure", sentence: "몇 시에 출발해요? (What time do we depart?)", synonyms: ["떠남 (leaving)", "발차 (vehicle departure)"] },
        { korean: "도착", romanization: "dochak", meaning: "Arrival", sentence: "도착했어요! (I've arrived!)", synonyms: ["오다 (to come)", "도달 (reaching a destination)"] },
        { korean: "출구", romanization: "chulgu", meaning: "Exit", sentence: "3번 출구로 나오세요. (Come out from exit 3.)", synonyms: ["나가는 곳 (way out)"] },
        { korean: "입구", romanization: "ipgu", meaning: "Entrance", sentence: "입구가 저쪽이에요. (The entrance is over there.)", synonyms: ["들어가는 곳 (way in)"] },
        { korean: "지도", romanization: "jido", meaning: "Map", sentence: "지도를 보여주세요. (Show me the map.)", synonyms: ["네이버 지도 (Naver Map)", "구글 지도 (Google Map)"] },
        { korean: "주소", romanization: "juso", meaning: "Address", sentence: "주소가 어떻게 돼요? (What is the address?)", synonyms: ["위치 (location)", "번지 (street number)"] },
        { korean: "근처", romanization: "geuncheo", meaning: "Nearby / Vicinity", sentence: "근처에 편의점이 있어요? (Is there a convenience store nearby?)", synonyms: ["가까이 (close by)", "인근 (surrounding area)"] },
        { korean: "왼쪽", romanization: "oenjjok", meaning: "Left side", sentence: "왼쪽으로 가세요. (Go to the left.)", synonyms: ["좌측 (left side/formal)"] },
        { korean: "오른쪽", romanization: "oreunjjok", meaning: "Right side", sentence: "오른쪽에 있어요. (It's on the right.)", synonyms: ["우측 (right side/formal)"] },
        { korean: "직진", romanization: "jikjin", meaning: "Go straight", sentence: "직진하세요. (Go straight.)", synonyms: ["앞으로 (forward)"] },
        { korean: "교통카드", romanization: "gyotong kadeu", meaning: "Transit card", sentence: "교통카드를 충전해요. (I'm recharging my transit card.)", synonyms: ["티머니 (T-money)", "캐시비 (Cashbee)"] },
        { korean: "요금", romanization: "yogeum", meaning: "Fare / Fee", sentence: "요금이 얼마예요? (How much is the fare?)", synonyms: ["가격 (price)", "비용 (cost)"] },
        { korean: "환승", romanization: "hwanseung", meaning: "Transfer (transport)", sentence: "여기서 환승해요. (Transfer here.)", synonyms: ["갈아타기 (switching ride)"] },
        { korean: "길을 잃다", romanization: "gireul ilta", meaning: "To get lost", sentence: "길을 잃었어요. 도와주세요. (I'm lost. Please help.)", synonyms: ["헤매다 (to wander)", "방황하다 (to roam)"] },
        { korean: "걷다", romanization: "geotda", meaning: "To walk", sentence: "학교까지 걸어요. (I walk to school.)", synonyms: ["산책하다 (to stroll)"] },
        { korean: "뛰다", romanization: "ttwida", meaning: "To run", sentence: "버스를 잡으러 뛰어요. (I run to catch the bus.)", synonyms: ["달리다 (to run/sprint)", "조깅하다 (to jog)"] },
        { korean: "차를 타다", romanization: "chareul tada", meaning: "To ride in a car", sentence: "차를 타고 가요. (Going by car.)", synonyms: ["운전하다 (to drive)"] },
        { korean: "예약", romanization: "yeyak", meaning: "Reservation / Booking", sentence: "예약했어요. (I made a reservation.)", synonyms: ["부킹 (booking)", "신청 (application)"] },
        { korean: "늦다", romanization: "neutda", meaning: "To be late", sentence: "늦어서 미안해요. (Sorry I'm late.)", synonyms: ["지각하다 (to be tardy)"] },
        { korean: "빠르다", romanization: "ppareuda", meaning: "Fast", sentence: "KTX가 빨라요. (KTX is fast.)", synonyms: ["신속하다 (swift)", "속도가 빠르다 (speedy)"] },
        { korean: "느리다", romanization: "neurida", meaning: "Slow", sentence: "버스가 느려요. (The bus is slow.)", synonyms: ["천천히 (slowly)", "더디다 (sluggish)"] },
      ],
    },
    {
      id: 5, title: "Shopping & Money", theme: "Beginner · Commerce",
      words: [
        { korean: "사다", romanization: "sada", meaning: "To buy", sentence: "옷을 사고 싶어요. (I want to buy clothes.)", synonyms: ["구입하다 (to purchase)", "구매하다 (to acquire)"] },
        { korean: "팔다", romanization: "palda", meaning: "To sell", sentence: "여기서 팔아요? (Do you sell it here?)", synonyms: ["판매하다 (to sell/formal)"] },
        { korean: "가격", romanization: "gagyeok", meaning: "Price", sentence: "가격이 합리적이에요. (The price is reasonable.)", synonyms: ["값 (cost/price)", "비용 (expense)"] },
        { korean: "할인", romanization: "harin", meaning: "Discount", sentence: "할인 있어요? (Is there a discount?)", synonyms: ["세일 (sale)", "깎다 (to lower price)"] },
        { korean: "영수증", romanization: "yeongsujeung", meaning: "Receipt", sentence: "영수증 주세요. (Please give me the receipt.)", synonyms: ["리싯 (receipt/loanword)"] },
        { korean: "카드", romanization: "kadeu", meaning: "Card (payment)", sentence: "카드로 낼게요. (I'll pay by card.)", synonyms: ["신용카드 (credit card)", "체크카드 (debit card)"] },
        { korean: "현금", romanization: "hyeongeum", meaning: "Cash", sentence: "현금 있어요? (Do you have cash?)", synonyms: ["돈 (money)", "지폐 (banknote)"] },
        { korean: "백화점", romanization: "baekhwajeom", meaning: "Department store", sentence: "백화점에서 샀어요. (I bought it from the department store.)", synonyms: ["쇼핑센터 (shopping center)"] },
        { korean: "마트", romanization: "mateu", meaning: "Mart / Supermarket", sentence: "마트에서 장 봐요. (I shop at the mart.)", synonyms: ["슈퍼마켓 (supermarket)", "이마트 (E-mart)"] },
        { korean: "품질", romanization: "pumjil", meaning: "Quality", sentence: "품질이 좋아요. (The quality is good.)", synonyms: ["퀄리티 (quality)", "수준 (standard)"] },
        { korean: "교환", romanization: "gyohwan", meaning: "Exchange / Return", sentence: "교환하고 싶어요. (I want to exchange this.)", synonyms: ["환불 (refund)", "반품 (product return)"] },
        { korean: "포장", romanization: "pojang", meaning: "Packaging / Wrapping", sentence: "선물 포장 해주세요. (Please gift wrap it.)", synonyms: ["패키징 (packaging)"] },
        { korean: "사이즈", romanization: "saijeu", meaning: "Size", sentence: "사이즈가 맞아요? (Does the size fit?)", synonyms: ["크기 (size/dimension)", "치수 (measurement)"] },
        { korean: "색깔", romanization: "saekgal", meaning: "Color", sentence: "다른 색깔 있어요? (Do you have a different color?)", synonyms: ["색 (color)", "빛깔 (hue)"] },
        { korean: "입어보다", romanization: "ibeobboda", meaning: "To try on (clothes)", sentence: "입어봐도 돼요? (May I try it on?)", synonyms: ["착용하다 (to wear)"] },
        { korean: "인기", romanization: "ingi", meaning: "Popularity", sentence: "인기가 많아요. (It's very popular.)", synonyms: ["유명 (famous)", "트렌디 (trendy)"] },
        { korean: "브랜드", romanization: "beulaendeu", meaning: "Brand", sentence: "어떤 브랜드예요? (What brand is it?)", synonyms: ["상표 (trademark)"] },
        { korean: "신상", romanization: "sinsang", meaning: "New product / New arrival", sentence: "신상이 나왔어요. (New arrivals are here.)", synonyms: ["신제품 (new product)"] },
        { korean: "무료", romanization: "muryo", meaning: "Free (no cost)", sentence: "배달이 무료예요. (Delivery is free.)", synonyms: ["공짜 (freebie/informal)", "무상 (gratis)"] },
        { korean: "배달", romanization: "baedal", meaning: "Delivery", sentence: "배달 시켜요. (I'll order delivery.)", synonyms: ["배송 (shipping)", "퀵서비스 (quick delivery)"] },
        { korean: "온라인 쇼핑", romanization: "onrain syoping", meaning: "Online shopping", sentence: "온라인 쇼핑을 자주 해요. (I often shop online.)", synonyms: ["인터넷 쇼핑 (internet shopping)"] },
        { korean: "쿠폰", romanization: "kupon", meaning: "Coupon", sentence: "쿠폰 있어요. (I have a coupon.)", synonyms: ["바우처 (voucher)", "혜택 (benefit)"] },
        { korean: "포인트", romanization: "pointeu", meaning: "Points (loyalty)", sentence: "포인트 쌓아요. (I'm accumulating points.)", synonyms: ["적립금 (accumulated credit)"] },
        { korean: "재고", romanization: "jaego", meaning: "Stock / Inventory", sentence: "재고가 없어요. (Out of stock.)", synonyms: ["스톡 (stock)", "물량 (quantity)"] },
        { korean: "계산대", romanization: "gyesandae", meaning: "Checkout counter / Cashier", sentence: "계산대에 줄 서요. (Line up at the checkout.)", synonyms: ["카운터 (counter)"] },
        { korean: "장바구니", romanization: "jangbaeguni", meaning: "Shopping basket / Cart", sentence: "장바구니에 담아요. (Put it in the cart.)", synonyms: ["카트 (cart)", "쇼핑백 (shopping bag)"] },
        { korean: "비싸다", romanization: "bissada", meaning: "Expensive", sentence: "너무 비싸요. (It's too expensive.)", synonyms: ["고가 (high price)", "부담스럽다 (burdensome)"] },
        { korean: "싸다", romanization: "ssada", meaning: "Cheap / Inexpensive", sentence: "가격이 싸요. (The price is cheap.)", synonyms: ["저렴하다 (affordable)", "경제적 (economical)"] },
        { korean: "적당하다", romanization: "jeokdanghada", meaning: "Appropriate / Reasonable", sentence: "가격이 적당해요. (The price is reasonable.)", synonyms: ["합리적 (rational)", "괜찮다 (okay)"] },
        { korean: "흥정", romanization: "heungjeong", meaning: "Bargaining / Haggling", sentence: "흥정해볼게요. (I'll try to bargain.)", synonyms: ["협상 (negotiation)", "네고 (negotiation/slang)"] },
      ],
    },
    {
      id: 6, title: "Weather & Seasons", theme: "Beginner · Nature",
      words: [
        { korean: "날씨", romanization: "nalssi", meaning: "Weather", sentence: "오늘 날씨가 좋아요. (The weather is nice today.)", synonyms: ["기후 (climate)", "기상 (meteorological)"] },
        { korean: "봄", romanization: "bom", meaning: "Spring", sentence: "봄에 벚꽃이 피어요. (Cherry blossoms bloom in spring.)", synonyms: ["춘 (春/spring/Sino-Korean)"] },
        { korean: "여름", romanization: "yeoreum", meaning: "Summer", sentence: "여름은 더워요. (Summer is hot.)", synonyms: ["하 (夏/summer/Sino-Korean)"] },
        { korean: "가을", romanization: "gaeul", meaning: "Autumn / Fall", sentence: "가을 단풍이 예뻐요. (Fall foliage is beautiful.)", synonyms: ["추 (秋/autumn/Sino-Korean)"] },
        { korean: "겨울", romanization: "gyeoul", meaning: "Winter", sentence: "겨울에 눈이 와요. (Snow falls in winter.)", synonyms: ["동 (冬/winter/Sino-Korean)"] },
        { korean: "덥다", romanization: "deoptda", meaning: "Hot (weather)", sentence: "오늘 너무 더워요. (It's so hot today.)", synonyms: ["뜨겁다 (hot to touch)", "폭염 (heatwave)"] },
        { korean: "춥다", romanization: "chupda", meaning: "Cold (weather)", sentence: "오늘 많이 추워요. (It's very cold today.)", synonyms: ["냉하다 (cool/formal)", "한파 (cold wave)"] },
        { korean: "비", romanization: "bi", meaning: "Rain", sentence: "비가 와요. 우산 챙겨요. (It's raining. Bring an umbrella.)", synonyms: ["강수 (precipitation)", "소나기 (shower)"] },
        { korean: "눈", romanization: "nun", meaning: "Snow", sentence: "눈이 많이 와요. (It's snowing a lot.)", synonyms: ["강설 (snowfall)", "백설 (white snow)"] },
        { korean: "바람", romanization: "baram", meaning: "Wind", sentence: "바람이 강해요. (The wind is strong.)", synonyms: ["강풍 (strong wind)", "미풍 (light breeze)"] },
        { korean: "구름", romanization: "gureum", meaning: "Cloud", sentence: "구름이 많아요. (There are many clouds.)", synonyms: ["운 (雲/cloud/Sino)", "흐림 (cloudy)"] },
        { korean: "태양", romanization: "taeyang", meaning: "Sun", sentence: "태양이 밝아요. (The sun is bright.)", synonyms: ["해 (sun/informal)", "햇빛 (sunlight)"] },
        { korean: "안개", romanization: "angae", meaning: "Fog / Mist", sentence: "안개가 짙어요. (The fog is thick.)", synonyms: ["박무 (light fog)"] },
        { korean: "천둥", romanization: "cheondung", meaning: "Thunder", sentence: "천둥소리가 무서워요. (The thunder sound is scary.)", synonyms: ["번개 (lightning)"] },
        { korean: "홍수", romanization: "hongsu", meaning: "Flood", sentence: "홍수가 났어요. (There's a flood.)", synonyms: ["침수 (inundation)", "범람 (overflow)"] },
        { korean: "가뭄", romanization: "gamum", meaning: "Drought", sentence: "가뭄이 심해요. (The drought is severe.)", synonyms: ["건조 (dryness)"] },
        { korean: "기온", romanization: "gion", meaning: "Temperature", sentence: "기온이 영하예요. (Temperature is below zero.)", synonyms: ["온도 (temperature)", "체감온도 (feels-like temp)"] },
        { korean: "습하다", romanization: "seuphada", meaning: "Humid", sentence: "여름은 습하고 더워요. (Summer is humid and hot.)", synonyms: ["축축하다 (damp)", "습도가 높다 (high humidity)"] },
        { korean: "맑다", romanization: "makda", meaning: "Clear / Sunny", sentence: "오늘 날씨가 맑아요. (The weather is clear today.)", synonyms: ["화창하다 (bright and sunny)"] },
        { korean: "흐리다", romanization: "heurida", meaning: "Cloudy / Overcast", sentence: "오늘은 흐려요. (It's overcast today.)", synonyms: ["구름이 많다 (many clouds)"] },
        { korean: "우산", romanization: "usan", meaning: "Umbrella", sentence: "우산 가져가세요. (Take your umbrella.)", synonyms: ["양산 (parasol)"] },
        { korean: "코트", romanization: "koteu", meaning: "Coat", sentence: "겨울에 코트를 입어요. (I wear a coat in winter.)", synonyms: ["외투 (outerwear)", "점퍼 (jacket)"] },
        { korean: "장마", romanization: "jangma", meaning: "Rainy season / Monsoon", sentence: "장마철에 비가 많이 와요. (It rains a lot during monsoon season.)", synonyms: ["우기 (rainy season)"] },
        { korean: "태풍", romanization: "taepung", meaning: "Typhoon", sentence: "태풍이 올 수 있어요. (A typhoon may come.)", synonyms: ["허리케인 (hurricane)", "폭풍 (storm)"] },
        { korean: "벚꽃", romanization: "beotkkot", meaning: "Cherry blossom", sentence: "봄에 벚꽃이 아름다워요. (Cherry blossoms are beautiful in spring.)", synonyms: ["사쿠라 (sakura/Japanese)", "꽃놀이 (flower viewing)"] },
        { korean: "단풍", romanization: "danpung", meaning: "Autumn foliage", sentence: "단풍 구경 가요. (Let's go see the fall foliage.)", synonyms: ["낙엽 (fallen leaves)"] },
        { korean: "눈사람", romanization: "nunsaram", meaning: "Snowman", sentence: "눈사람을 만들어요. (Let's make a snowman.)", synonyms: ["설인 (snowman/formal)"] },
        { korean: "폭설", romanization: "pokseol", meaning: "Heavy snow", sentence: "폭설이 와서 길이 막혔어요. (Roads are blocked due to heavy snow.)", synonyms: ["대설 (heavy snowfall)"] },
        { korean: "일교차", romanization: "ilgyocha", meaning: "Daily temperature range", sentence: "일교차가 커요. 옷 챙겨요. (Big daily temp range. Dress in layers.)", synonyms: ["온도차 (temperature difference)"] },
        { korean: "미세먼지", romanization: "misemeonji", meaning: "Fine dust / PM2.5", sentence: "미세먼지가 심해요. 마스크 쓰세요. (Fine dust is bad. Wear a mask.)", synonyms: ["황사 (yellow dust)", "대기오염 (air pollution)"] },
      ],
    },
    {
      id: 7, title: "Health & Body", theme: "Intermediate · Wellbeing",
      words: [
        { korean: "아프다", romanization: "apeuda", meaning: "To be sick / In pain", sentence: "배가 아파요. (My stomach hurts.)", synonyms: ["통증이 있다 (to have pain)", "불편하다 (uncomfortable)"] },
        { korean: "병원", romanization: "byeongwon", meaning: "Hospital", sentence: "병원에 가야 해요. (I need to go to the hospital.)", synonyms: ["의원 (clinic)", "보건소 (health center)"] },
        { korean: "약", romanization: "yak", meaning: "Medicine", sentence: "약을 먹었어요. (I took medicine.)", synonyms: ["약품 (pharmaceutical)", "처방약 (prescription drug)"] },
        { korean: "약국", romanization: "yakguk", meaning: "Pharmacy", sentence: "약국이 어디예요? (Where is the pharmacy?)", synonyms: ["드럭스토어 (drugstore)"] },
        { korean: "건강", romanization: "geongang", meaning: "Health", sentence: "건강이 최고예요. (Health is the most important.)", synonyms: ["웰빙 (wellbeing)", "체력 (physical fitness)"] },
        { korean: "두통", romanization: "dutong", meaning: "Headache", sentence: "두통이 심해요. (I have a severe headache.)", synonyms: ["머리가 아프다 (head hurts)"] },
        { korean: "열", romanization: "yeol", meaning: "Fever", sentence: "열이 나요. (I have a fever.)", synonyms: ["고열 (high fever)", "체온이 높다 (high body temperature)"] },
        { korean: "기침", romanization: "gichim", meaning: "Cough", sentence: "기침이 멈추지 않아요. (The cough won't stop.)", synonyms: ["해소 (cough/formal)"] },
        { korean: "감기", romanization: "gamgi", meaning: "Common cold", sentence: "감기에 걸렸어요. (I caught a cold.)", synonyms: ["독감 (flu)", "콧물 (runny nose)"] },
        { korean: "알레르기", romanization: "allereugi", meaning: "Allergy", sentence: "꽃가루 알레르기가 있어요. (I have a pollen allergy.)", synonyms: ["과민반응 (hypersensitivity)"] },
        { korean: "수술", romanization: "susul", meaning: "Surgery / Operation", sentence: "수술이 잘 됐어요. (The surgery went well.)", synonyms: ["오퍼레이션 (operation)", "시술 (procedure)"] },
        { korean: "주사", romanization: "jusa", meaning: "Injection", sentence: "주사를 맞았어요. (I got an injection.)", synonyms: ["백신 (vaccine)", "링거 (IV drip)"] },
        { korean: "상처", romanization: "sangcheo", meaning: "Wound / Injury", sentence: "상처가 깊어요. (The wound is deep.)", synonyms: ["부상 (injury)", "외상 (external wound)"] },
        { korean: "붕대", romanization: "bungdae", meaning: "Bandage", sentence: "붕대를 감아요. (Wrap a bandage.)", synonyms: ["반창고 (band-aid)", "드레싱 (wound dressing)"] },
        { korean: "혈압", romanization: "hyeorap", meaning: "Blood pressure", sentence: "혈압이 높아요. (Blood pressure is high.)", synonyms: ["고혈압 (hypertension)", "저혈압 (hypotension)"] },
        { korean: "당뇨", romanization: "dangnyeo", meaning: "Diabetes", sentence: "당뇨 관리가 중요해요. (Diabetes management is important.)", synonyms: ["혈당 (blood sugar)"] },
        { korean: "처방전", romanization: "cheobangjeon", meaning: "Prescription", sentence: "처방전을 받았어요. (I received a prescription.)", synonyms: ["처방 (prescription/general)"] },
        { korean: "진단", romanization: "jindan", meaning: "Diagnosis", sentence: "의사가 진단했어요. (The doctor made a diagnosis.)", synonyms: ["진찰 (medical examination)"] },
        { korean: "증상", romanization: "jeungsang", meaning: "Symptom", sentence: "증상이 뭐예요? (What are the symptoms?)", synonyms: ["징후 (sign/indicator)"] },
        { korean: "체온", romanization: "cheon", meaning: "Body temperature", sentence: "체온이 38도예요. (Body temperature is 38°C.)", synonyms: ["열 (fever/general)"] },
        { korean: "혈액", romanization: "hyeolaek", meaning: "Blood", sentence: "혈액 검사를 받았어요. (I had a blood test.)", synonyms: ["피 (blood/informal)", "혈 (blood/Sino)"] },
        { korean: "소화", romanization: "sohwa", meaning: "Digestion", sentence: "소화가 안 돼요. (I have indigestion.)", synonyms: ["위장 (stomach/digestive)"] },
        { korean: "운동", romanization: "undong", meaning: "Exercise", sentence: "매일 운동을 해요. (I exercise every day.)", synonyms: ["체육 (physical education)", "활동 (activity)"] },
        { korean: "수면", romanization: "sumyeon", meaning: "Sleep", sentence: "수면이 부족해요. (I'm not getting enough sleep.)", synonyms: ["잠 (sleep/informal)", "숙면 (deep sleep)"] },
        { korean: "식이요법", romanization: "sigiyobeoep", meaning: "Diet / Dietary therapy", sentence: "식이요법을 따라요. (I'm following a diet.)", synonyms: ["다이어트 (diet)", "식단 (meal plan)"] },
        { korean: "스트레스", romanization: "seuteureseu", meaning: "Stress", sentence: "스트레스를 풀어요. (I'm relieving stress.)", synonyms: ["압박 (pressure)", "긴장 (tension)"] },
        { korean: "심장", romanization: "simjang", meaning: "Heart", sentence: "심장이 빨리 뛰어요. (My heart is beating fast.)", synonyms: ["심 (心/heart)", "가슴 (chest)"] },
        { korean: "폐", romanization: "pye", meaning: "Lung", sentence: "폐 건강을 챙겨요. (Take care of your lung health.)", synonyms: ["기관지 (bronchus)", "호흡기 (respiratory)"] },
        { korean: "위", romanization: "wi", meaning: "Stomach (organ)", sentence: "위가 아파요. (My stomach hurts.)", synonyms: ["위장 (digestive stomach)", "배 (belly)"] },
        { korean: "면역", romanization: "myeonik", meaning: "Immunity", sentence: "면역력을 높여요. (Boost your immunity.)", synonyms: ["면역체계 (immune system)"] },
      ],
    },
    {
      id: 8, title: "Emotions & Feelings", theme: "Intermediate · Expression",
      words: [
        { korean: "행복하다", romanization: "haengbokhada", meaning: "To be happy", sentence: "지금 행복해요. (I'm happy right now.)", synonyms: ["기쁘다 (to be joyful)", "즐겁다 (to be cheerful)"] },
        { korean: "슬프다", romanization: "seulpeuda", meaning: "To be sad", sentence: "영화를 보고 슬펐어요. (I was sad after watching the movie.)", synonyms: ["우울하다 (depressed)", "눈물나다 (tearful)"] },
        { korean: "화나다", romanization: "hwanada", meaning: "To be angry", sentence: "왜 화났어요? (Why are you angry?)", synonyms: ["짜증나다 (annoyed)", "분노하다 (to be furious)"] },
        { korean: "무섭다", romanization: "museopda", meaning: "Scary / Afraid", sentence: "혼자 있기 무서워요. (I'm scared to be alone.)", synonyms: ["두렵다 (fearful)", "겁나다 (frightened)"] },
        { korean: "걱정하다", romanization: "geokjeonghada", meaning: "To worry", sentence: "너무 걱정하지 마세요. (Don't worry too much.)", synonyms: ["염려하다 (to be concerned)", "불안해하다 (to be anxious)"] },
        { korean: "외롭다", romanization: "oelopda", meaning: "Lonely", sentence: "낯선 나라에서 외로워요. (I feel lonely in a foreign country.)", synonyms: ["고독하다 (solitary)", "쓸쓸하다 (desolate)"] },
        { korean: "부끄럽다", romanization: "bukkeureupda", meaning: "Embarrassed / Ashamed", sentence: "실수해서 부끄러워요. (I'm embarrassed about my mistake.)", synonyms: ["창피하다 (shameful)", "민망하다 (awkward)"] },
        { korean: "자랑스럽다", romanization: "jarangseureopda", meaning: "Proud", sentence: "합격해서 자랑스러워요. (I'm proud of passing.)", synonyms: ["뿌듯하다 (satisfied/proud)"] },
        { korean: "기대하다", romanization: "gidaehada", meaning: "To look forward to / Expect", sentence: "한국 생활이 기대돼요. (I'm looking forward to life in Korea.)", synonyms: ["설레다 (to be excited/flutter)"] },
        { korean: "실망하다", romanization: "silmanghada", meaning: "To be disappointed", sentence: "결과에 실망했어요. (I was disappointed by the result.)", synonyms: ["낙담하다 (to be discouraged)"] },
        { korean: "감동하다", romanization: "gamdonghada", meaning: "To be moved / Touched", sentence: "영화에 감동했어요. (I was moved by the movie.)", synonyms: ["울컥하다 (to choke up)"] },
        { korean: "부러워하다", romanization: "bureowohada", meaning: "To envy", sentence: "너무 부러워요! (I'm so envious!)", synonyms: ["질투하다 (to be jealous)"] },
        { korean: "신나다", romanization: "sinnada", meaning: "Excited / Thrilled", sentence: "여행이 신나요. (Travel is so exciting.)", synonyms: ["흥분하다 (to be excited)", "들뜨다 (to be hyped)"] },
        { korean: "지루하다", romanization: "jiruhada", meaning: "Bored", sentence: "지루해서 잠이 와요. (I'm bored and getting sleepy.)", synonyms: ["심심하다 (dull/bored)"] },
        { korean: "피곤하다", romanization: "pigonhada", meaning: "Tired", sentence: "너무 피곤해요. (I'm so tired.)", synonyms: ["지치다 (exhausted)", "녹초가 되다 (worn out)"] },
        { korean: "편안하다", romanization: "pyeonanada", meaning: "Comfortable / At ease", sentence: "여기 있으면 편안해요. (I feel comfortable being here.)", synonyms: ["릴랙스하다 (to relax)"] },
        { korean: "불편하다", romanization: "bulpyeonhada", meaning: "Uncomfortable", sentence: "의자가 불편해요. (The chair is uncomfortable.)", synonyms: ["거북하다 (uneasy)"] },
        { korean: "놀랍다", romanization: "nollapda", meaning: "Surprising / Amazing", sentence: "결과가 놀라워요! (The result is amazing!)", synonyms: ["충격적이다 (shocking)", "신기하다 (wondrous)"] },
        { korean: "귀찮다", romanization: "gwichanta", meaning: "Bothersome / Too lazy to bother", sentence: "요리하기 귀찮아요. (I can't be bothered to cook.)", synonyms: ["번거롭다 (troublesome)"] },
        { korean: "그립다", romanization: "geuripda", meaning: "To miss (a person/place)", sentence: "집이 그리워요. (I miss home.)", synonyms: ["보고 싶다 (want to see)"] },
        { korean: "속상하다", romanization: "soksanghada", meaning: "Upset / Heartbroken", sentence: "소식을 듣고 속상했어요. (I was upset hearing the news.)", synonyms: ["마음이 아프다 (heart aches)"] },
        { korean: "설레다", romanization: "seolleda", meaning: "To have butterflies / flutter", sentence: "첫날이라 설레요. (I have butterflies because it's the first day.)", synonyms: ["두근두근하다 (heart pounding)"] },
        { korean: "쑥스럽다", romanization: "ssukseureopda", meaning: "Shy / Bashful", sentence: "칭찬받으면 쑥스러워요. (I feel shy when praised.)", synonyms: ["부끄럽다 (embarrassed)"] },
        { korean: "답답하다", romanization: "dapdaphada", meaning: "Frustrated / Stuffy feeling", sentence: "말이 안 통해서 답답해요. (I'm frustrated because we can't communicate.)", synonyms: ["막막하다 (feel stuck)"] },
        { korean: "억울하다", romanization: "eogurhada", meaning: "Unfair / Feel wronged", sentence: "억울해서 눈물이 나요. (I'm tearing up because it's unfair.)", synonyms: ["불공평하다 (unfair)"] },
        { korean: "뿌듯하다", romanization: "ppudeutada", meaning: "Feel satisfied / fulfilling", sentence: "일을 마치고 뿌듯해요. (I feel fulfilled after finishing the work.)", synonyms: ["보람있다 (rewarding)"] },
        { korean: "의심하다", romanization: "uisipmhada", meaning: "To doubt / Suspect", sentence: "그 말이 의심돼요. (I doubt that statement.)", synonyms: ["불신하다 (to distrust)"] },
        { korean: "후회하다", romanization: "huhoeahda", meaning: "To regret", sentence: "그 결정이 후회돼요. (I regret that decision.)", synonyms: ["반성하다 (to reflect/repent)"] },
        { korean: "용기있다", romanization: "yonggiitda", meaning: "To be courageous", sentence: "용기있게 도전해요. (Face it courageously.)", synonyms: ["대담하다 (bold)", "담대하다 (fearless)"] },
        { korean: "감사하다", romanization: "gamsahada", meaning: "To be grateful", sentence: "모든 것에 감사해요. (I'm grateful for everything.)", synonyms: ["고맙다 (thankful)", "은혜롭다 (gracious)"] },
      ],
    },
    {
      id: 9, title: "University & Academic Life", theme: "Intermediate · Education",
      words: [
        { korean: "대학교", romanization: "daehakgyo", meaning: "University", sentence: "대학교에서 통계학을 전공했어요. (I majored in statistics at university.)", synonyms: ["학교 (school)", "캠퍼스 (campus)"] },
        { korean: "전공", romanization: "jeongong", meaning: "Major / Specialization", sentence: "전공이 뭐예요? (What is your major?)", synonyms: ["주전공 (main major)", "부전공 (minor)"] },
        { korean: "수업", romanization: "sueop", meaning: "Class / Lesson", sentence: "오늘 수업이 몇 개예요? (How many classes do you have today?)", synonyms: ["강의 (lecture)", "강좌 (course)"] },
        { korean: "교수", romanization: "gyosu", meaning: "Professor", sentence: "교수님께 질문했어요. (I asked the professor a question.)", synonyms: ["선생님 (teacher)", "강사 (lecturer)"] },
        { korean: "과제", romanization: "gwaje", meaning: "Assignment / Homework", sentence: "과제를 제출했어요. (I submitted my assignment.)", synonyms: ["숙제 (homework)", "리포트 (report)"] },
        { korean: "시험", romanization: "siheom", meaning: "Exam / Test", sentence: "시험이 다음 주예요. (The exam is next week.)", synonyms: ["테스트 (test)", "평가 (assessment)"] },
        { korean: "성적", romanization: "seongjeok", meaning: "Grade / Academic record", sentence: "성적이 좋아요. (My grades are good.)", synonyms: ["학점 (GPA/credit)", "점수 (score)"] },
        { korean: "졸업", romanization: "joreop", meaning: "Graduation", sentence: "작년에 졸업했어요. (I graduated last year.)", synonyms: ["수료 (completion)", "학위 수여 (degree conferral)"] },
        { korean: "입학", romanization: "iphak", meaning: "Admission / Enrollment", sentence: "대학원에 입학했어요. (I enrolled in graduate school.)", synonyms: ["등록 (registration)", "지원 (application)"] },
        { korean: "장학금", romanization: "janghakgeum", meaning: "Scholarship", sentence: "GKS 장학금을 받았어요. (I received the GKS scholarship.)", synonyms: ["지원금 (grant)", "보조금 (subsidy)"] },
        { korean: "논문", romanization: "nonmun", meaning: "Thesis / Academic paper", sentence: "논문을 쓰고 있어요. (I'm writing my thesis.)", synonyms: ["리서치 (research)", "연구 (research)"] },
        { korean: "연구", romanization: "yeongu", meaning: "Research", sentence: "연구를 진행 중이에요. (I'm conducting research.)", synonyms: ["탐구 (inquiry)", "조사 (investigation)"] },
        { korean: "실험", romanization: "silheom", meaning: "Experiment", sentence: "실험실에서 일해요. (I work in the lab.)", synonyms: ["테스트 (test)", "시험 (trial)"] },
        { korean: "도서관", romanization: "doseogwan", meaning: "Library", sentence: "도서관에서 공부해요. (I study in the library.)", synonyms: ["열람실 (reading room)"] },
        { korean: "기숙사", romanization: "gisuksa", meaning: "Dormitory", sentence: "기숙사에서 살아요. (I live in the dorm.)", synonyms: ["寮 (dorm/Chinese)", "학생 기숙사 (student housing)"] },
        { korean: "동아리", romanization: "dongari", meaning: "Club / Student org", sentence: "동아리에 가입했어요. (I joined a club.)", synonyms: ["클럽 (club)", "모임 (gathering)"] },
        { korean: "세미나", romanization: "semina", meaning: "Seminar", sentence: "세미나에 참석해요. (I attend the seminar.)", synonyms: ["워크숍 (workshop)", "발표회 (presentation session)"] },
        { korean: "발표", romanization: "balpyo", meaning: "Presentation", sentence: "내일 발표가 있어요. (I have a presentation tomorrow.)", synonyms: ["프레젠테이션 (presentation)", "스피치 (speech)"] },
        { korean: "토론", romanization: "toron", meaning: "Discussion / Debate", sentence: "수업에서 토론을 해요. (We have debates in class.)", synonyms: ["논의 (deliberation)", "디베이트 (debate)"] },
        { korean: "통계", romanization: "tonggye", meaning: "Statistics", sentence: "통계 분석을 해요. (I do statistical analysis.)", synonyms: ["스탯 (stats)", "데이터 분석 (data analysis)"] },
        { korean: "데이터", romanization: "deiteo", meaning: "Data", sentence: "데이터를 분석해요. (I'm analyzing data.)", synonyms: ["자료 (material/data)", "정보 (information)"] },
        { korean: "언어", romanization: "eoneo", meaning: "Language", sentence: "한국어를 배워요. (I'm learning the Korean language.)", synonyms: ["말 (speech)", "외국어 (foreign language)"] },
        { korean: "번역", romanization: "beonyeok", meaning: "Translation", sentence: "한국어를 번역해요. (I'm translating Korean.)", synonyms: ["통역 (interpreting)", "해석 (interpretation)"] },
        { korean: "교환 학생", romanization: "gyohwan haksaeng", meaning: "Exchange student", sentence: "교환 학생으로 왔어요. (I came as an exchange student.)", synonyms: ["유학생 (international student)"] },
        { korean: "유학", romanization: "yuhak", meaning: "Studying abroad", sentence: "한국에 유학 중이에요. (I'm studying abroad in Korea.)", synonyms: ["해외 유학 (overseas study)"] },
        { korean: "비자", romanization: "bija", meaning: "Visa", sentence: "학생 비자를 받았어요. (I got a student visa.)", synonyms: ["D-2 비자 (student visa type)", "사증 (visa/formal)"] },
        { korean: "등록금", romanization: "deungnokgeum", meaning: "Tuition fee", sentence: "등록금을 냈어요. (I paid tuition.)", synonyms: ["학비 (school fees)"] },
        { korean: "캠퍼스", romanization: "kaempeseu", meaning: "Campus", sentence: "캠퍼스가 넓어요. (The campus is large.)", synonyms: ["학교 안 (inside school)"] },
        { korean: "지도교수", romanization: "jidogyosu", meaning: "Academic advisor / Supervisor", sentence: "지도교수님과 미팅이 있어요. (I have a meeting with my advisor.)", synonyms: ["멘토 (mentor)"] },
        { korean: "학위", romanization: "hagwi", meaning: "Academic degree", sentence: "석사 학위를 받을 거예요. (I will receive my master's degree.)", synonyms: ["석사 (master's)", "박사 (doctorate)", "학사 (bachelor's)"] },
      ],
    },
    {
      id: 10, title: "Technology & Internet", theme: "Intermediate · Digital",
      words: [
        { korean: "스마트폰", romanization: "seumateupon", meaning: "Smartphone", sentence: "스마트폰이 없으면 불편해요. (Life is inconvenient without a smartphone.)", synonyms: ["핸드폰 (cell phone)", "휴대폰 (mobile phone)"] },
        { korean: "인터넷", romanization: "inteonet", meaning: "Internet", sentence: "인터넷 속도가 빨라요. (The internet speed is fast.)", synonyms: ["온라인 (online)", "와이파이 (wifi)"] },
        { korean: "앱", romanization: "aep", meaning: "App", sentence: "유용한 앱이 많아요. (There are many useful apps.)", synonyms: ["애플리케이션 (application)", "프로그램 (program)"] },
        { korean: "와이파이", romanization: "waipai", meaning: "Wi-Fi", sentence: "와이파이 비밀번호가 뭐예요? (What's the Wi-Fi password?)", synonyms: ["무선 인터넷 (wireless internet)"] },
        { korean: "비밀번호", romanization: "bimilbeonho", meaning: "Password", sentence: "비밀번호를 잊어버렸어요. (I forgot my password.)", synonyms: ["패스워드 (password)", "핀번호 (PIN)"] },
        { korean: "충전", romanization: "chungjeon", meaning: "Charging (battery)", sentence: "폰 충전해야 해요. (I need to charge my phone.)", synonyms: ["배터리 충전 (battery charging)"] },
        { korean: "카카오톡", romanization: "kakaotok", meaning: "KakaoTalk (Korean messenger)", sentence: "카카오톡으로 연락해요. (Contact me via KakaoTalk.)", synonyms: ["카톡 (KaTalk/short)", "메신저 (messenger)"] },
        { korean: "유튜브", romanization: "yutyubeu", meaning: "YouTube", sentence: "유튜브로 한국어를 배워요. (I learn Korean through YouTube.)", synonyms: ["동영상 (video)", "채널 (channel)"] },
        { korean: "검색", romanization: "geomsaek", meaning: "Search", sentence: "네이버에서 검색해요. (I search on Naver.)", synonyms: ["찾기 (looking for)", "서치 (search)"] },
        { korean: "다운로드", romanization: "daonrodeu", meaning: "Download", sentence: "파일을 다운로드해요. (I'm downloading the file.)", synonyms: ["받기 (receiving/downloading)"] },
        { korean: "업로드", romanization: "eomrodeu", meaning: "Upload", sentence: "사진을 업로드했어요. (I uploaded the photo.)", synonyms: ["올리기 (to put up)"] },
        { korean: "소셜 미디어", romanization: "sosyeol midio", meaning: "Social media", sentence: "소셜 미디어를 자주 사용해요. (I use social media frequently.)", synonyms: ["SNS", "인스타그램 (Instagram)"] },
        { korean: "알림", romanization: "allim", meaning: "Notification", sentence: "알림이 너무 많아요. (There are too many notifications.)", synonyms: ["노티 (noti/short)", "푸시 (push notification)"] },
        { korean: "화면", romanization: "hwamyeon", meaning: "Screen", sentence: "화면이 깨졌어요. (The screen is broken.)", synonyms: ["스크린 (screen)", "디스플레이 (display)"] },
        { korean: "배터리", romanization: "baeteori", meaning: "Battery", sentence: "배터리가 없어요. (The battery is dead.)", synonyms: ["전력 (power)", "충전 (charge)"] },
        { korean: "노트북", romanization: "noteubuk", meaning: "Laptop", sentence: "노트북으로 일해요. (I work on my laptop.)", synonyms: ["컴퓨터 (computer)", "랩탑 (laptop)"] },
        { korean: "오류", romanization: "oryu", meaning: "Error / Bug", sentence: "오류가 생겼어요. (An error occurred.)", synonyms: ["에러 (error)", "버그 (bug)"] },
        { korean: "업데이트", romanization: "eomdeito", meaning: "Update", sentence: "앱을 업데이트해야 해요. (I need to update the app.)", synonyms: ["갱신 (renewal/update)"] },
        { korean: "보안", romanization: "boan", meaning: "Security", sentence: "보안이 중요해요. (Security is important.)", synonyms: ["사이버보안 (cybersecurity)", "개인정보 (personal data)"] },
        { korean: "클라우드", romanization: "keullaudeu", meaning: "Cloud (computing)", sentence: "클라우드에 저장해요. (I save it to the cloud.)", synonyms: ["구글 드라이브 (Google Drive)"] },
        { korean: "데이터 분석", romanization: "deiteo bunsek", meaning: "Data analysis", sentence: "데이터 분석이 전공이에요. (Data analysis is my specialty.)", synonyms: ["빅데이터 (big data)", "AI 분석 (AI analysis)"] },
        { korean: "프로그래밍", romanization: "peurogeuraemming", meaning: "Programming", sentence: "R로 프로그래밍해요. (I program in R.)", synonyms: ["코딩 (coding)", "개발 (development)"] },
        { korean: "소프트웨어", romanization: "sopeuteuweeo", meaning: "Software", sentence: "새 소프트웨어를 설치했어요. (I installed new software.)", synonyms: ["프로그램 (program)", "앱 (app)"] },
        { korean: "하드웨어", romanization: "hadeuweeo", meaning: "Hardware", sentence: "하드웨어가 고장났어요. (The hardware is broken.)", synonyms: ["기계 (machine)", "장비 (equipment)"] },
        { korean: "인공지능", romanization: "ingongjineung", meaning: "Artificial Intelligence (AI)", sentence: "인공지능이 발전해요. (AI is advancing.)", synonyms: ["AI", "머신러닝 (machine learning)"] },
        { korean: "사이버", romanization: "saibeo", meaning: "Cyber", sentence: "사이버 공격을 조심해요. (Be careful of cyberattacks.)", synonyms: ["온라인 (online)"] },
        { korean: "네트워크", romanization: "neteuweokeu", meaning: "Network", sentence: "네트워크 연결이 안 돼요. (Network connection is unavailable.)", synonyms: ["망 (network/Korean)"] },
        { korean: "서버", romanization: "seobeo", meaning: "Server", sentence: "서버가 다운됐어요. (The server is down.)", synonyms: ["클라우드 서버 (cloud server)"] },
        { korean: "해킹", romanization: "haeking", meaning: "Hacking", sentence: "계정이 해킹됐어요. (The account was hacked.)", synonyms: ["침해 (breach)", "크래킹 (cracking)"] },
        { korean: "디지털", romanization: "dijiteol", meaning: "Digital", sentence: "디지털 전환이 빠르게 진행돼요. (Digital transformation is progressing rapidly.)", synonyms: ["온라인 (online)", "전자 (electronic)"] },
      ],
    },
  ];

  // Fill remaining groups 11-20 with placeholder structure
  const remainingThemes = [
    { id: 11, title: "Work & Career", theme: "Intermediate · Professional" },
    { id: 12, title: "Korean Culture & Customs", theme: "Intermediate · Culture" },
    { id: 13, title: "Travel & Tourism", theme: "Intermediate · Exploration" },
    { id: 14, title: "Home & Living", theme: "Intermediate · Lifestyle" },
    { id: 15, title: "Entertainment & Hobbies", theme: "Intermediate · Leisure" },
    { id: 16, title: "Nature & Environment", theme: "Advanced · Science" },
    { id: 17, title: "Korean Idioms & Proverbs", theme: "Advanced · Expression" },
    { id: 18, title: "Business Korean", theme: "Advanced · Professional" },
    { id: 19, title: "News & Current Events", theme: "Advanced · Media" },
    { id: 20, title: "Academic & Research Korean", theme: "Advanced · Scholar" },
  ];

  const sampleWords = (groupId, title) => Array.from({ length: 30 }, (_, i) => ({
    korean: `단어${groupId}-${i + 1}`,
    romanization: `daneo${groupId}-${i + 1}`,
    meaning: `Word ${i + 1} from ${title}`,
    sentence: `이것은 ${title} 그룹의 ${i + 1}번째 단어예요. (This is word ${i + 1} from ${title} group.)`,
    synonyms: [`유의어1 (synonym1)`, `유의어2 (synonym2)`],
  }));

  const filledGroups = remainingThemes.map(g => ({
    ...g,
    words: sampleWords(g.id, g.title),
  }));

  return [...groups, ...filledGroups];
};

const WORD_GROUPS = generateWordGroups();

// ============================================================
// HELPERS
// ============================================================
const speak = (text) => {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ko-KR";
  u.rate = 0.85;
  window.speechSynthesis.speak(u);
};

// ============================================================
// COMPONENTS
// ============================================================

function FlashCard({ card, onKnow, onLearn }) {
  const [flipped, setFlipped] = useState(false);

  useEffect(() => setFlipped(false), [card]);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
      <div
        onClick={() => setFlipped(f => !f)}
        style={{
          width: "100%", maxWidth: 420, minHeight: 220,
          borderRadius: 20, cursor: "pointer", userSelect: "none",
          background: flipped
            ? "linear-gradient(135deg,#1a1a2e 0%,#16213e 100%)"
            : "linear-gradient(135deg,#e8192c 0%,#c0392b 100%)",
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          padding: "32px 24px", boxSizing: "border-box",
          boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
          transition: "background 0.4s",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", top: 14, right: 18, fontSize: 11, color: "rgba(255,255,255,0.5)", fontFamily: "monospace" }}>
          {flipped ? "MEANING" : "TAP TO FLIP"}
        </div>
        {!flipped ? (
          <>
            <div style={{ fontSize: 54, fontWeight: 800, color: "#fff", letterSpacing: 2 }}>{card.front}</div>
            <div style={{ fontSize: 15, color: "rgba(255,255,255,0.7)", marginTop: 8, fontStyle: "italic" }}>{card.romanization}</div>
            <button onClick={e => { e.stopPropagation(); speak(card.front); }} style={speakBtn}>🔊 Hear it</button>
          </>
        ) : (
          <>
            <div style={{ fontSize: 30, fontWeight: 700, color: "#fff", textAlign: "center" }}>{card.back}</div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.65)", marginTop: 12, textAlign: "center", lineHeight: 1.6 }}>{card.example}</div>
          </>
        )}
      </div>
      {flipped && (
        <div style={{ display: "flex", gap: 16, width: "100%", maxWidth: 420 }}>
          <button onClick={onLearn} style={{ ...actionBtn, background: "#e74c3c", flex: 1 }}>✗ Still Learning</button>
          <button onClick={onKnow} style={{ ...actionBtn, background: "#27ae60", flex: 1 }}>✓ Know It</button>
        </div>
      )}
    </div>
  );
}

function FlashcardsTab() {
  const [deckIdx, setDeckIdx] = useState(0);
  const [cardIdx, setCardIdx] = useState(0);
  const [known, setKnown] = useLocalStorage("fc_known", {});
  const [learning, setLearning] = useLocalStorage("fc_learning", {});

  const deck = FLASHCARD_DECKS[deckIdx];
  const card = deck.cards[cardIdx];
  const total = deck.cards.length;
  const knownCount = deck.cards.filter((_, i) => known[`${deckIdx}-${i}`]).length;

  const next = (status) => {
    const key = `${deckIdx}-${cardIdx}`;
    if (status === "know") setKnown(p => ({ ...p, [key]: true }));
    else setLearning(p => ({ ...p, [key]: true }));
    setCardIdx(i => (i + 1) % total);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Deck selector */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {FLASHCARD_DECKS.map((d, i) => (
          <button key={i} onClick={() => { setDeckIdx(i); setCardIdx(0); }}
            style={{
              padding: "6px 14px", borderRadius: 20, border: "none", cursor: "pointer",
              fontSize: 12, fontWeight: 600,
              background: i === deckIdx ? "#e8192c" : "#f0f0f0",
              color: i === deckIdx ? "#fff" : "#444",
              transition: "all 0.2s",
            }}>
            {d.title}
          </button>
        ))}
      </div>

      {/* Progress */}
      <div style={{ background: "#f8f8f8", borderRadius: 12, padding: "12px 16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13, color: "#666" }}>
          <span>{deck.category} · {deck.title}</span>
          <span>{knownCount}/{total} known</span>
        </div>
        <div style={{ background: "#e0e0e0", borderRadius: 99, height: 6 }}>
          <div style={{ background: "#27ae60", width: `${(knownCount / total) * 100}%`, height: 6, borderRadius: 99, transition: "width 0.4s" }} />
        </div>
        <div style={{ marginTop: 8, fontSize: 12, color: "#999" }}>Card {cardIdx + 1} of {total}</div>
      </div>

      <FlashCard card={card} onKnow={() => next("know")} onLearn={() => next("learn")} />

      {/* Nav */}
      <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
        <button onClick={() => setCardIdx(i => (i - 1 + total) % total)} style={navBtn}>← Prev</button>
        <button onClick={() => setCardIdx(i => (i + 1) % total)} style={navBtn}>Next →</button>
      </div>
    </div>
  );
}

function WordGroupsTab() {
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [selectedWord, setSelectedWord] = useState(null);
  const [mastery, setMastery] = useLocalStorage("wg_mastery", {}); // key: `g-w` → "green"|"red"

  const toggleMastery = (gId, wIdx, status) => {
    const key = `${gId}-${wIdx}`;
    setMastery(p => ({ ...p, [key]: p[key] === status ? null : status }));
  };

  const groupStats = (g) => {
    const mastered = g.words.filter((_, i) => mastery[`${g.id}-${i}`] === "green").length;
    const struggling = g.words.filter((_, i) => mastery[`${g.id}-${i}`] === "red").length;
    return { mastered, struggling };
  };

  if (selectedGroup) {
    const g = selectedGroup;
    const stats = groupStats(g);
    return (
      <div>
        <button onClick={() => { setSelectedGroup(null); setSelectedWord(null); }} style={backBtn}>
          ← All Groups
        </button>
        <div style={{ marginBottom: 16 }}>
          <h2 style={{ margin: "0 0 4px", fontSize: 20, color: "#1a1a2e" }}>{g.title}</h2>
          <div style={{ fontSize: 12, color: "#888", marginBottom: 8 }}>{g.theme}</div>
          <div style={{ display: "flex", gap: 12, fontSize: 13 }}>
            <span style={{ color: "#27ae60" }}>✓ {stats.mastered} mastered</span>
            <span style={{ color: "#e74c3c" }}>✗ {stats.struggling} struggling</span>
            <span style={{ color: "#999" }}>○ {30 - stats.mastered - stats.struggling} untouched</span>
          </div>
        </div>

        {/* Word detail panel */}
        {selectedWord !== null && (
          <div style={{
            background: "#1a1a2e", borderRadius: 16, padding: 20, marginBottom: 16,
            boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontSize: 36, fontWeight: 800, color: "#e8192c" }}>{g.words[selectedWord].korean}</div>
                <div style={{ fontSize: 14, color: "#aaa", marginTop: 2 }}>{g.words[selectedWord].romanization}</div>
              </div>
              <button onClick={() => speak(g.words[selectedWord].korean)} style={{ background: "rgba(255,255,255,0.1)", border: "none", color: "#fff", borderRadius: 10, padding: "8px 14px", cursor: "pointer", fontSize: 16 }}>🔊</button>
            </div>
            <div style={{ marginTop: 14, fontSize: 18, fontWeight: 700, color: "#fff" }}>{g.words[selectedWord].meaning}</div>
            <div style={{ marginTop: 10, fontSize: 13, color: "#ccc", lineHeight: 1.7, fontStyle: "italic" }}>{g.words[selectedWord].sentence}</div>
            <div style={{ marginTop: 12 }}>
              <div style={{ fontSize: 11, color: "#888", textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>Synonyms</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {g.words[selectedWord].synonyms.map((s, i) => (
                  <span key={i} style={{ background: "rgba(232,25,44,0.2)", color: "#e8192c", borderRadius: 20, padding: "4px 12px", fontSize: 12 }}>{s}</span>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
              <button
                onClick={() => toggleMastery(g.id, selectedWord, "green")}
                style={{ ...actionBtn, background: mastery[`${g.id}-${selectedWord}`] === "green" ? "#27ae60" : "rgba(39,174,96,0.2)", color: mastery[`${g.id}-${selectedWord}`] === "green" ? "#fff" : "#27ae60", flex: 1, border: "2px solid #27ae60" }}>
                ✓ Mastered
              </button>
              <button
                onClick={() => toggleMastery(g.id, selectedWord, "red")}
                style={{ ...actionBtn, background: mastery[`${g.id}-${selectedWord}`] === "red" ? "#e74c3c" : "rgba(231,76,60,0.2)", color: mastery[`${g.id}-${selectedWord}`] === "red" ? "#fff" : "#e74c3c", flex: 1, border: "2px solid #e74c3c" }}>
                ✗ Still Learning
              </button>
            </div>
          </div>
        )}

        {/* Word list */}
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {g.words.map((w, i) => {
            const status = mastery[`${g.id}-${i}`];
            return (
              <button key={i} onClick={() => setSelectedWord(selectedWord === i ? null : i)}
                style={{
                  display: "flex", alignItems: "center", gap: 12,
                  padding: "12px 16px", borderRadius: 12, border: "none", cursor: "pointer",
                  background: selectedWord === i ? "#f0f4ff" : "#fff",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
                  textAlign: "left", transition: "all 0.15s",
                }}>
                <span style={{
                  width: 10, height: 10, borderRadius: "50%", flexShrink: 0,
                  background: status === "green" ? "#27ae60" : status === "red" ? "#e74c3c" : "#ddd",
                }} />
                <span style={{ fontSize: 20, fontWeight: 700, color: "#1a1a2e", minWidth: 60 }}>{w.korean}</span>
                <span style={{ fontSize: 13, color: "#888" }}>{w.romanization}</span>
                <span style={{ fontSize: 13, color: "#555", marginLeft: "auto" }}>{w.meaning}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div>
      <p style={{ margin: "0 0 16px", color: "#888", fontSize: 13 }}>20 groups · 30 words each · Themed & difficulty-ordered</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 12 }}>
        {WORD_GROUPS.map(g => {
          const stats = groupStats(g);
          const pct = Math.round((stats.mastered / 30) * 100);
          return (
            <button key={g.id} onClick={() => { setSelectedGroup(g); setSelectedWord(null); }}
              style={{
                background: "#fff", border: "2px solid #f0f0f0", borderRadius: 16,
                padding: 16, cursor: "pointer", textAlign: "left",
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)", transition: "all 0.2s",
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = "#e8192c"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "#f0f0f0"}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: "#e8192c" }}>GROUP {g.id}</span>
                <span style={{ fontSize: 11, color: "#999" }}>{pct}%</span>
              </div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#1a1a2e", marginBottom: 4, lineHeight: 1.3 }}>{g.title}</div>
              <div style={{ fontSize: 11, color: "#aaa", marginBottom: 10 }}>{g.theme}</div>
              <div style={{ background: "#f0f0f0", borderRadius: 99, height: 4 }}>
                <div style={{ background: "#27ae60", width: `${pct}%`, height: 4, borderRadius: 99 }} />
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 8, fontSize: 11 }}>
                <span style={{ color: "#27ae60" }}>✓{stats.mastered}</span>
                <span style={{ color: "#e74c3c" }}>✗{stats.struggling}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================
// STYLES
// ============================================================
const speakBtn = {
  marginTop: 16, background: "rgba(255,255,255,0.18)", border: "none",
  color: "#fff", borderRadius: 20, padding: "8px 20px",
  cursor: "pointer", fontSize: 13, fontWeight: 600,
};
const actionBtn = {
  border: "none", borderRadius: 12, padding: "12px 20px",
  cursor: "pointer", fontSize: 14, fontWeight: 700, color: "#fff",
  transition: "all 0.2s",
};
const navBtn = {
  background: "#f0f0f0", border: "none", borderRadius: 10,
  padding: "10px 20px", cursor: "pointer", fontSize: 14, fontWeight: 600, color: "#444",
};
const backBtn = {
  background: "none", border: "none", color: "#e8192c",
  fontSize: 14, fontWeight: 700, cursor: "pointer", padding: "0 0 16px", display: "block",
};

// ============================================================
// APP
// ============================================================
export default function App() {
  const [tab, setTab] = useState("flashcards");

  const resetAll = () => {
    if (window.confirm("Reset all progress? This cannot be undone.")) {
      localStorage.removeItem("fc_known");
      localStorage.removeItem("fc_learning");
      localStorage.removeItem("wg_mastery");
      window.location.reload();
    }
  };

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", minHeight: "100vh", background: "#f7f7f9" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg,#e8192c 0%,#1a1a2e 100%)", padding: "24px 20px 20px" }}>
        <div style={{ maxWidth: 640, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 28 }}>🇰🇷</span>
              <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#fff" }}>한국어 Study</h1>
            </div>
            <button onClick={resetAll} style={{ background: "rgba(255,255,255,0.15)", border: "none", color: "rgba(255,255,255,0.7)", borderRadius: 8, padding: "6px 12px", fontSize: 11, cursor: "pointer", fontWeight: 600 }}>
              Reset Progress
            </button>
          </div>
          <p style={{ margin: "0 0 16px", color: "rgba(255,255,255,0.7)", fontSize: 13 }}>
            English → Korean · Flashcards & Word Groups
          </p>
          <div style={{ display: "flex", background: "rgba(255,255,255,0.15)", borderRadius: 12, padding: 4, gap: 4 }}>
            {[["flashcards", "📇 Flashcards"], ["wordgroups", "📚 Word Groups"]].map(([key, label]) => (
              <button key={key} onClick={() => setTab(key)}
                style={{
                  flex: 1, border: "none", borderRadius: 10, padding: "10px 0",
                  background: tab === key ? "#fff" : "transparent",
                  color: tab === key ? "#e8192c" : "rgba(255,255,255,0.85)",
                  fontWeight: 700, fontSize: 14, cursor: "pointer", transition: "all 0.2s",
                }}>
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 640, margin: "0 auto", padding: "20px 16px 60px" }}>
        {tab === "flashcards" ? <FlashcardsTab /> : <WordGroupsTab />}
      </div>
    </div>
  );
}
