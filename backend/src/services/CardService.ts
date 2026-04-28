import { CardRepository, ListRepository, BoardRepository } from '../repositories';
import { ICard } from '../types';

export class CardService {
  private cardRepository: CardRepository;
  private listRepository: ListRepository;
  private boardRepository: BoardRepository;

  constructor() {
    this.cardRepository = new CardRepository();
    this.listRepository = new ListRepository();
    this.boardRepository = new BoardRepository();
  }

  async createCard(
    listId: string,
    boardId: string,
    title: string,
    userId: string,
    description?: string
  ): Promise<ICard> {
    const list = await this.listRepository.findById(listId);
    if (!list) {
      throw new Error('列表不存在');
    }

    const board = await this.boardRepository.findById(boardId);
    if (!board) {
      throw new Error('看板不存在');
    }

    if (!board.members.includes(userId)) {
      throw new Error('无权访问此看板');
    }

    const cards = await this.cardRepository.findByListId(listId);
    const newOrder = cards.length;

    const card = await this.cardRepository.create({
      listId,
      boardId,
      title,
      description,
      labels: [],
      assigneeIds: [],
      order: newOrder,
    });

    await this.listRepository.addCard(listId, card.id);

    return card;
  }

  async getCardById(cardId: string, userId: string): Promise<ICard | null> {
    const card = await this.cardRepository.findById(cardId);
    if (!card) return null;

    const board = await this.boardRepository.findById(card.boardId);
    if (!board || !board.members.includes(userId)) {
      return null;
    }

    return card;
  }

  async updateCard(cardId: string, updates: Partial<ICard>): Promise<ICard> {
    return this.cardRepository.update(cardId, updates);
  }

  async moveCard(
    cardId: string,
    fromListId: string,
    toListId: string,
    newOrder: number
  ): Promise<ICard> {
    const card = await this.cardRepository.findById(cardId);
    if (!card) {
      throw new Error('卡片不存在');
    }

    const updatedCard = await this.cardRepository.update(cardId, {
      listId: toListId,
      order: newOrder,
    });

    await this.listRepository.removeCard(fromListId, cardId);
    await this.listRepository.addCardAtPosition(toListId, cardId, newOrder);

    const destCards = await this.cardRepository.findByListId(toListId);
    for (let i = 0; i < destCards.length; i++) {
      if (destCards[i].id !== cardId && destCards[i].order >= newOrder) {
        await this.cardRepository.update(destCards[i].id, { order: destCards[i].order + 1 });
      }
    }

    return updatedCard;
  }

  async getCardsByListId(listId: string): Promise<ICard[]> {
    return this.cardRepository.findByListId(listId);
  }

  async getCardsByBoardId(boardId: string): Promise<ICard[]> {
    return this.cardRepository.findByBoardId(boardId);
  }
}
