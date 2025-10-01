import React, { useState } from 'react';
import Board from '../components/Board';
import GameInfo from '../components/GameInfo';

const TicTacToe: React.FC = () => {
  // 游戏历史记录 - 用于演示通过回调函数的组件通信
  const [history, setHistory] = useState([
    { squares: Array(9).fill(null) }
  ]);
  
  // 当前步骤
  const [currentStep, setCurrentStep] = useState(0);
  
  // 当前玩家 - 用于演示状态提升的组件通信方式
  const [xIsNext, setXIsNext] = useState(true);

  // 计算获胜者的函数
  const calculateWinner = (squares: (string | null)[]) => {
    // 所有可能的获胜组合
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // 水平
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // 垂直
      [0, 4, 8], [2, 4, 6]             // 对角线
    ];
    
    // 检查每种组合
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  // 获取当前棋盘状态
  const currentSquares = history[currentStep].squares;
  
  // 计算获胜者
  const winner = calculateWinner(currentSquares);
  
  // 确定游戏状态信息
  let status;
  if (winner) {
    status = `获胜者: ${winner}`;
  } else if (currentStep === 9) {
    status = '平局!';
  } else {
    status = `当前玩家: ${xIsNext ? 'X' : 'O'}`;
  }

  // 处理单元格点击 - 演示父子组件通信
  const handleCellClick = (row: number, col: number) => {
    // 计算点击的单元格索引
    const index = row * 3 + col;
    
    // 如果已经有获胜者或单元格已被填充，则不做任何操作
    if (winner || currentSquares[index]) {
      return;
    }

    // 复制当前棋盘状态
    const newSquares = [...currentSquares];
    
    // 根据当前玩家填充单元格
    newSquares[index] = xIsNext ? 'X' : 'O';
    
    // 更新历史记录
    const newHistory = history.slice(0, currentStep + 1);
    setHistory([...newHistory, { squares: newSquares }]);
    
    // 更新当前步骤
    setCurrentStep(newHistory.length);
    
    // 切换玩家
    setXIsNext(!xIsNext);
  };

  // 跳转到指定步骤 - 演示兄弟组件通过父组件通信
  const jumpTo = (step: number) => {
    setCurrentStep(step);
    setXIsNext(step % 2 === 0);
  };

  // 重新开始游戏
  const restartGame = () => {
    setHistory([{ squares: Array(9).fill(null) }]);
    setCurrentStep(0);
    setXIsNext(true);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">井字棋游戏</h1>
      
      <div className="flex justify-center items-start">
        {/* 棋盘组件 - 父子组件通信示例 */}
        <Board 
          squares={currentSquares} 
          onCellClick={handleCellClick} 
        />
        
        {/* 游戏信息组件 - 兄弟组件通过父组件通信示例 */}
        <GameInfo 
          status={status} 
          onRestart={restartGame}
          history={history}
          onJumpTo={jumpTo}
          currentStep={currentStep}
        />
      </div>
    </div>
  );
};

export default TicTacToe;
