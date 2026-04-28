import React from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { useBoardStore, useAuthStore } from '../../store';
import { useWebSocket } from '../../hooks/useWebSocket';
import { List as ListType, Card as CardType } from '../../types';
import List from './List';
import Card from './Card';

interface BoardViewProps {
  boardId: string;
}

const BoardView: React.FC<BoardViewProps> = ({ boardId }) => {
  const { board, lists, cards, setLoading, setError, moveCard } = useBoardStore();
  const { token, user } = useAuthStore();
  const { isConnected, joinBoard, leaveBoard, emitCardMoved } = useWebSocket(token || '');

  React.useEffect(() => {
    if (isConnected && token) {
      joinBoard(boardId);
    }
    return () => {
      leaveBoard(boardId);
    };
  }, [isConnected, token, boardId]);

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    const { source, destination, draggableId } = result;

    if (source.droppableId === destination.droppableId && source.index === destination.index) {
      return;
    }

    const sourceListId = source.droppableId;
    const destListId = destination.droppableId;
    const cardId = draggableId;
    const newOrder = destination.index;

    const card = cards.find((c) => c.id === cardId);
    if (!card) return;

    const originalState = {
      cards: [...cards],
      lists: lists.map((l) => ({ ...l, cardIds: [...l.cardIds] })),
    };

    moveCard(cardId, sourceListId, destListId, newOrder);

    emitCardMoved({
      cardId,
      fromListId: sourceListId,
      toListId: destListId,
      newOrder,
      boardId,
    }, (success) => {
      if (!success) {
        setError('移动卡片失败，已回滚');
      }
    });
  };

  const getCardsByList = (listId: string): CardType[] => {
    const list = lists.find((l) => l.id === listId);
    if (!list) return [];
    return list.cardIds.map((id) => cards.find((c) => c.id === id)).filter(Boolean) as CardType[];
  };

  if (!board) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">加载中...</div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-x-auto p-4">
      <div className="flex items-center mb-4">
        <h1 className="text-2xl font-bold text-gray-800">{board.name}</h1>
        {board.description && (
          <p className="ml-4 text-gray-600">{board.description}</p>
        )}
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="flex gap-4 overflow-x-auto pb-4">
          {lists
            .sort((a, b) => a.order - b.order)
            .map((list) => (
              <Droppable key={list.id} droppableId={list.id}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`min-w-72 max-w-72 bg-gray-100 rounded-lg p-3 ${
                      snapshot.isDraggingOver ? 'bg-gray-200' : ''
                    }`}
                  >
                    <List list={list} />
                    <div className="space-y-2 mt-2">
                      {getCardsByList(list.id).map((card, index) => (
                        <Draggable key={card.id} draggableId={card.id} index={index}>
                          {(dragProvided, dragSnapshot) => (
                            <div
                              ref={dragProvided.innerRef}
                              {...dragProvided.draggableProps}
                              {...dragProvided.dragHandleProps}
                              className={`bg-white rounded-md p-3 shadow-sm border border-gray-200 cursor-grab active:cursor-grabbing ${
                                dragSnapshot.isDragging ? 'shadow-lg rotate-2' : ''
                              }`}
                            >
                              <Card card={card} />
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  </div>
                )}
              </Droppable>
            ))}
          <div className="min-w-72 h-12 bg-gray-200 rounded-lg flex items-center justify-center text-gray-600 cursor-pointer hover:bg-gray-300 transition-colors">
            + 添加列表
          </div>
        </div>
      </DragDropContext>
    </div>
  );
};

export default BoardView;
