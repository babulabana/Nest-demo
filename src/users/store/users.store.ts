import { Injectable, Scope } from "@nestjs/common";

interface User {
  id: number;
  name: string;
  age: number;
}
@Injectable(
  {scope: Scope.TRANSIENT }
)
export class UsersStore {
  private store = new Map<number, User>();
  constructor(){
    console.log(" users store Initialized");
    
  }
  addUser(user: User) {
    this.store.set(user.id, user);
  }
  getUser(id: number) {
    return this.store.get(id);
  }
  getUsers(id: number) {
    return Array.from(this.store).map((_, user) => user);
  }

  updateUser(id: number, user: User) {
    this.store.set(id, user);
  }
  deleteUser(id: number) {
    this.store.delete(id);
  }
}
