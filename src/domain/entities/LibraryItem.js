import { assertRequiredFields } from "../../utils/assertions.js";

export class LibraryItem {
  constructor({ id, title, type, author, publicationYear }) {
    assertRequiredFields("LibraryItem", { id, title, type }, ["id", "title", "type"]);

    this.id = id;
    this.title = title;
    this.type = type;
    this.author = author ?? "Unknown";
    this.publicationYear = publicationYear ?? null;
    this.isAvailable = true;
  }

  markBorrowed() {
    if (!this.isAvailable) {
      throw new Error(`Item ${this.id} is already borrowed`);
    }

    this.isAvailable = false;
  }

  markReturned() {
    this.isAvailable = true;
  }
}
