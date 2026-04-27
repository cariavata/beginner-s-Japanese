/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, Plane, Home, Languages, MessageSquare, Info } from 'lucide-react';

// --- Types ---
interface Character {
  jp: string;
  ko: string;
}

interface Sentence {
  jp: string;
  ko: string;
  mean: string;
}

// --- Data ---
const HIRAGANA_DATA: (Character | null)[] = [
  { jp: 'あ', ko: '아' }, { jp: 'い', ko: '이' }, { jp: 'う', ko: '우' }, { jp: 'え', ko: '에' }, { jp: 'お', ko: '오' },
  { jp: 'か', ko: '카' }, { jp: 'き', ko: '키' }, { jp: 'く', ko: '쿠' }, { jp: 'け', ko: '케' }, { jp: 'こ', ko: '코' },
  { jp: 'さ', ko: '사' }, { jp: 'し', ko: '시' }, { jp: 'す', ko: '스' }, { jp: 'せ', ko: '세' }, { jp: 'そ', ko: '소' },
  { jp: '타', ko: '타' }, { jp: 'ち', ko: '치' }, { jp: 'つ', ko: '츠' }, { jp: 'て', ko: '테' }, { jp: 'と', ko: '토' },
  { jp: 'な', ko: '나' }, { jp: 'に', ko: '니' }, { jp: 'ぬ', ko: '누' }, { jp: 'ね', ko: '네' }, { jp: 'の', ko: '노' },
  { jp: 'は', ko: '하' }, { jp: 'ひ', ko: '히' }, { jp: 'ふ', ko: '후' }, { jp: 'へ', ko: '헤' }, { jp: 'ほ', ko: '호' },
  { jp: 'ま', ko: '마' }, { jp: 'み', ko: '미' }, { jp: 'む', ko: '무' }, { jp: 'め', ko: '메' }, { jp: 'も', ko: '모' },
  { jp: 'や', ko: '야' }, null, { jp: 'ゆ', ko: '유' }, null, { jp: 'よ', ko: '요' },
  { jp: 'ら', ko: '라' }, { jp: 'り', ko: '리' }, { jp: 'る', ko: '루' }, { jp: 'れ', ko: '레' }, { jp: 'ろ', ko: '로' },
  { jp: 'わ', ko: '와' }, null, null, null, { jp: 'を', ko: '오' },
  { jp: 'ん', ko: '응' }, null, null, null, null
];

const KATAKANA_DATA: (Character | null)[] = [
  { jp: 'ア', ko: '아' }, { jp: 'イ', ko: '이' }, { jp: 'ウ', ko: '우' }, { jp: 'エ', ko: '에' }, { jp: 'オ', ko: '오' },
  { jp: 'カ', ko: '카' }, { jp: 'キ', ko: '키' }, { jp: 'ク', ko: '쿠' }, { jp: 'ケ', ko: '케' }, { jp: '코', ko: '코' },
  { jp: 'サ', ko: '사' }, { jp: 'シ', ko: '시' }, { jp: 'ス', ko: '스' }, { jp: 'セ', ko: '세' }, { jp: 'ソ', ko: '소' },
  { jp: 'タ', ko: '타' }, { jp: 'チ', ko: '치' }, { jp: 'ツ', ko: '츠' }, { jp: 'テ', ko: '테' }, { jp: 'ト', ko: '토' },
  { jp: 'ナ', ko: '나' }, { jp: 'ニ', ko: '니' }, { jp: 'ヌ', ko: '누' }, { jp: 'ネ', ko: '네' }, { jp: 'ノ', ko: '노' },
  { jp: 'ハ', ko: '하' }, { jp: 'ヒ', ko: '히' }, { jp: 'フ', ko: '후' }, { jp: 'ヘ', ko: '헤' }, { jp: 'ホ', ko: '호' },
  { jp: 'マ', ko: '마' }, { jp: 'ミ', ko: '미' }, { jp: 'ム', ko: '무' }, { jp: 'メ', ko: '메' }, { jp: 'モ', ko: '모' },
  { jp: 'ヤ', ko: '야' }, null, { jp: 'ユ', ko: '유' }, null, { jp: 'ヨ', ko: '요' },
  { jp: 'ラ', ko: '라' }, { jp: 'リ', ko: '리' }, { jp: 'ル', ko: '루' }, { jp: 'レ', ko: '레' }, { jp: 'ロ', ko: '로' },
  { jp: 'ワ', ko: '와' }, null, null, null, { jp: 'ヲ', ko: '오' },
  { jp: 'ン', ko: '응' }, null, null, null, null
];

