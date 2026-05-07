import { assertRequiredFields } from "../../utils/assertions.js";

export class Loan {
  constructor({ id, itemId, memberId, borrowedAt, dueDate }) {
    assertRequiredFields(
      "Loan",
      { id, itemId, memberId, borrowedAt, dueDate },
      ["id", "itemId", "memberId", "borrowedAt", "dueDate"]
    );

    this.id = id;
    this.itemId = itemId;
    this.memberId = memberId;
    this.borrowedAt = borrowedAt;
    this.dueDate = dueDate;
    this.returnedAt = null;
  }

  close(returnedAt) {
    this.returnedAt = returnedAt;
  }

  get isOpen() {
    return this.returnedAt === null;
  }
}
