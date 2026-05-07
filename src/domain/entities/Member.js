import { assertRequiredFields } from "../../utils/assertions.js";

export class Member {
  constructor({ id, name, membershipType = "regular", fineStrategy }) {
    assertRequiredFields("Member", { id, name, membershipType }, ["id", "name", "membershipType"]);

    this.id = id;
    this.name = name;
    this.membershipType = membershipType;
    this.fineStrategy = fineStrategy;
  }

  calculateFine(context) {
    return this.fineStrategy.calculate(context);
  }
}
