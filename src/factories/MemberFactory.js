import { Member } from "../domain/entities/Member.js";

export class MemberFactory {
  constructor({ idGenerator, fineStrategies }) {
    this.idGenerator = idGenerator;
    this.fineStrategies = fineStrategies;
  }

  create({ name, membershipType = "regular" }) {
    const fineStrategy = this.fineStrategies[membershipType];

    if (!fineStrategy) {
      throw new Error(`Unsupported membership type: ${membershipType}`);
    }

    return new Member({
      id: this.idGenerator(),
      name,
      membershipType,
      fineStrategy,
    });
  }
}
