---
kind: page
site: WeekendStays
revision: 3
status: approved
source_ref: https://www.figma.com/design/HCfFMTSNsQGTeU0w984r1B/Airbnb-UI-Kit--Community-?node-id=320-2744; https://www.figma.com/design/HCfFMTSNsQGTeU0w984r1B/Airbnb-UI-Kit--Community-?node-id=320-3059; https://www.figma.com/design/HCfFMTSNsQGTeU0w984r1B/Airbnb-UI-Kit--Community-?node-id=320-3511; user-supplied PNG assets for Hero, Listing gallery and bedrooms
facts_complete: true
open_questions: 0
---

# Weekend Stays - exact-fidelity assembly plan revision 3

## Exact-fidelity contract

Revision 3 replaces the current simplified composition. Vercel is not complete until the rendered 1440 px pages reproduce the supplied Figma frames, including all visible copy, image crops, card counts, icons, spacing, typography, surfaces, shadows, hover/focus/selected behavior, horizontal scrolling and footer content.

The following rules apply:

- Use the eight supplied source PNGs at their original resolution. Do not crop them from the downscaled full-page reference screenshots.
- Use the Figma MCP local asset server for any remaining vector or image layers that are not among the supplied PNGs.
- Preserve the frame-specific dimensions and positions recorded below. Use existing layout tokens where values map exactly; record and obtain approval for any missing exact token before substituting a nearby value.
- Do not use the current simplified two-card Home layout, empty image regions, single reservation, shortened footer or one-column Booking layout.
- Treat the attached Markdown example files as format examples only. Their copy, counts and test-file Figma links are not implementation sources.
- Do not claim completion from a passing build. Compare fresh 1440 px browser screenshots against fresh Figma frame screenshots and record remaining differences.

### Supplied image mapping

| Source PNG | Project asset name | Intended use | Source size |
|---|---|---|---|
| `Start Your Trip with Airbnb.png` | `hero-beach-house` | Home hero background | 1440 x 680 |
| `Container.png` | `listing-main-room` | Listing gallery main image and Booking summary thumbnail | 1280 x 1280 |
| `Button - 서면/전포역5분/최대8인/프라이빗독채/계단없음/조용한숙소/사잇길 이미지 2.png` | `listing-photo-2` | Listing gallery upper middle | supplied original |
| `Button - 서면/전포역5분/최대8인/프라이빗독채/계단없음/조용한숙소/사잇길 이미지 3.png` | `listing-photo-3` | Listing gallery lower middle | supplied original |
| `Button - 서면/전포역5분/최대8인/프라이빗독채/계단없음/조용한숙소/사잇길 이미지 5.png` | `listing-photo-4` | Listing gallery upper right | supplied original |
| `Image.png` | `listing-photo-5` | Listing gallery lower right | 622 x 568 |
| `Image (Bedroom1, 1 Queen sized bed).png` | `bedroom-1` | Bedroom card 1 | 638 x 425 |
| `Image (Bedroom 2).png` | `bedroom-2` | Bedroom card 2 | 638 x 425 |

### Verified frame geometry

| Page | Figma node | Frame | Required structure |
|---|---|---|---|
| Home | `320:2744` | 1440 x 3367 | Navigation 1440 x 80; Hero 1440 x 680; four reservation cards; twelve stay cards in three rows of four; Inspiration; three-column footer |
| Listing | `320:3059` | 1440 x 3601 | Navigation; title and actions; 1280 x 567.303 gallery; 653 px information column; 372.328 px reservation card; Inspiration; footer |
| Booking | `320:3511` | 1440 x 2234 | Navigation 1440 x 80; centered 1010 x 747 booking section with a 540 px left column and 390 px right column; Inspiration; footer |

The Figma motion query returned no node-level animation data for any of the three frames. Visual effects such as image cropping, rounded corners, borders and shadows still must match the rendered frames.

## Inputs

- Requested site: the supplied `Weekend Stays` example, built from the kit's unchanged starter components.
- Home source: Figma node `320:2744`, frame `Home`, `1440 x 3367`.
- Listing Detail source: Figma node `320:3059`, frame `Detail`, `1440 x 3601`.
- Booking Confirmation source: Figma node `320:3511`, frame `Booking`, `1440 x 2234`.
- The current source is the Airbnb UI Kit file explicitly selected in the student's latest message.
- The assignment summary says "TWO screens" but its deliverables and the supplied example use three connected screens. This plan follows the supplied example: Home, Listing Detail, Booking Confirmation.
- The Figma file is view-only but readable. Its Home, Listing, and Booking comparison images were saved through Figma MCP into `my-website/figma/`.
- No page images exist in `my-assets/images`; the plan intentionally uses no image items.

