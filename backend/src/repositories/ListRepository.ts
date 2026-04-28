import List from '../models/List';
import { IList } from '../types';

export class ListRepository {
  async create(list: Partial<IList>): Promise<IList> {
    const newList = new List(list);
    return newList.save();
  }

  async findById(id: string): Promise<IList | null> {
    return List.findById(id).lean();
  }

  async findByBoardId(boardId: string): Promise<IList[]> {
    return List.find({ boardId }).sort({ order: 1 }).lean();
  }

  async update(id: string, updates: Partial<IList>): Promise<IList | null> {
    return List.findByIdAndUpdate(id, updates, { new: true }).lean();
  }

  async addCard(listId: string, cardId: string): Promise<IList | null> {
    return List.findByIdAndUpdate(
      listId,
      { $push: { cardIds: cardId } },
      { new: true }
    ).lean();
  }

  async addCardAtPosition(listId: string, cardId: string, position: number): Promise<IList | null> {
    const list = await List.findById(listId);
    if (!list) return null;

    const newCardIds = [...list.cardIds.filter(id => id !== cardId)];
    newCardIds.splice(position, 0, cardId);

    return List.findByIdAndUpdate(
      listId,
      { cardIds: newCardIds },
      { new: true }
    ).lean();
  }

  async removeCard(listId: string, cardId: string): Promise<IList | null> {
    return List.findByIdAndUpdate(
      listId,
      { $pull: { cardIds: cardId } },
      { new: true }
    ).lean();
  }

  async updateOrder(listId: string, order: number): Promise<IList | null> {
    return List.findByIdAndUpdate(
      listId,
      { order },
      { new: true }
    ).lean();
  }

  async delete(id: string): Promise<boolean> {
    const result = await List.findByIdAndDelete(id);
    return result !== null;
  }
}
