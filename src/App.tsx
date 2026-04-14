import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Utensils, Plus, Trash2, RotateCcw, Sparkles, Check } from 'lucide-react';
import RouletteWheel from './components/RouletteWheel';

interface Restaurant {
  id: string;
  name: string;
  selected: boolean;
}

const DEFAULT_LUNCH_LIST = [
  '쉐프네한끼', '명화손만두', '나고야일식', '노브랜드버거', '고향산천',
  '오늘도 못참는 김치찜', '지짐이칼국수', '뽀소', '사월의초밥', '명동찌개마을',
  '포원', '전주콩나물국밥', '래향', '칡산에', '영사미',
  '홍이네', '고래감자탕', '옥돌현옥', '라오빠빠', '미미시레기',
  '류가네', '육육삼육', '진국시', '참터', '송파콩비지',
  '홀리차이나', '진야', '송주불냉면', '궁수락간', '길동우동',
  '남산옥', '황제짜장', '미분당', '다샤브', '우삼동'
];

const App: React.FC = () => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>(
    DEFAULT_LUNCH_LIST.map((name, index) => ({
      id: `preset-${index}`,
      name,
      selected: false,
    }))
  );
  const [inputValue, setInputValue] = useState('');
  const [selectedResult, setSelectedResult] = useState<string | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);

  const addRestaurant = () => {
    if (inputValue.trim()) {
      setRestaurants([
        ...restaurants, 
        { id: Date.now().toString(), name: inputValue.trim(), selected: true }
      ]);
      setInputValue('');
    }
  };

  const removeRestaurant = (id: string) => {
    setRestaurants(restaurants.filter(r => r.id !== id));
  };

  const toggleSelection = (id: string) => {
    setRestaurants(restaurants.map(r => 
      r.id === id ? { ...r, selected: !r.selected } : r
    ));
  };

  const activeRestaurants = useMemo(() => {
    const selected = restaurants.filter(r => r.selected);
    return selected.length > 0 ? selected : restaurants;
  }, [restaurants]);

  const pickRandom = () => {
    if (activeRestaurants.length < 2) {
      alert('최소 2개 이상의 식당이 필요합니다!');
      return;
    }
    setIsSpinning(true);
    setSelectedResult(null);
  };

  const onSpinEnd = (winner: string) => {
    setSelectedResult(winner);
    setIsSpinning(false);
  };

  const selectedCount = restaurants.filter(r => r.selected).length;
  const wheelItems = activeRestaurants.map(r => r.name);

  return (
    <div className="container mx-auto px-4 py-8 lg:py-12 max-w-6xl min-h-screen flex flex-col items-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <div className="flex justify-center mb-4">
          <div className="p-4 bg-violet-600/20 rounded-full animate-float">
            <Utensils className="w-10 h-10 lg:w-12 lg:h-12 text-violet-400" />
          </div>
        </div>
        <h1 className="text-4xl lg:text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">
          오늘 뭐 먹지?
        </h1>
        <p className="text-slate-400 text-base lg:text-lg">식당을 선택하고 START 버튼을 눌러주세요!</p>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 w-full items-start">
        {/* Left: Restaurant List & Selection (Grid Layout for many items) */}
        <div className="xl:col-span-12 glass-card p-6 flex flex-col mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
            <h3 className="text-xl font-bold flex items-center gap-3">
              <span>식당 목록</span>
              <span className="text-xs font-normal text-violet-300 bg-violet-500/10 px-3 py-1 rounded-full border border-violet-500/20">
                {selectedCount > 0 ? `${selectedCount}개 선택됨` : '전체 추첨'}
              </span>
            </h3>
            
            <div className="flex gap-2 w-full md:w-auto">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addRestaurant()}
                placeholder="새로운 식당 추가"
                className="premium-input text-sm md:w-64"
              />
              <button onClick={addRestaurant} className="premium-button py-2 px-4 whitespace-nowrap">
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar p-2">
            <AnimatePresence>
              {restaurants.map((restaurant) => (
                <motion.div
                  key={restaurant.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={() => toggleSelection(restaurant.id)}
                  className={`
                    group relative flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all duration-300
                    ${restaurant.selected 
                      ? 'bg-violet-600/30 border-violet-500 ring-1 ring-violet-500 shadow-[0_0_15px_rgba(124,58,237,0.2)]' 
                      : 'bg-white/5 border-white/5 hover:border-white/20'}
                  `}
                >
                  <div className="flex items-center gap-2 overflow-hidden">
                    <div className={`
                      flex-shrink-0 w-4 h-4 rounded-full border flex items-center justify-center transition-all
                      ${restaurant.selected ? 'bg-violet-500 border-violet-500 scale-110 shadow-[0_0_8px_rgba(124,58,237,0.4)]' : 'border-slate-600'}
                    `}>
                      {restaurant.selected && <Check className="w-2.5 h-2.5 text-white" />}
                    </div>
                    <span className={`text-sm font-medium truncate transition-colors ${restaurant.selected ? 'text-white' : 'text-slate-300'}`}>
                      {restaurant.name}
                    </span>
                  </div>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      removeRestaurant(restaurant.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-red-400 p-1 transition-all"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          {selectedCount === 0 && (
            <p className="mt-4 text-center text-slate-500 text-xs italic">
              * 선택을 하지 않으면 모든 식당이 랜덤 게임에 참여합니다.
            </p>
          )}
        </div>

        {/* Bottom/Center: Roulette & Result Area */}
        <div className="xl:col-span-12 flex flex-col xl:flex-row gap-8 items-center justify-center">
          <div className="glass-card p-10 flex flex-col items-center justify-center w-full max-w-2xl min-h-[500px]">
            <div className="mb-12">
              <RouletteWheel 
                items={wheelItems} 
                isSpinning={isSpinning} 
                onSpinEnd={onSpinEnd} 
              />
            </div>

            <button 
              onClick={pickRandom}
              disabled={isSpinning}
              className="premium-button w-full max-w-sm flex justify-center items-center gap-2 text-2xl py-5 rounded-2xl shadow-2xl"
            >
              {isSpinning ? <RotateCcw className="w-8 h-8 animate-spin" /> : <Sparkles className="w-8 h-8" />}
              {isSpinning ? 'SPINNING...' : 'START GAME'}
            </button>
          </div>

          <AnimatePresence>
            {selectedResult && (
              <motion.div
                initial={{ scale: 0.5, opacity: 0, x: 50 }}
                animate={{ scale: 1, opacity: 1, x: 0 }}
                exit={{ scale: 0.5, opacity: 0 }}
                className="glass-card p-10 text-center border-violet-500/50 bg-violet-600/10 w-full max-w-md relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-violet-500 to-transparent" />
                <p className="text-violet-400 font-bold mb-2 uppercase tracking-widest text-sm">최종 선정 식당</p>
                <h2 className="text-4xl lg:text-5xl font-black text-white mb-6 drop-shadow-[0_0_20px_rgba(255,255,255,0.3)] break-keep">
                  {selectedResult}
                </h2>
                <button 
                  onClick={() => setSelectedResult(null)}
                  className="text-slate-400 hover:text-white transition-colors underline underline-offset-4 text-sm font-medium"
                >
                  다른 메뉴도 돌려보기
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default App;
