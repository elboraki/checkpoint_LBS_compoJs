export class InMemoryLoanRepository {
  constructor() {
    this.loans = new Map();
  }

  save(loan) {
    this.loans.set(loan.id, loan);
    return loan;
  }

  findOpenByItemId(itemId) {
    for (const loan of this.loans.values()) {
      if (loan.itemId === itemId && loan.isOpen) {
        return loan;
      }
    }

    return null;
  }

  findById(id) {
    return this.loans.get(id) ?? null;
  }
}