const GREETINGS_DATA: Sentence[] = [
  { jp: 'おはようございます', ko: '오하요- 고자이마스', mean: '좋은 아침입니다' },
  { jp: 'こんにちは', ko: '콘니치와', mean: '안녕하세요 (낮)' },
  { jp: 'こんばんは', ko: '콤방와', mean: '안녕하세요 (저녁)' },
  { jp: 'ありがとうございます', ko: '아리가토- 고자이마스', mean: '감사합니다' },
  { jp: 'ごめんなさい', ko: '고멘나사이', mean: '미안합니다' },
  { jp: 'さようなら', ko: '사요-나라', mean: '안녕히 가세요' },
  { jp: 'おやすみなさい', ko: '오야스미나사이', mean: '안녕히 주무세요' }
];

const TRAVEL_DATA: Sentence[] = [
  { jp: '荷物はどこですか', ko: '니모츠와 도코데스카', mean: '수하물은 어디있나요?' },
  { jp: 'タクシー乗り場はどこですか', ko: '타쿠시- 노리바와 도코데스카', mean: '택시 승강장은 어디인가요?' },
  { jp: '東京駅まで行きますか', ko: '토-쿄-에키마데 이키마스카', mean: '도쿄역까지 가나요?' },
  { jp: '切符売り場はどこですか', ko: '킵푸 우리바와 도코데스카', mean: '매표소는 어디인가요?' },
  { jp: 'ここへ行ってください', ko: '코코에 잇테 쿠다사이', mean: '여기로 가주세요 (지도/주소 보여주며)' },
  { jp: '次の駅はどこですか', ko: '츠기노 에키와 도코데스카', mean: '다음 역은 어디인가요?' },
  { jp: '降りる駅을教えてください', ko: '오리루 에키오 오시에테 쿠다사이', mean: '내릴 역을 알려주세요' },
  { jp: 'いくらですか', ko: '이쿠라데스카', mean: '얼마인가요?' },
  { jp: 'バス停はどこですか', ko: '바스테-와 도코데스카', mean: '버스 정류장은 어디인가요?' },
  { jp: '地下鉄はどこですか', ko: '치카테츠와 도코데스카', mean: '지하철은 어디인가요?' },
  { jp: 'チェックインをお願いします', ko: '쳇쿠인오 오네가이시마스', mean: '체크인 부탁드립니다' },
  { jp: 'チェックアウトをお願いします', ko: '쳇쿠아우토오 오네가이시마스', mean: '체크아웃 부탁드립니다' },
  { jp: '予約したOOです', ko: '요야쿠시타 OO데스', mean: '예약한 OO입니다' },
  { jp: '荷物を預かってもらえますか', ko: '니모츠오 아즈캇테 모라에마스카', mean: '짐을 맡겨주실 수 있나요?' },
  { jp: 'Wi-Fiのパスワードは何ですか', ko: '와이파이노 파스와-도와 난데스카', mean: '와이파이 비밀번호가 무엇인가요?' },
  { jp: '朝食は何時からですか', ko: '초-쇼쿠와 난지카라데스카', mean: '조식은 몇시부터인가요?' },
  { jp: '部屋を掃除してください', ko: '헤야오 소-지시테 쿠다사이', mean: '방을 청소해 주세요' },
  { jp: 'タオルをもう一枚ください', ko: '타오루오 모- 이치마이 쿠다사이', mean: '수건 한 장 더 주세요' },
  { jp: 'お湯が出ません', ko: '오유가 데마센', mean: '따뜻한 물이 안 나옵니다' },
  { jp: '部屋を変えてもらえますか', ko: '헤야오 카에테 모라에마스카', mean: '방을 바꿔주실 수 있나요?' },
  { jp: '何名様ですか', ko: '난메-사마데스카', mean: '몇 분이신가요? (점원)' },
  { jp: '2人です', ko: '후타리데스', mean: '두 명입니다' },
  { jp: 'メニューをください', ko: '메뉴-오 쿠다사이', mean: '메뉴판 주세요' },
  { jp: '日本語のメニューはありますか', ko: '니홍고노 메뉴-와 아리마스카', mean: '일본어 메뉴판 있나요?' },
  { jp: 'おすすめは何ですか', ko: '오스스메와 난데스카', mean: '추천 메뉴는 무엇인가요?' },
  { jp: 'これをお願いします', ko: '코레오 오네가이시마스', mean: '이걸로 부탁합니다' },
  { jp: 'お水をもらえますか', ko: '오미즈오 모라에마스카', mean: '물 좀 주시겠어요?' },
  { jp: '辛くしないでください', ko: '카라쿠 시나이데 쿠다사이', mean: '맵지 않게 해주세요' },
  { jp: 'お会計をお願いします', ko: '오카이케-오 오네가이시마스', mean: '계산 부탁드립니다' },
  { jp: '別々に払えますか', ko: '베츠베츠니 하라에마스카', mean: '따로따로 계산되나요?' },
  { jp: '美味しかったです', ko: '오이시캇타데스', mean: '맛있었습니다' },
  { jp: 'これを見せてください', ko: '코레오 미세테 쿠다사이', mean: '이것 좀 보여주세요' },
  { jp: '試着してもいいですか', ko: '시챠쿠시테모 이-데스카', mean: '입어봐도 되나요?' },
  { jp: 'もう少し大きいサイズはありますか', ko: '모- 스코시 오-키- 사이즈와 아리마스카', mean: '조금 더 큰 사이즈 있나요?' },
  { jp: 'もう少し小さいサイズはありますか', ko: '모- 스코시 치-사이 사이즈와 아리마스카', mean: '조금 더 작은 사이즈 있나요?' },
  { jp: '別の色はありますか', ko: '베츠노 이로와 아리마스카', mean: '다른 색상 있나요?' },
  { jp: 'これをください', ko: '코레오 쿠다사이', mean: '이걸로 주세요' },
  { jp: 'クレジットカードは使えますか', ko: '쿠레짓토카-도와 츠카에마스카', mean: '신용카드 되나요?' },
  { jp: '免税できますか', ko: '멘제- 데키마스카', mean: '면세 되나요?' },
  { jp: '袋はいりません', ko: '후쿠로와 이리마센', mean: '봉투는 필요 없습니다' },
  { jp: 'トイレはどこですか', ko: '토이레와 도코데스카', mean: '화장실은 어디인가요?' },
  { jp: 'コンビニはどこですか', ko: '콤비니와 도코데스카', mean: '편의점은 어디인가요?' },
  { jp: '駅はどちらですか', ko: '에키와 도치라데스카', mean: '역은 어느 쪽인가요?' },
  { jp: '迷子になりました', ko: '마이고니 나리마시타', mean: '길을 잃었습니다' },
  { jp: '助けてください', ko: '타스케테 쿠다사이', mean: '도와주세요!' },
  { jp: '警察を呼んでください', ko: '케이사츠오 욘데 쿠다사이', mean: '경찰을 불러주세요!' },
  { jp: '救急車を呼んでください', ko: '큐-큐-샤오 욘데 쿠다사이', mean: '구급차를 불러주세요!' },
  { jp: 'パスポートをなくしました', ko: '파스포-토오 나쿠시마시타', mean: '여권을 잃어버렸습니다' },
  { jp: '財布を盗まれました', ko: '사이후오 누수마레마시타', mean: '지갑을 도둑맞았습니다' },
  { jp: '韓国の領事館はどこですか', ko: '칸코쿠노 료-지칸와 도코데스카', mean: '한국 영사관은 어디인가요?' }
];

