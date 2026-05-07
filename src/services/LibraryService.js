import { Loan } from "../domain/entities/Loan.js";
import { assertRequiredMethods } from "../utils/assertions.js";

export class LibraryService {
  constructor({
    itemRepository,
    memberRepository,
    loanRepository,
    eventBus,
    dateProvider,
    loanIdGenerator,
    loanPeriodDays = 14,
  }) {
    assertRequiredMethods("itemRepository", itemRepository, ["save", "findById", "findAll"]);
    assertRequiredMethods("memberRepository", memberRepository, ["save", "findById"]);
    assertRequiredMethods("loanRepository", loanRepository, ["save", "findById", "findOpenByItemId"]);
    assertRequiredMethods("eventBus", eventBus, ["subscribe", "publish"]);
    assertRequiredMethods("dateProvider", dateProvider, ["now"]);

    this.itemRepository = itemRepository;
    this.memberRepository = memberRepository;
    this.loanRepository = loanRepository;
    this.eventBus = eventBus;
    this.dateProvider = dateProvider;
    this.loanIdGenerator = loanIdGenerator;
    this.loanPeriodDays = loanPeriodDays;
  }

  addItem(item) {
    const savedItem = this.itemRepository.save(item);
    this.eventBus.publish("item:added", savedItem);
    return savedItem;
  }

  registerMember(member) {
    const savedMember = this.memberRepository.save(member);
    this.eventBus.publish("member:registered", savedMember);
    return savedMember;
  }

  borrowItem({ itemId, memberId }) {
    const item = this.itemRepository.findById(itemId);
    const member = this.memberRepository.findById(memberId);

    if (!item) {
      throw new Error(`Unknown item: ${itemId}`);
    }

    if (!member) {
      throw new Error(`Unknown member: ${memberId}`);
    }

    if (this.loanRepository.findOpenByItemId(itemId)) {
      throw new Error(`Item ${itemId} already has an active loan`);
    }

    item.markBorrowed();
    this.itemRepository.save(item);

    const borrowedAt = this.dateProvider.now();
    const dueDate = new Date(borrowedAt);
    dueDate.setDate(dueDate.getDate() + this.loanPeriodDays);

    const loan = new Loan({
      id: this.loanIdGenerator(),
      itemId,
      memberId,
      borrowedAt,
      dueDate,
    });

    this.loanRepository.save(loan);
    this.eventBus.publish("loan:created", { loan, item, member });

    return loan;
  }

  returnItem(loanId) {
    const loan = this.loanRepository.findById(loanId);

    if (!loan || !loan.isOpen) {
      throw new Error(`No active loan found for id: ${loanId}`);
    }

    const item = this.itemRepository.findById(loan.itemId);
    const member = this.memberRepository.findById(loan.memberId);
    const returnedAt = this.dateProvider.now();

    loan.close(returnedAt);
    item.markReturned();

    this.loanRepository.save(loan);
    this.itemRepository.save(item);

    const fine = member.calculateFine({ dueDate: loan.dueDate, returnDate: returnedAt });

    this.eventBus.publish("loan:closed", { loan, item, member, fine });

    return { loan, fine };
  }

  listAvailableItems() {
    return this.itemRepository.findAll().filter((item) => item.isAvailable);
  }
}
