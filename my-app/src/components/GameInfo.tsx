import React from 'react';

// 定义游戏信息组件属性
interface GameInfoProps {
  status: string;
  onRestart: () => void;
  history: { squares: (string | null)[] }[];
  onJumpTo: (step: number) => void;
  currentStep: number;
}

const GameInfo: React.FC<GameInfoProps> = ({ 
  status, 
  onRestart,
  history,
  onJumpTo,
  currentStep
}) => {
  // 生成历史记录列表
  const moves = history.map((step, move) => {
    const desc = move ? `回到第 ${move} 步` : '回到游戏开始';
    
    return (
      <li key={move}>
        <button
          className={`p-2 ${move === currentStep ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
          onClick={() => onJumpTo(move)}
        >
          {desc}
        </button>
      </li>
    );
  });

  return (
    <div className="ml-8">
      <div className="text-2xl font-bold mb-4">{status}</div>
      <button
        className="bg-red-500 text-white px-4 py-2 rounded mb-4"
        onClick={onRestart}
      >
        重新开始
      </button>
      <div>
        <h3 className="text-xl font-semibold mb-2">游戏历史</h3>
        <ul className="space-y-2">{moves}</ul>
      </div>
    </div>
  );
};

export default GameInfo;