const DAILY_DATA: Sentence[] = [
  { jp: 'はい', ko: '하이', mean: '네' },
  { jp: 'いいえ', ko: '이-에', mean: '아니오' },
  { jp: 'わかりました', ko: '와카리마시타', mean: '알겠습니다' },
  { jp: 'わかりません', ko: '와카리마센', mean: '모르겠습니다' },
  { jp: '大丈夫です', ko: '다이죠-부데스', mean: '괜찮습니다' },
  { jp: 'そうです', ko: '소-데스', mean: '그렇습니다' },
  { jp: '違います', ko: '치가이마스', mean: '아닙니다 (틀립니다)' },
  { jp: '本当ですか', ko: '혼토-데스카', mean: '정말인가요?' },
  { jp: 'なるほど', ko: '나루호도', mean: '그렇군요 / 과연' },
  { jp: 'もちろん', ko: '모치론', mean: '물론이죠' },
  { jp: '嬉しいです', ko: '우레시-데스', mean: '기쁩니다' },
  { jp: '悲しいです', ko: '카나시-데스', mean: '슬픕니다' },
  { jp: '疲れています', ko: '츠카레테이마스', mean: '피곤합니다' },
  { jp: '眠いです', ko: '네무이데스', mean: '졸립니다' },
  { jp: 'お腹が空きました', ko: '오나카가 수키마시타', mean: '배가 고픕니다' },
  { jp: 'お腹がいっぱいです', ko: '오나카가 잇파이데스', mean: '배가 부릅니다' },
  { jp: '暑いです', ko: '아츠이데스', mean: '덥습니다' },
  { jp: '寒いです', ko: '사무이데스', mean: '춥습니다' },
  { jp: '痛いです', ko: '이타이데스', mean: '아픕니다' },
  { jp: '気分が悪いです', ko: '키분가 와루이데스', mean: '기분(컨디션)이 안 좋습니다' },
  { jp: 'いってきます', ko: '잇테키마스', mean: '다녀오겠습니다' },
  { jp: 'いってらっしゃい', ko: '잇테랏샤이', mean: '다녀오세요' },
  { jp: 'ただいま', ko: '타다이마', mean: '다녀왔습니다' },
  { jp: 'おかえり나さい', ko: '오카에리나사이', mean: '다녀오셨어요' },
  { jp: 'いただきます', ko: '이타다키마스', mean: '잘 먹겠습니다' },
  { jp: 'ごちそうさまでした', ko: '고치소-사마데시타', mean: '잘 먹었습니다' },
  { jp: 'お久しぶりです', ko: '오히사시부리데스', mean: '오랜만입니다' },
  { jp: 'また明日', ko: '마타 아시타', mean: '내일 봐요' },
  { jp: '気をつけて', ko: '키오 츠케테', mean: '조심해요 / 잘 가요' },
  { jp: 'お疲れ様でした', ko: '오츠카레사마데시타', mean: '수고하셨습니다' },
  { jp: 'お願いします', ko: '오네가이시마스', mean: '부탁드립니다' },
  { jp: 'すみません', ko: '스미마센', mean: '죄송합니다 / 저기요' },
  { jp: '申し訳ありません', ko: '모-시와케 아리마센', mean: '정말 죄송합니다 (정중)' },
  { jp: 'ちょっと待ってください', ko: '춋토 맛테 쿠다사이', mean: '조금 기다려 주세요' },
  { jp: 'もう一度言ってください', ko: '모- 이치도 잇테 쿠다사이', mean: '다시 한 번 말해주세요' },
  { jp: 'ゆっくり話してください', ko: '윳쿠리 하나시테 쿠다사이', mean: '천천히 말해주세요' },
  { jp: '手伝ってください', ko: '테츠닷테 쿠다사이', mean: '도와주세요' },
  { jp: 'ここに書いてください', ko: '코코니 카이테 쿠다사이', mean: '여기에 적어주세요' },
  { jp: '写真をとってください', ko: '샤신오 톳테 쿠다사이', mean: '사진 좀 찍어주세요' },
  { jp: 'これを使ってもいいですか', ko: '코레오 츠캇테모 이-데스카', mean: '이것을 사용해도 될까요?' },
  { jp: '好きです', ko: '스키데스', mean: '좋아합니다' },
  { jp: '嫌いです', ko: '키라이데스', mean: '싫어합니다' },
  { jp: '韓国から来ました', ko: '칸코쿠카라 키마시타', mean: '한국에서 왔습니다' },
  { jp: '日本語が少しわかります', ko: '니홍고가 스코시 와카리마스', mean: '일본어를 조금 압니다' },
  { jp: '日本語ができません', ko: '니홍고가 데키마센', mean: '일본어를 못합니다' },
  { jp: '英語は話せますか', ko: '에-고와 하나세마스카', mean: '영어 할 줄 아시나요?' },
  { jp: 'どういう意味ですか', ko: '도-유- 이미데스카', mean: '무슨 뜻인가요?' },
  { jp: '気にしないでください', ko: '키니 시나이데 쿠다사이', mean: '신경 쓰지 마세요' },
  { jp: '頑張ってください', ko: '간밧테 쿠다사이', mean: '힘내세요! 화이팅!' },
  { jp: 'おめでとうございます', ko: '오메데토- 고자이마스', mean: '축하합니다' }
];

