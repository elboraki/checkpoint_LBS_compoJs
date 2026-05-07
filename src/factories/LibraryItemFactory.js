import { LibraryItem } from "../domain/entities/LibraryItem.js";

export class LibraryItemFactory {
  constructor({ idGenerator }) {
    this.idGenerator = idGenerator;
  }

  create(type, data) {
    return new LibraryItem({
      id: this.idGenerator(),
      type,
      ...data,
    });
  }
}