```page-spec
{
  "title": "Weekend Stays",
  "locale": "en",
  "catalog": {
    "Text": {
      "codeHash": "6a4988876058e71f062874b336212e9d0be9833fcec2949a77409f5818013fd7",
      "cssHash": "3324044cee78fc329d9cb2df9e9a6eeb153eef8c25f168a79ff797f875a43b5d",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "fe396ba85aabd264a03baeff96355d18342b54d94637bf902602e169d06ac77b"
    },
    "Link": {
      "codeHash": "9f173f62eeda46e00879a04169e253ca60ed733bdb9a40abd07a84319c6b7206",
      "cssHash": "b366b4d82603603d34e33c7733be2185ef0f163c1b6da7f22616a14a7a9b48bc",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "fe396ba85aabd264a03baeff96355d18342b54d94637bf902602e169d06ac77b"
    },
    "Button": {
      "codeHash": "c08f05ffb88e39fd5c8a4dc662abe12a530c0549c793f12aa23e825629c0d26a",
      "cssHash": "d0b00eb69004d8d44e1e4a9e4163b675aa6320c5791a55b4deb8b10556cdf233",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "fe396ba85aabd264a03baeff96355d18342b54d94637bf902602e169d06ac77b"
    },
    "Card": {
      "codeHash": "b6afb317afa6409944b9d912c0c8bd012619c0225ba66d04d2605593e1223676",
      "cssHash": "4622b6439ee7ace70d3b7e59094db2302975d8bf1de951f810a8c22feabf1c36",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "fe396ba85aabd264a03baeff96355d18342b54d94637bf902602e169d06ac77b"
    },
    "Search": {
      "codeHash": "3585ebc4d94cf7b76f9482c4572b3b841e078b7f97db9d48947d18b17240eb39",
      "cssHash": "5310513f302f1713ef92aef04c8ca68982d09bd07d96bf9a38725cf8ec05da77",
      "dependencyHash": "0778067baa81a2b6b636b15bcb6f7db028bd535a783ef1ededc6fbf5c9485e3a",
      "tokensHash": "fe396ba85aabd264a03baeff96355d18342b54d94637bf902602e169d06ac77b"
    },
    "Tag": {
      "codeHash": "6942312f4c3e594dccfb359cd3a1a35588dcb9cd3817995dc4db473ba9b3a74b",
      "cssHash": "a409b276e70a6b728991eadcc194764fd530b1abfbb1002bad4971885d816292",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "fe396ba85aabd264a03baeff96355d18342b54d94637bf902602e169d06ac77b"
    },
    "ContentSwitcher": {
      "codeHash": "41705509cd468a7fa0deb72d7fb7e96b207faefad3ed3b75af47203588a6be89",
      "cssHash": "af2f361d71149a8cce3c381ae42e4571194ce4aa550682d094522398793a775c",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "fe396ba85aabd264a03baeff96355d18342b54d94637bf902602e169d06ac77b"
    },
    "Tile": {
      "codeHash": "e24b336b4990f4656b9fedfa1383c65fbcc844a9fb4b6c9576c814876150ec51",
      "cssHash": "8f1cc36dcd38fcae79b9245961b46325495f46df43e1f0fd7792fb79f8e33140",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "fe396ba85aabd264a03baeff96355d18342b54d94637bf902602e169d06ac77b"
    },
    "RadioButton": {
      "codeHash": "ee5ee3f7c7df2dc195275c28ed8dd3362d881e0b747ef648a32e658f8560b53b",
      "cssHash": "c90a941dc80141a4087e87014e83aff99869ce726e870b0f5cd5592cbdff3fec",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "fe396ba85aabd264a03baeff96355d18342b54d94637bf902602e169d06ac77b"
    },
    "Notification": {
      "codeHash": "607644b9d1d8046a98bd09bbd1c84fc499a8c8519470466b7c6758b6bab07c81",
      "cssHash": "233165b0121b7565ac55180ff6f1b30207a97b75fd12d422f158ff9c34c480ff",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "fe396ba85aabd264a03baeff96355d18342b54d94637bf902602e169d06ac77b"
    }
  },
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "title": "Home",
      "evidence": "Figma Home frame node 320:2744, 1440 x 3367, plus the supplied example Home specification. Search, card path, and demo favorite behavior are explicitly defined there.",
      "responsive": "Desktop only at the supplied 1440 px frame width; no tablet or mobile layout is defined.",
      "sections": [
        {
          "id": "header",
          "items": [
            {"id": "brand", "component": "Text", "props": {"variant": "title"}, "children": ["Weekend Stays"], "states": ["default"]},
            {"id": "home-link", "component": "Link", "props": {"href": "/"}, "children": ["Home"], "states": ["default"]},
            {"id": "listing-link", "component": "Link", "props": {"href": "/listing"}, "children": ["Listing Detail"], "states": ["default"]},
            {"id": "booking-link", "component": "Link", "props": {"href": "/booking"}, "children": ["Booking Confirmation"], "states": ["default"]}
          ]
        },
        {
          "id": "hero",
          "items": [
            {"id": "hero-title", "component": "Text", "props": {"as": "h1", "variant": "title"}, "children": ["Start Your Trip with Airbnb"], "states": ["default"]},
            {
              "id": "service-switcher",
              "component": "ContentSwitcher",
              "props": {
                "label": "Choose a service",
                "defaultValue": "all",
                "items": [
                  {"id": "all", "label": "All"},
                  {"id": "homes", "label": "Homes"},
                  {"id": "hotels", "label": "Hotels"},
                  {"id": "experience", "label": "Experience"},
                  {"id": "services", "label": "Services"}
                ]
              },
              "states": ["default", "selected"]
            },
            {
              "id": "stay-search",
              "component": "Search",
              "props": {"label": "Where", "placeholder": "Search destinations"},
              "bindings": {
                "value": {"name": "searchQuery", "purpose": "Current typed place filter from the approved Home behavior."},
                "onChange": {"name": "handleSearchChange", "purpose": "Updates the visible Groveland and Jeonju stay cards."}
              },
              "states": ["default", "focus"]
            },
            {
              "id": "search-button",
              "component": "Button",
              "props": {"variant": "primary", "size": "m"},
              "bindings": {"onClick": {"name": "handleSearchClick", "purpose": "Reports the current search state; filtering also updates while typing."}},
              "children": ["Search"],
              "states": ["default", "hover", "active", "focus", "disabled"]
            }
          ]
        },
        {
          "id": "reservations",
          "items": [
            {"id": "reservations-title", "component": "Text", "props": {"as": "h2", "variant": "title"}, "children": ["Your reservations"], "states": ["default"]},
            {
              "id": "reservation-card",
              "component": "Card",
              "props": {},
              "children": [
                {"id": "reservation-kicker", "component": "Text", "props": {"tone": "secondary", "variant": "body-sm"}, "children": ["Your reservation"], "states": ["default"]},
                {"id": "reservation-status", "component": "Text", "props": {"variant": "body"}, "children": ["CANCELED"], "states": ["default"]},
                {"id": "reservation-name", "component": "Text", "props": {"variant": "body"}, "children": ["tiny house, tiny farm"], "states": ["default"]},
                {"id": "reservation-code", "component": "Text", "props": {"tone": "secondary", "variant": "body-sm"}, "children": ["Reservation code: XMPQKAPZ6D"], "states": ["default"]}
              ],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "stays",
          "items": [
            {"id": "stays-title", "component": "Text", "props": {"as": "h2", "variant": "title"}, "children": ["Stay in Seoul"], "states": ["default"]},
            {"id": "stay-chip-hotels", "component": "Tag", "props": {"tone": "info"}, "children": ["Hotels"], "states": ["default"]},
            {"id": "stay-chip-motel", "component": "Tag", "props": {"tone": "neutral"}, "children": ["Motel"], "states": ["default"]},
            {"id": "stay-chip-guesthouse", "component": "Tag", "props": {"tone": "neutral"}, "children": ["Guesthouse"], "states": ["default"]},
            {"id": "stay-chip-resort", "component": "Tag", "props": {"tone": "neutral"}, "children": ["Resort"], "states": ["default"]},
            {
              "id": "groveland-card",
              "component": "Tile",
              "props": {"variant": "base"},
              "bindings": {"hidden": {"name": "hideGroveland", "purpose": "Hides the card when the typed place does not match Groveland."}},
              "children": [
                {"id": "groveland-place", "component": "Text", "props": {"variant": "body"}, "children": ["Groveland, California"], "states": ["default"]},
                {"id": "groveland-area", "component": "Text", "props": {"tone": "secondary", "variant": "body-sm"}, "children": ["Yosemite National Park"], "states": ["default"]},
                {"id": "groveland-dates-price", "component": "Text", "props": {"variant": "body-sm"}, "children": ["Oct 23 - 28 · $289 night"], "states": ["default"]},
                {"id": "groveland-rating", "component": "Text", "props": {"variant": "body-sm"}, "children": ["★ 4.91"], "states": ["default"]},
                {"id": "groveland-favorite", "component": "Button", "props": {"variant": "tertiary", "size": "s", "aria-label": "Favorite Groveland"}, "bindings": {"onClick": {"name": "toggleGrovelandFavorite", "purpose": "Toggles the transient favorite state."}, "aria-pressed": {"name": "grovelandFavorite", "purpose": "Current session-only favorite state."}}, "children": ["♡ Save"], "states": ["default", "hover", "active", "focus"]},
                {"id": "groveland-detail-link", "component": "Link", "props": {"href": "/listing"}, "children": ["View stay"], "states": ["default", "hover", "focus"]}
              ],
              "states": ["default"]
            },
            {
              "id": "jeonju-card",
              "component": "Tile",
              "props": {"variant": "base"},
              "bindings": {"hidden": {"name": "hideJeonju", "purpose": "Hides the card when the typed place does not match Jeonju."}},
              "children": [
                {"id": "jeonju-place", "component": "Text", "props": {"variant": "body"}, "children": ["Jeonju, Korea"], "states": ["default"]},
                {"id": "jeonju-area", "component": "Text", "props": {"tone": "secondary", "variant": "body-sm"}, "children": ["MOM House"], "states": ["default"]},
                {"id": "jeonju-dates-price", "component": "Text", "props": {"variant": "body-sm"}, "children": ["Dec 5 - 7 · $64 night"], "states": ["default"]},
                {"id": "jeonju-rating", "component": "Text", "props": {"variant": "body-sm"}, "children": ["★ 4.78"], "states": ["default"]},
                {"id": "jeonju-favorite", "component": "Button", "props": {"variant": "tertiary", "size": "s", "aria-label": "Favorite Jeonju"}, "bindings": {"onClick": {"name": "toggleJeonjuFavorite", "purpose": "Toggles the transient favorite state."}, "aria-pressed": {"name": "jeonjuFavorite", "purpose": "Current session-only favorite state."}}, "children": ["♡ Save"], "states": ["default", "hover", "active", "focus"]},
                {"id": "jeonju-detail-link", "component": "Link", "props": {"href": "/listing"}, "children": ["View stay"], "states": ["default", "hover", "focus"]}
              ],
              "states": ["default"]
            },
            {
              "id": "search-status",
              "component": "Text",
              "props": {"variant": "body", "tone": "secondary"},
              "bindings": {"children": {"name": "searchStatus", "purpose": "Shows the exact empty-result copy when no stay matches."}},
              "states": ["default"]
            }
          ]
        },
        {
          "id": "inspiration",
          "items": [
            {"id": "inspiration-title", "component": "Text", "props": {"as": "h2", "variant": "title"}, "children": ["Inspiration for future getaways"], "states": ["default"]},
            {
              "id": "inspiration-tabs",
              "component": "ContentSwitcher",
              "props": {
                "label": "Inspiration category",
                "defaultValue": "popular",
                "items": [
                  {"id": "popular", "label": "Popular"},
                  {"id": "arts-culture", "label": "Arts & culture"},
                  {"id": "beach", "label": "Beach"},
                  {"id": "mountains", "label": "Mountains"},
                  {"id": "outdoors", "label": "Outdoors"},
                  {"id": "things", "label": "Things to do"},
                  {"id": "travel-tips", "label": "Travel tips & inspiration"},
                  {"id": "apartments", "label": "Airbnb-friendly apartments"}
                ]
              },
              "states": ["default", "selected"]
            }
          ]
        },
        {
          "id": "footer",
          "items": [
            {"id": "copyright", "component": "Text", "props": {"tone": "secondary", "variant": "body-sm"}, "children": ["© 2026 Airbnb, Inc."], "states": ["default"]},
            {"id": "footer-home", "component": "Link", "props": {"href": "/", "size": "sm"}, "children": ["Home"], "states": ["default", "hover", "focus"]},
            {"id": "footer-listing", "component": "Link", "props": {"href": "/listing", "size": "sm"}, "children": ["Listing Detail"], "states": ["default", "hover", "focus"]},
            {"id": "footer-booking", "component": "Link", "props": {"href": "/booking", "size": "sm"}, "children": ["Booking Confirmation"], "states": ["default", "hover", "focus"]}
          ]
        }
      ],
      "layout": {
        "root": {
          "display": "grid",
          "gap": "calc(var(--spacing) * 10)",
          "padding-block": "calc(var(--spacing) * 10)",
          "padding-inline": "calc(var(--spacing) * 12)",
          "max-width": "100%",
          "margin-inline": "auto"
        },
        "header": {
          "display": "flex",
          "align-items": "center",
          "justify-content": "space-between",
          "gap": "calc(var(--spacing) * 4)",
          "flex-wrap": "wrap"
        },
        "hero": {
          "display": "grid",
          "gap": "calc(var(--spacing) * 4)",
          "padding-block": "calc(var(--spacing) * 8)"
        },
        "stays": {
          "display": "grid",
          "grid-template-columns": "repeat(2, minmax(0, 1fr))",
          "gap": "calc(var(--spacing) * 6)"
        },
        "reservations": {
          "display": "grid",
          "gap": "calc(var(--spacing) * 4)"
        },
        "inspiration": {
          "display": "grid",
          "gap": "calc(var(--spacing) * 4)"
        },
        "footer": {
          "display": "flex",
          "align-items": "center",
          "gap": "calc(var(--spacing) * 4)",
          "flex-wrap": "wrap"
        }
      },
      "media": []
    },
    {
      "name": "Listing",
      "path": "/listing",
      "title": "Listing Detail",
      "evidence": "Figma Detail frame node 320:3059, 1440 x 3601, plus the supplied Listing Detail example specification. The view, transient favorite, and Reserve-to-booking behavior are explicitly defined there.",
      "responsive": "Desktop only at the supplied 1440 px frame width; no tablet or mobile layout is defined.",
      "sections": [
        {
          "id": "header",
          "items": [
            {"id": "brand", "component": "Text", "props": {"variant": "title"}, "children": ["Weekend Stays"], "states": ["default"]},
            {"id": "home-link", "component": "Link", "props": {"href": "/"}, "children": ["Home"], "states": ["default"]},
            {"id": "listing-link", "component": "Link", "props": {"href": "/listing"}, "children": ["Listing Detail"], "states": ["default"]},
            {"id": "booking-link", "component": "Link", "props": {"href": "/booking"}, "children": ["Booking Confirmation"], "states": ["default"]}
          ]
        },
        {
          "id": "title-row",
          "items": [
            {"id": "listing-title", "component": "Text", "props": {"as": "h1", "variant": "title"}, "children": ["서면/전포역5분/최대8인/프라이빗독채/계단없음/조용한숙소/사잇길"], "states": ["default"]},
            {"id": "save-button", "component": "Button", "props": {"variant": "tertiary", "size": "m"}, "bindings": {"onClick": {"name": "toggleFavorite", "purpose": "Toggles the transient favorite state."}, "aria-pressed": {"name": "favorite", "purpose": "Current session-only favorite state."}}, "children": ["♡ Save"], "states": ["default", "hover", "active", "focus"]}
          ]
        },
        {
          "id": "summary",
          "items": [
            {"id": "summary-home", "component": "Text", "props": {"as": "h2", "variant": "title"}, "children": ["Entire home in Gangneung-si, South Korea"], "states": ["default"]},
            {"id": "summary-facts", "component": "Text", "props": {"variant": "body", "tone": "secondary"}, "children": ["4 guests · 2 bedrooms · 2 beds · 2 bathrooms"], "states": ["default"]}
          ]
        },
        {
          "id": "highlights",
          "items": [
            {"id": "highlights-title", "component": "Text", "props": {"as": "h2", "variant": "title"}, "children": ["Highlights"], "states": ["default"]},
            {
              "id": "highlight-rank",
              "component": "Card",
              "props": {},
              "children": [
                {"id": "rank-title", "component": "Text", "props": {"variant": "body"}, "children": ["Top 10% of homes"], "states": ["default"]},
                {"id": "rank-copy", "component": "Text", "props": {"variant": "body-sm", "tone": "secondary"}, "children": ["This home is highly ranked based on ratings, reviews and reliability."], "states": ["default"]}
              ],
              "states": ["default"]
            },
            {
              "id": "highlight-beach",
              "component": "Card",
              "props": {},
              "children": [
                {"id": "beach-title", "component": "Text", "props": {"variant": "body"}, "children": ["Near Anmok Beach"], "states": ["default"]},
                {"id": "beach-copy", "component": "Text", "props": {"variant": "body-sm", "tone": "secondary"}, "children": ["Anmok Beach is about an 8-min walk away, with the coast close by for a seaside outing."], "states": ["default"]}
              ],
              "states": ["default"]
            },
            {
              "id": "highlight-kitchen",
              "component": "Card",
              "props": {},
              "children": [
                {"id": "kitchen-title", "component": "Text", "props": {"variant": "body"}, "children": ["Roomy home with a full kitchen"], "states": ["default"]},
                {"id": "kitchen-copy", "component": "Text", "props": {"variant": "body-sm", "tone": "secondary"}, "children": ["A roomy private home with a full kitchen gives your group space to cook and settle in."], "states": ["default"]}
              ],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "about",
          "items": [
            {"id": "about-title", "component": "Text", "props": {"as": "h2", "variant": "title"}, "children": ["About this place"], "states": ["default"]},
            {"id": "about-line-1", "component": "Text", "props": {"as": "p", "variant": "body"}, "children": ["This is' stay 2572 ', located on the way to Anmok Coffee Street."], "states": ["default"]},
            {"id": "about-line-2", "component": "Text", "props": {"as": "p", "variant": "body"}, "children": ["We will try to provide a complete 'rest' for our guests."], "states": ["default"]}
          ]
        },
        {
          "id": "bedrooms",
          "items": [
            {"id": "bedrooms-title", "component": "Text", "props": {"as": "h2", "variant": "title"}, "children": ["Where you'll sleep"], "states": ["default"]},
            {
              "id": "bedroom-one",
              "component": "Card",
              "props": {},
              "children": [
                {"id": "bedroom-one-name", "component": "Text", "props": {"variant": "body"}, "children": ["Bedroom 1"], "states": ["default"]},
                {"id": "bedroom-one-bed", "component": "Text", "props": {"variant": "body-sm", "tone": "secondary"}, "children": ["1 queen bed"], "states": ["default"]}
              ],
              "states": ["default"]
            },
            {
              "id": "bedroom-two",
              "component": "Card",
              "props": {},
              "children": [
                {"id": "bedroom-two-name", "component": "Text", "props": {"variant": "body"}, "children": ["Bedroom 2"], "states": ["default"]},
                {"id": "bedroom-two-bed", "component": "Text", "props": {"variant": "body-sm", "tone": "secondary"}, "children": ["1 queen bed"], "states": ["default"]}
              ],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "reservation",
          "items": [
            {
              "id": "reservation-card",
              "component": "Card",
              "props": {},
              "children": [
                {"id": "reservation-price", "component": "Text", "props": {"variant": "title"}, "children": ["$440 night"], "states": ["default"]},
                {"id": "reservation-rating", "component": "Text", "props": {"variant": "body-sm"}, "children": ["4.99 · 337 reviews"], "states": ["default"]},
                {"id": "reservation-checkin", "component": "Text", "props": {"variant": "body-sm"}, "children": ["CHECK-IN · 2/6/2023"], "states": ["default"]},
                {"id": "reservation-checkout", "component": "Text", "props": {"variant": "body-sm"}, "children": ["CHECKOUT · 2/11/2023"], "states": ["default"]},
                {"id": "reservation-guests", "component": "Text", "props": {"variant": "body-sm"}, "children": ["GUESTS · 1 guest"], "states": ["default"]},
                {"id": "reserve-link", "component": "Link", "props": {"href": "/booking"}, "children": ["Reserve"], "states": ["default", "hover", "focus"]},
                {"id": "reservation-note", "component": "Text", "props": {"variant": "body-sm", "tone": "secondary"}, "children": ["You won't be charged yet"], "states": ["default"]},
                {"id": "reservation-total", "component": "Text", "props": {"variant": "body"}, "children": ["Total before taxes · $2,400"], "states": ["default"]}
              ],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "footer",
          "items": [
            {"id": "copyright", "component": "Text", "props": {"tone": "secondary", "variant": "body-sm"}, "children": ["© 2026 Airbnb, Inc."], "states": ["default"]},
            {"id": "footer-home", "component": "Link", "props": {"href": "/", "size": "sm"}, "children": ["Home"], "states": ["default", "hover", "focus"]},
            {"id": "footer-booking", "component": "Link", "props": {"href": "/booking", "size": "sm"}, "children": ["Booking Confirmation"], "states": ["default", "hover", "focus"]}
          ]
        }
      ],
      "layout": {
        "root": {
          "display": "grid",
          "gap": "calc(var(--spacing) * 10)",
          "padding-block": "calc(var(--spacing) * 10)",
          "padding-inline": "calc(var(--spacing) * 12)",
          "max-width": "100%",
          "margin-inline": "auto"
        },
        "header": {
          "display": "flex",
          "align-items": "center",
          "justify-content": "space-between",
          "gap": "calc(var(--spacing) * 4)",
          "flex-wrap": "wrap"
        },
        "title-row": {
          "display": "flex",
          "align-items": "center",
          "justify-content": "space-between",
          "gap": "calc(var(--spacing) * 4)",
          "flex-wrap": "wrap"
        },
        "highlights": {
          "display": "grid",
          "grid-template-columns": "repeat(3, minmax(0, 1fr))",
          "gap": "calc(var(--spacing) * 4)"
        },
        "bedrooms": {
          "display": "grid",
          "grid-template-columns": "repeat(2, minmax(0, 1fr))",
          "gap": "calc(var(--spacing) * 4)"
        },
        "reservation": {
          "display": "grid",
          "gap": "calc(var(--spacing) * 3)",
          "max-width": "calc(var(--spacing) * 120)"
        },
        "footer": {
          "display": "flex",
          "align-items": "center",
          "gap": "calc(var(--spacing) * 4)",
          "flex-wrap": "wrap"
        }
      },
      "media": []
    },
    {
      "name": "Booking",
      "path": "/booking",
      "title": "Booking Confirmation",
      "evidence": "Figma Booking frame node 320:3511, 1440 x 2234, plus the supplied Booking Confirmation example specification. Payment choices, back navigation, and demo confirmation behavior are explicitly defined there.",
      "responsive": "Desktop only at the supplied 1440 px frame width; no tablet or mobile layout is defined.",
      "sections": [
        {
          "id": "header",
          "items": [
            {"id": "brand", "component": "Text", "props": {"variant": "title"}, "children": ["Weekend Stays"], "states": ["default"]},
            {"id": "home-link", "component": "Link", "props": {"href": "/"}, "children": ["Home"], "states": ["default"]},
            {"id": "listing-link", "component": "Link", "props": {"href": "/listing"}, "children": ["Listing Detail"], "states": ["default"]},
            {"id": "booking-link", "component": "Link", "props": {"href": "/booking"}, "children": ["Booking Confirmation"], "states": ["default"]}
          ]
        },
        {
          "id": "title-row",
          "items": [
            {"id": "booking-title", "component": "Text", "props": {"as": "h1", "variant": "title"}, "children": ["Confirm and pay"], "states": ["default"]},
            {"id": "back-link", "component": "Link", "props": {"href": "/listing"}, "children": ["Back to listing"], "states": ["default", "hover", "focus"]}
          ]
        },
        {
          "id": "steps",
          "items": [
            {
              "id": "step-one",
              "component": "Card",
              "props": {},
              "children": [
                {"id": "step-one-title", "component": "Text", "props": {"as": "h2", "variant": "title"}, "children": ["1. Choose when to pay"], "states": ["default"]},
                {
                  "id": "payment-options",
                  "component": "RadioButton",
                  "props": {
                    "label": "Payment timing",
                    "orientation": "vertical",
                    "items": [
                      {"value": "now", "label": "Pay £340.91 now"},
                      {"value": "later", "label": "Pay £0 now · £340.91 charged on 13 Jan 2027. No extra fees. More info"},
                      {"value": "klarna", "label": "Pay in 3 payments with Klarna · 3 payments of £113.63 each (0% APR). 18+, T&C apply, Credit subject to status. More info"}
                    ]
                  },
                  "bindings": {
                    "selected": {"name": "paymentChoice", "purpose": "The single selected payment timing."},
                    "onSelectedChange": {"name": "handlePaymentChange", "purpose": "Stores the selected payment timing."}
                  },
                  "states": ["default", "selected"]
                },
                {"id": "next-button", "component": "Button", "props": {"variant": "primary", "size": "m"}, "bindings": {"onClick": {"name": "handleNext", "purpose": "Shows the approved demo confirmation message."}}, "children": ["Next"], "states": ["default", "hover", "active", "focus", "disabled"]}
              ],
              "states": ["default"]
            },
            {
              "id": "step-two",
              "component": "Card",
              "props": {},
              "children": [{"id": "step-two-title", "component": "Text", "props": {"variant": "body"}, "children": ["2. Add a payment method"], "states": ["default"]}],
              "states": ["default"]
            },
            {
              "id": "step-three",
              "component": "Card",
              "props": {},
              "children": [{"id": "step-three-title", "component": "Text", "props": {"variant": "body"}, "children": ["3. Review your reservation"], "states": ["default"]}],
              "states": ["default"]
            },
            {
              "id": "demo-message",
              "component": "Notification",
              "props": {"tone": "success", "variant": "inline"},
              "bindings": {"children": {"name": "nextMessage", "purpose": "Exact demo result text; empty until Next is pressed."}},
              "states": ["default"]
            }
          ]
        },
        {
          "id": "summary",
          "items": [
            {
              "id": "summary-card",
              "component": "Card",
              "props": {},
              "children": [
                {"id": "summary-name", "component": "Text", "props": {"as": "h2", "variant": "title"}, "children": ["STAY 2572"], "states": ["default"]},
                {"id": "summary-rating", "component": "Text", "props": {"variant": "body-sm"}, "children": ["4.98 (487) · Guest favourite"], "states": ["default"]},
                {"id": "summary-cancel-title", "component": "Text", "props": {"variant": "body"}, "children": ["Free cancellation"], "states": ["default"]},
                {"id": "summary-cancel-copy", "component": "Text", "props": {"variant": "body-sm", "tone": "secondary"}, "children": ["Cancel before 21 January for a full refund."], "states": ["default"]},
                {"id": "summary-dates", "component": "Text", "props": {"variant": "body-sm"}, "children": ["Dates · 22-24 Jan 2027"], "states": ["default"]},
                {"id": "summary-guests", "component": "Text", "props": {"variant": "body-sm"}, "children": ["Guests · 1 adult"], "states": ["default"]},
                {"id": "summary-price", "component": "Text", "props": {"variant": "body-sm"}, "children": ["2 nights x £170.46 · £340.91"], "states": ["default"]},
                {"id": "summary-total", "component": "Text", "props": {"variant": "body"}, "children": ["Total · £340.91"], "states": ["default"]}
              ],
              "states": ["default"]
            },
            {
              "id": "rare-find",
              "component": "Card",
              "props": {},
              "children": [{"id": "rare-find-copy", "component": "Text", "props": {"variant": "body"}, "children": ["Rare find! This place is usually booked"], "states": ["default"]}],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "footer",
          "items": [
            {"id": "copyright", "component": "Text", "props": {"tone": "secondary", "variant": "body-sm"}, "children": ["© 2026 Airbnb, Inc."], "states": ["default"]},
            {"id": "footer-home", "component": "Link", "props": {"href": "/", "size": "sm"}, "children": ["Home"], "states": ["default", "hover", "focus"]},
            {"id": "footer-listing", "component": "Link", "props": {"href": "/listing", "size": "sm"}, "children": ["Listing Detail"], "states": ["default", "hover", "focus"]}
          ]
        }
      ],
      "layout": {
        "root": {
          "display": "grid",
          "gap": "calc(var(--spacing) * 10)",
          "padding-block": "calc(var(--spacing) * 10)",
          "padding-inline": "calc(var(--spacing) * 12)",
          "max-width": "100%",
          "margin-inline": "auto"
        },
        "header": {
          "display": "flex",
          "align-items": "center",
          "justify-content": "space-between",
          "gap": "calc(var(--spacing) * 4)",
          "flex-wrap": "wrap"
        },
        "title-row": {
          "display": "flex",
          "align-items": "center",
          "justify-content": "space-between",
          "gap": "calc(var(--spacing) * 4)",
          "flex-wrap": "wrap"
        },
        "steps": {
          "display": "grid",
          "gap": "calc(var(--spacing) * 4)"
        },
        "summary": {
          "display": "grid",
          "gap": "calc(var(--spacing) * 4)"
        },
        "footer": {
          "display": "flex",
          "align-items": "center",
          "gap": "calc(var(--spacing) * 4)",
          "flex-wrap": "wrap"
        }
      },
      "media": []
    }
  ]
}
```

