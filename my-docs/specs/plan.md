# Plan

## Design system (Storybook)

### Brand

- Figma file: `Airbnb UI Kit (Community)`, Page 22 - https://www.figma.com/design/HCfFMTSNsQGTeU0w984r1B/Airbnb-UI-Kit--Community-?node-id=320-2280
- Mood words: clean, calm, contemporary.

### Token intent

- Main action: use the kit's primary action token.
- Text: use the kit's default and secondary text roles.
- Notes from the documents: spacing follows the kit's layout tokens; the pages are desktop-only at 1440 px.

### Parts

| Part | Used for | Stories / FR |
|---|---|---|
| Text | headings, body copy, prices, labels | FR-001-FR-008 |
| Link | page navigation and detail links | FR-001, FR-003, FR-004 |
| Button | search, favorite, and booking demo actions | FR-002, FR-005-FR-007 |
| Card | grouped stay, reservation, and booking summary surfaces | FR-002-FR-007 |
| Search | Home place search | FR-002 |
| Tag | stay-category labels | FR-002 |
| ContentSwitcher | selected service, area, or inspiration option | FR-002 |
| RadioButton | booking payment timing choice | FR-006 |

## Website

### Pages

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Home | Browse and search stays | Story 1, FR-001-FR-003 |
| Listing | /listing | Listing Detail | Inspect one stay and continue to booking | Story 2, FR-001, FR-004-FR-005 |
| Booking | /booking | Booking Confirmation | Preview a demo booking flow | Story 3, FR-001, FR-006-FR-007 |

### Sections and copy

#### Home (/)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Text, Link | `Weekend Stays`; `Home`; `Listing Detail`; `Booking Confirmation` |
| Hero | Text, Search, Button, ContentSwitcher | `Start Your Trip with Airbnb`; `Where`; `Search destinations`; `All`; `Homes`; `Hotels`; `Experience`; `Services`; `Search` |
| Your reservations | Text, Card | `Your reservations`; `Your reservation`; `CANCELED`; `tiny house, tiny farm`; `Reservation code: XMPQKAPZ6D` |
| Stay in Seoul | Text, ContentSwitcher, Tag, Card, Link | `Stay in Seoul`; `Hotels`; `Motel`; `Guesthouse`; `Resort`; `Groveland, California`; `Yosemite National Park`; `Oct 23 - 28`; `$289 night`; `★ 4.91`; `Jeonju, Korea`; `MOM House`; `Dec 5 - 7`; `$64 night`; `★ 4.78`; `View stay`; `No stays found.` |
| Inspiration | Text, ContentSwitcher | `Inspiration for future getaways`; `Popular`; `Arts & culture`; `Beach`; `Mountains`; `Outdoors`; `Things to do`; `Travel tips & inspiration`; `Airbnb-friendly apartments` |
| Footer | Text, Link | `© 2026 Airbnb, Inc.`; `Privacy`; `Terms`; `Your Privacy Choices` |

#### Listing Detail (/listing)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Text, Link | `Weekend Stays`; `Home`; `Listing Detail`; `Booking Confirmation` |
| Title row | Text, Button | `서면/전포역5분/최대8인/프라이빗독채/계단없음/조용한숙소/사잇길`; `공유하기`; `저장` |
| Summary | Text | `Entire home in Gangneung-si, South Korea`; `4 guests · 2 bedrooms · 2 beds · 2 bathrooms` |
| Guest favourite | Text | `Guest favourite`; `One of the most loved homes on Airbnb, according to guests`; `4.98`; `487 Reviews` |
| Highlights | Text, Card | `Top 10% of homes`; `This home is highly ranked based on ratings, reviews and reliability.`; `Near Anmok Beach`; `Anmok Beach is about an 8-min walk away, with the coast close by for a seaside outing.`; `Roomy home with a full kitchen`; `A roomy private home with a full kitchen gives your group space to cook and settle in.` |
| About this place | Text, Button | `About this place`; `This is' stay 2572 ', located on the way to Anmok Coffee Street.`; `We will try to provide a complete 'rest' for our guests.`; `Show more` |
| Where you’ll sleep | Text, Card | `Where you'll sleep`; `Bedroom 1`; `1 queen bed`; `Bedroom 2`; `1 queen bed` |
| Reservation card | Text, Button, Link | `$500`; `$440 night`; `4.99`; `337 reviews`; `CHECK-IN`; `2/6/2023`; `CHECKOUT`; `2/11/2023`; `GUESTS`; `1 guest`; `You won't be charged yet`; `Total before taxes`; `$2,400`; `Reserve`; `리스팅 신고하기` |
| Footer | Text, Link | `© 2026 Airbnb, Inc.`; `Privacy`; `Terms`; `Your Privacy Choices` |

#### Booking Confirmation (/booking)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Text, Link | `Weekend Stays`; `Home`; `Listing Detail`; `Booking Confirmation` |
| Title row | Text, Link | `Confirm and pay`; `Back to listing` |
| Step 1 | Text, RadioButton, Button | `1. Choose when to pay`; `Pay £340.91 now`; `Pay £0 now`; `£340.91 charged on 13 Jan 2027. No extra fees. More info`; `Pay in 3 payments with Klarna`; `3 payments of £113.63 each (0% APR). 18+, T&C apply, Credit subject to status. More info`; `Next` |
| Steps 2 and 3 | Text, Card | `2. Add a payment method`; `3. Review your reservation` |
| Summary card | Text, Card | `STAY 2572`; `4.98 (487)`; `Guest favourite`; `Free cancellation`; `Cancel before 21 January for a full refund.`; `Dates`; `22-24 Jan 2027`; `Guests`; `1 adult`; `Price details`; `2 nights x £170.46`; `£340.91`; `Total` |
| Notice | Text, Card | `Rare find! This place is usually booked` |
| Footer | Text, Link | `© 2026 Airbnb, Inc.`; `Privacy`; `Terms`; `Your Privacy Choices` |

### Data and actions

- Home search: filters the two confirmed stay cards by place text. Empty result: `No stays found.`
- Home favorite: toggles the selected state for the current page session only.
- Home stay detail link: opens `/listing`.
- Listing favorite: toggles for the current page session only.
- Listing `Reserve`: opens `/booking`.
- Booking payment options: only one may be selected.
- Booking `Next`: displays `Thanks! This is a demo. No payment was made.`
