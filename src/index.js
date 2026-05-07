import { LibraryItemFactory } from "./factories/LibraryItemFactory.js";
import { MemberFactory } from "./factories/MemberFactory.js";
import { EventBus } from "./observers/EventBus.js";
import { InMemoryItemRepository } from "./repositories/InMemoryItemRepository.js";
import { InMemoryLoanRepository } from "./repositories/InMemoryLoanRepository.js";
import { InMemoryMemberRepository } from "./repositories/InMemoryMemberRepository.js";
import { LibraryService } from "./services/LibraryService.js";
import { PremiumFineStrategy, RegularFineStrategy } from "./strategies/FineStrategy.js";
import { createIdGenerator } from "./utils/idGenerator.js";

const eventBus = new EventBus();

eventBus.subscribe("item:added", (item) => {
  console.log(`[event] item added: ${item.title}`);
});

eventBus.subscribe("loan:closed", ({ loan, fine }) => {
  console.log(`[event] loan closed: ${loan.id}, fine: $${fine}`);
});

const itemFactory = new LibraryItemFactory({ idGenerator: createIdGenerator("book") });
const memberFactory = new MemberFactory({
  idGenerator: createIdGenerator("member"),
  fineStrategies: {
    regular: new RegularFineStrategy(),
    premium: new PremiumFineStrategy(),
  },
});

const timeline = [new Date("2026-05-01T10:00:00.000Z"), new Date("2026-05-18T10:00:00.000Z")];
const demoDateProvider = {
  now() {
    return timeline.shift() ?? new Date("2026-05-18T10:00:00.000Z");
  },
};

const libraryService = new LibraryService({
  itemRepository: new InMemoryItemRepository(),
  memberRepository: new InMemoryMemberRepository(),
  loanRepository: new InMemoryLoanRepository(),
  eventBus,
  dateProvider: demoDateProvider,
  loanIdGenerator: createIdGenerator("loan"),
});

const cleanCode = itemFactory.create("book", {
  title: "Clean Code",
  author: "Robert C. Martin",
  publicationYear: 2008,
});

const member = memberFactory.create({
  name: "Amina",
  membershipType: "premium",
});

libraryService.addItem(cleanCode);
libraryService.registerMember(member);

const loan = libraryService.borrowItem({ itemId: cleanCode.id, memberId: member.id });

const result = libraryService.returnItem(loan.id);

console.log("Available items:", libraryService.listAvailableItems().map((item) => item.title));
console.log("Return summary:", result);
