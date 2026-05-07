export class RegularFineStrategy {
  calculate({ dueDate, returnDate }) {
    const lateDays = this.#getLateDays(dueDate, returnDate);
    return lateDays * 1;
  }

  #getLateDays(dueDate, returnDate) {
    const diff = returnDate.getTime() - dueDate.getTime();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  }
}

export class PremiumFineStrategy {
  calculate({ dueDate, returnDate }) {
    const lateDays = this.#getLateDays(dueDate, returnDate);
    return lateDays * 0.5;
  }

  #getLateDays(dueDate, returnDate) {
    const diff = returnDate.getTime() - dueDate.getTime();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  }
}
