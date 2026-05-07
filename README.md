# Library Management System

Core Library Management System components in JavaScript using ES modules and modular design.

## Patterns Used

- Factory: `LibraryItemFactory`, `MemberFactory`
- Strategy: `RegularFineStrategy`, `PremiumFineStrategy`
- Observer: `EventBus` with domain event subscriptions
- Dependency Injection: repositories, date provider, ID generators, event bus, and fine strategies are injected

## Structure

- `src/domain/entities`: core business entities
- `src/factories`: object creation logic
- `src/strategies`: interchangeable fine-calculation behavior
- `src/observers`: event publishing and subscription
- `src/repositories`: storage abstractions with in-memory implementations
- `src/services`: application orchestration
- `src/utils`: reusable utility helpers and interface-like assertions

## Run

```bash
npm start
```

## Notes

- ES modules are enabled with `"type": "module"`.
- Interface-like abstractions are enforced with runtime method assertions.
- The service layer stays testable because all side effects are injected.
