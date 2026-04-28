import React from 'react';
import { List as ListType } from '../../types';

interface ListProps {
  list: ListType;
}

const List: React.FC<ListProps> = ({ list }) => {
  return (
    <div className="mb-2">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-800 text-sm">{list.name}</h3>
        <button className="text-gray-400 hover:text-gray-600 p-1">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default List;
