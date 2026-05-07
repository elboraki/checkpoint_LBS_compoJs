export class InMemoryMemberRepository {
  constructor() {
    this.members = new Map();
  }

  save(member) {
    this.members.set(member.id, member);
    return member;
  }

  findById(id) {
    return this.members.get(id) ?? null;
  }
}
