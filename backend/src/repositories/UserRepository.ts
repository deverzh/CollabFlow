import User from '../models/User';
import { IUser } from '../types';

export class UserRepository {
  async create(user: Partial<IUser>): Promise<IUser> {
    const newUser = new User(user);
    const savedUser = await newUser.save();
    return this.toPlainObject(savedUser);
  }

  async findById(id: string): Promise<IUser | null> {
    const user = await User.findById(id);
    return user ? this.toPlainObject(user) : null;
  }

  async findByEmail(email: string): Promise<IUser | null> {
    const user = await User.findOne({ email });
    return user ? this.toPlainObject(user) : null;
  }

  async findByUsername(username: string): Promise<IUser | null> {
    const user = await User.findOne({ username });
    return user ? this.toPlainObject(user) : null;
  }

  async update(id: string, updates: Partial<IUser>): Promise<IUser | null> {
    const user = await User.findByIdAndUpdate(id, updates, { new: true });
    return user ? this.toPlainObject(user) : null;
  }

  async delete(id: string): Promise<boolean> {
    const result = await User.findByIdAndDelete(id);
    return result !== null;
  }

  private toPlainObject(doc: any): IUser {
    return {
      id: doc._id.toString(),
      username: doc.username,
      email: doc.email,
      password: doc.password,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    };
  }
}
