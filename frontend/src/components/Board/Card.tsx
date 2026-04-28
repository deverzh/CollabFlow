import React from 'react';
import { Card as CardType } from '../../types';

interface CardProps {
  card: CardType;
}

const Card: React.FC<CardProps> = ({ card }) => {
  return (
    <div>
      <h4 className="font-medium text-gray-900 text-sm">{card.title}</h4>
      {card.description && (
        <p className="text-xs text-gray-500 mt-1 line-clamp-2">{card.description}</p>
      )}
      <div className="flex items-center justify-between mt-2">
        {card.labels.length > 0 && (
          <div className="flex gap-1">
            {card.labels.slice(0, 3).map((label, index) => (
              <span
                key={index}
                className="w-3 h-3 rounded-full bg-blue-500"
              />
            ))}
            {card.labels.length > 3 && (
              <span className="text-xs text-gray-400">+{card.labels.length - 3}</span>
            )}
          </div>
        )}
        {card.dueDate && (
          <span className="text-xs text-gray-400">
            {new Date(card.dueDate).toLocaleDateString('zh-CN')}
          </span>
        )}
      </div>
    </div>
  );
};

export default Card;