## Evidence and decisions

| Topic | Sourced facts and evidence | AI interpretation | User decision |
|---|---|---|---|
| Screens and routes | Weekend Stays example files define Home `/`, Listing Detail `/listing`, Booking Confirmation `/booking` | Build all three linked pages | Use the supplied Weekend Stays example |
| Figma source | The supplied Airbnb UI Kit page contains frames `320:2744`, `320:3059`, `320:3511`; the Part 3 PDF itself has only the website-plan document link | Use this exact Airbnb UI Kit page as the visual reference | Use the Figma link from the current request |
| Parts | Catalog shows Text, Link, Button, Card, Search, Tag, ContentSwitcher, Tile, RadioButton, and Notification as unchanged starter parts | Use only these public APIs | Keep kit components |
| Pictures | `my-assets/images` contains no image files; the example specifies `picture none` | Omit image items instead of using placeholders | Follow example and omit missing pictures |
| Behavior | Example page specifications define search, transient favorites, card navigation, Reserve navigation, exclusive payment choice, and demo Next message | Implement these behaviors after approval | Follow example behavior |
| Layout | Desktop frames are 1440 px wide; assignment requires desktop only | Use token-based layout with two- and three-column desktop grids | Desktop only |

## Questions

| Question ID | Decision | Student answer | Status |
|---|---|---|---|
| Q-01 | Use the three-page Weekend Stays example rather than the brief's conflicting two-screen sentence | Confirmed by the current request | resolved |
| Q-02 | Use the Airbnb UI Kit file and Page 22 frames from the current request | Confirmed by the current request | resolved |
| Q-03 | Do not invent images; omit them because no matching files exist | Defined by the example and asset folder | resolved |
| Q-04 | Do not submit the final assignment ZIP | The user explicitly said not to submit | resolved |

## Approval

- Status: review-required.
- Implementation starts only after the student explicitly approves revision 2.
