# Spec: Weekend Stays

## User stories

### Story 1 - Browse stays (Priority: P1)

As a weekend traveler, I want to search and browse illustrated stay cards so that I can choose a place to inspect.

Acceptance scenarios:

1. Given the Home page, when I type a place into the search field, then only matching stays remain visible.
2. Given no stay matches the search text, when the list is shown, then the page displays `No stays found.`
3. Given a stay card, when I choose its detail link, then I go to `/listing`.

### Story 2 - Inspect a stay (Priority: P1)

As a weekend traveler, I want to read one stay's photos area, highlights, description, bedrooms, price, and rating so that I can decide whether to continue.

Acceptance scenarios:

1. Given the Listing Detail page, when I choose `Reserve`, then I go to `/booking`.
2. Given the listing summary, when I choose the favorite control, then its visual selected state changes only for the current page session.

### Story 3 - Preview booking confirmation (Priority: P1)

As a weekend traveler, I want to select a payment timing and review the stay summary so that I can understand the demo confirmation flow.

Acceptance scenarios:

1. Given the Booking Confirmation page, when I select a payment option, then only that option is selected.
2. Given a selected option, when I choose `Next`, then the page displays `Thanks! This is a demo. No payment was made.`

## Edge cases

- A Home search with no matching stay displays `No stays found.`
- Favorite changes are not saved after the page reloads.
- No image files exist, so pages show no stay photos rather than placeholders.
- Refreshing any route shows that route directly.

## Functional requirements

- FR-001: The site MUST provide `Home` at `/`, `Listing Detail` at `/listing`, and `Booking Confirmation` at `/booking`.
- FR-002: Home MUST search by the confirmed place text and show `No stays found.` when empty.
- FR-003: A stay card MUST link to `/listing`.
- FR-004: Listing Detail MUST link `Reserve` to `/booking`.
- FR-005: Favorite state MAY change visually for the current session but MUST NOT persist.
- FR-006: Booking Confirmation MUST allow one payment choice at a time.
- FR-007: `Next` MUST show only the confirmed demo message.
- FR-008: Every page MUST remain usable with keyboard navigation.

## Key entities

- Stay: place, area, dates, nightly price, rating, and favorite state.
- Reservation card: title, status, stay name, and reservation code.
- Booking choice: payment timing label and explanatory text.

## Success criteria

- SC-001: All three routes open directly and remain linked.
- SC-002: Search, favorite, payment selection, and demo confirmation interactions work.
- SC-003: The page uses only public starter component APIs and layout tokens.
- SC-004: The desktop site can be built and deployed with the existing React/Vite app.

## Clarifications

### Session 2026-12-08

- Q: Which example should the site be based on? -> A: Use the supplied Weekend Stays example. (chosen in chat)
- Q: The brief says two target screens but also says three screens in its deliverables. -> A: Follow the Weekend Stays example and plan Home, Listing Detail, and Booking Confirmation. (chosen in chat)
- Q: Which Figma design should be used? -> A: Use the Airbnb UI Kit file and Page 22 frames supplied in the latest message. (chosen in chat)
