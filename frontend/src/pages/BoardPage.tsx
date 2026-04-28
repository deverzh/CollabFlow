import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store';
import Header from '../components/Layout/Header';
import BoardView from '../components/Board/BoardView';

const BoardPage: React.FC = () => {
  const { boardId } = useParams<{ boardId: string }>();
  const { isAuthenticated, isLoading } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated && !isLoading) {
      navigate('/login');
    }
  }, [isAuthenticated, isLoading, navigate]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="p-4">
        <div className="mb-4">
          <h1 className="text-2xl font-bold text-gray-900">看板: {boardId}</h1>
        </div>
        <BoardView />
      </main>
    </div>
  );
};

export default BoardPage;
