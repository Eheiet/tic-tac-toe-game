import React from 'react';

// 定义单元格点击事件类型
type CellClickHandler = (row: number, col: number) => void;

// 定义棋盘组件属性
interface BoardProps {
  squares: (string | null)[];
  onCellClick: CellClickHandler;
}

const Board: React.FC<BoardProps> = ({ squares, onCellClick }) => {
  // 渲染每个单元格
  const renderSquare = (i: number) => {
    // 计算行列位置
    const row = Math.floor(i / 3);
    const col = i % 3;
    
    return (
      <button
        className="w-20 h-20 text-4xl font-bold border-2 border-gray-800 hover:bg-gray-100 transition-colors"
        onClick={() => onCellClick(row, col)}
      >
        {squares[i]}
      </button>
    );
  };

  return (
    <div className="flex flex-col items-center gap-1">
      {/* 第一行 */}
      <div className="flex gap-1">
        {renderSquare(0)}
        {renderSquare(1)}
        {renderSquare(2)}
      </div>
      {/* 第二行 */}
      <div className="flex gap-1">
        {renderSquare(3)}
        {renderSquare(4)}
        {renderSquare(5)}
      </div>
      {/* 第三行 */}
      <div className="flex gap-1">
        {renderSquare(6)}
        {renderSquare(7)}
        {renderSquare(8)}
      </div>
    </div>
  );
};

export default Board;
