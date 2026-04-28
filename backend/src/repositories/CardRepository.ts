import Card from '../models/Card';
import { ICard } from '../types';

export class CardRepository {
  async create(card: Partial<ICard>): Promise<ICard> {
    const newCard = new Card(card);
    return newCard.save();
  }

  async findById(id: string): Promise<ICard | null> {
    return Card.findById(id).lean();
  }

  async findByListId(listId: string): Promise<ICard[]> {
    return Card.find({ listId }).sort({ order: 1 }).lean();
  }

  async findByBoardId(boardId: string): Promise<ICard[]> {
    return Card.find({ boardId }).lean();
  }

  async update(id: string, updates: Partial<ICard>): Promise<ICard> {
    return Card.findByIdAndUpdate(id, updates, { new: true }).lean() as Promise<ICard>;
  }

  async updateOrder(cardId: string, order: number): Promise<ICard | null> {
    return Card.findByIdAndUpdate(
      cardId,
      { order },
      { new: true }
    ).lean();
  }

  async updateListId(cardId: string, listId: string, order: number): Promise<ICard | null> {
    return Card.findByIdAndUpdate(
      cardId,
      { listId, order },
      { new: true }
    ).lean();
  }

  async addLabel(cardId: string, label: string): Promise<ICard | null> {
    return Card.findByIdAndUpdate(
      cardId,
      { $addToSet: { labels: label } },
      { new: true }
    ).lean();
  }

  async removeLabel(cardId: string, label: string): Promise<ICard | null> {
    return Card.findByIdAndUpdate(
      cardId,
      { $pull: { labels: label } },
      { new: true }
    ).lean();
  }

  async addAssignee(cardId: string, userId: string): Promise<ICard | null> {
    return Card.findByIdAndUpdate(
      cardId,
      { $addToSet: { assigneeIds: userId } },
      { new: true }
    ).lean();
  }

  async removeAssignee(cardId: string, userId: string): Promise<ICard | null> {
    return Card.findByIdAndUpdate(
      cardId,
      { $pull: { assigneeIds: userId } },
      { new: true }
    ).lean();
  }

  async delete(id: string): Promise<boolean> {
    const result = await Card.findByIdAndDelete(id);
    return result !== null;
  }

  async deleteByListId(listId: string): Promise<number> {
    const result = await Card.deleteMany({ listId });
    return result.deletedCount;
  }

  async deleteByBoardId(boardId: string): Promise<number> {
    const result = await Card.deleteMany({ boardId });
    return result.deletedCount;
  }
}