// --- Components ---

function CharacterCard({ char, onClick }: { char: Character; onClick: (t: string) => void }) {
  return (
    <motion.div
      whileHover={{ y: -3, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="bg-white rounded-2xl flex flex-col items-center justify-center border border-gray-100 shadow-sm hover:border-[#FF6B6B] group transition-all cursor-pointer aspect-square p-2"
      onClick={() => onClick(char.jp)}
    >
      <span className="text-2xl md:text-3xl font-bold text-gray-800 mb-1 group-hover:text-[#FF6B6B] transition-colors">
        {char.jp}
      </span>
      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
        {char.ko}
      </span>
    </motion.div>
  );
}

function SentenceCard({ sentence, index, onClick }: { sentence: Sentence; index: number; onClick: (t: string) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.02 }}
      viewport={{ once: true }}
      onClick={() => onClick(sentence.jp)}
      className="p-4 bg-gray-50 rounded-[20px] flex justify-between items-center group cursor-pointer hover:bg-[#FFF5F5] border border-transparent hover:border-[#FFE4E4] transition-all"
    >
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-[10px] font-bold text-[#FF6B6B] opacity-50">#{index + 1}</span>
          <p className="text-sm md:text-base font-bold text-gray-800">{sentence.jp}</p>
        </div>
        <p className="text-[10px] text-gray-400 font-medium tracking-wide uppercase mb-1">{sentence.ko}</p>
        <p className="text-xs md:text-sm font-semibold text-[#FF6B6B]">{sentence.mean}</p>
      </div>
      <div className="w-9 h-9 rounded-full bg-white shadow-sm flex items-center justify-center text-[#FF6B6B] group-hover:bg-[#FF6B6B] group-hover:text-white transition-all">
        <Volume2 size={16} />
      </div>
    </motion.div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<'letters' | 'greetings' | 'travel' | 'daily'>('letters');
  const [activeLetterType, setActiveLetterType] = useState<'hiragana' | 'katakana'>('hiragana');

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ja-JP';
      utterance.rate = 0.85;
      utterance.pitch = 1.1;
      window.speechSynthesis.speak(utterance);
    }
  };

  const tabs = [
    { id: 'letters', label: '문자 마스터', icon: Languages },
    { id: 'greetings', label: '필수 인사말', icon: MessageSquare },
    { id: 'travel', label: '✈️ 여행 회화 (50)', icon: Plane },
    { id: 'daily', label: '🏠 실생활 회화 (50)', icon: Home },
  ] as const;

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="bg-[#FF9B9B] text-white text-center py-12 px-4 shadow-lg">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl lg:text-5xl mb-3"
        >
          처음 만나는 일본어 🌸
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-lg md:text-xl opacity-90 font-medium"
        >
          왕초보를 위한 가장 쉽고 재미있는 일본어 놀이터
        </motion.p>
      </header>

      {/* Navigation */}
      <nav className="sticky top-0 z-10 bg-[#FFB3B3] p-2 flex justify-center flex-wrap gap-2 shadow-md">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-full font-bold transition-all text-sm md:text-base
              ${activeTab === tab.id 
                ? 'bg-white text-[#FF9B9B] shadow-inner' 
                : 'text-white hover:bg-white/20'}
            `}
          >
            <tab.icon size={18} />
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto mt-8 px-4">
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl">
          <AnimatePresence mode="wait">
            {activeTab === 'letters' && (
              <motion.section
                key="letters"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <div className="flex justify-center gap-4 mb-8">
                  {['hiragana', 'katakana'].map((type) => (
                    <button
                      key={type}
                      onClick={() => setActiveLetterType(type as any)}
                      className={`
                        px-6 py-2 rounded-full transition-all font-bold border-2
                        ${activeLetterType === type 
                          ? 'bg-[#FF9B9B] text-white border-[#FF9B9B]' 
                          : 'bg-white text-[#FF9B9B] border-[#FF9B9B] hover:bg-[#FFF5F7]'}
                      `}
                    >
                      {type === 'hiragana' ? '히라가나 (기본)' : '가타카나 (외래어)'}
                    </button>
                  ))}
                </div>

                <div className="flex items-center justify-center gap-2 text-gray-500 mb-6 text-sm md:text-base">
                  <Info size={16} />
                  <p>각 줄은 <span className="font-bold text-[#FF6B6B]">아/카/사/타/나/하/마/야/라/와/응</span> 순서입니다.</p>
                </div>

                <div className="grid grid-cols-5 gap-2 md:gap-4">
                  {(activeLetterType === 'hiragana' ? HIRAGANA_DATA : KATAKANA_DATA).map((item, idx) => (
                    item ? (
                      <CharacterCard key={`${activeLetterType}-${idx}`} char={item} onClick={speak} />
                    ) : (
                      <div key={`empty-${idx}`} className="invisible" />
                    )
                  ))}
                </div>
              </motion.section>
            )}

            {activeTab === 'greetings' && (
              <motion.section
                key="greetings"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <h2 className="text-2xl md:text-3xl text-[#FF6B6B] border-bottom-secondary mb-6 pb-2 border-b-4 border-[#FFE4E1]">
                  💬 상황별 필수 인사말
                </h2>
                <div className="flex flex-col gap-4">
                  {GREETINGS_DATA.map((item, idx) => (
                    <SentenceCard key={idx} sentence={item} index={idx} onClick={speak} />
                  ))}
                </div>
              </motion.section>
            )}

            {activeTab === 'travel' && (
              <motion.section
                key="travel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <div className="mb-6">
                  <h2 className="text-2xl md:text-3xl text-[#FF6B6B] border-bottom-secondary mb-2 pb-2 border-b-4 border-[#FFE4E1]">
                    ✈️ 일본 여행 필수 생존 회화 (50선)
                  </h2>
                  <p className="text-gray-500 text-sm md:text-base">공항, 숙소, 식당 등에서 바로 써먹을 수 있는 문장 모음입니다.</p>
                </div>
                <div className="flex flex-col gap-4">
                  {TRAVEL_DATA.map((item, idx) => (
                    <SentenceCard key={idx} sentence={item} index={idx} onClick={speak} />
                  ))}
                </div>
              </motion.section>
            )}

            {activeTab === 'daily' && (
              <motion.section
                key="daily"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <div className="mb-6">
                  <h2 className="text-2xl md:text-3xl text-[#FF6B6B] border-bottom-secondary mb-2 pb-2 border-b-4 border-[#FFE4E1]">
                    🏠 현지인처럼 쓰는 실생활 문장 (50선)
                  </h2>
                  <p className="text-gray-500 text-sm md:text-base">일상에서 자신의 기분이나 의사를 표현할 때 쓰는 문장입니다.</p>
                </div>
                <div className="flex flex-col gap-4">
                  {DAILY_DATA.map((item, idx) => (
                    <SentenceCard key={idx} sentence={item} index={idx} onClick={speak} />
                  ))}
                </div>
              </motion.section>
            )}
          </AnimatePresence>
        </div>
      </main>

      <footer className="text-center py-10 text-gray-400 text-sm">
        <p>© 2026 처음 만나는 일본어. All rights reserved.</p>
      </footer>
    </div>
  );
}
