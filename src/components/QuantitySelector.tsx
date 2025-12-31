import React from 'react';
import { Minus, Plus } from 'lucide-react';

interface QuantitySelectorProps {
  quantity: number;
  onQuantityChange: (newQuantity: number) => void;
  maxQuantity: number;
  minQuantity?: number;
}

const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  quantity,
  onQuantityChange,
  maxQuantity,
  minQuantity = 1,
}) => {
  const handleDecrement = () => {
    if (quantity > minQuantity) {
      onQuantityChange(quantity - 1);
    }
  };

  const handleIncrement = () => {
    if (quantity < maxQuantity) {
      onQuantityChange(quantity + 1);
    }
  };

  return (
    <div className="flex items-center gap-2 bg-surface p-1.5 rounded-xl border border-white/10">
      <button
        onClick={handleDecrement}
        className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 text-white flex items-center justify-center transition disabled:opacity-30 disabled:cursor-not-allowed"
        disabled={quantity <= minQuantity}
      >
        <Minus size={20} />
      </button>
      <span className="text-xl font-bold text-white w-12 text-center tabular-nums">
        {quantity}
      </span>
      <button
        onClick={handleIncrement}
        className="w-10 h-10 rounded-lg bg-yellow hover:bg-yellow-dark text-black flex items-center justify-center transition disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={quantity >= maxQuantity}
      >
        <Plus size={20} />
      </button>
    </div>
  );
};

export default QuantitySelector;
