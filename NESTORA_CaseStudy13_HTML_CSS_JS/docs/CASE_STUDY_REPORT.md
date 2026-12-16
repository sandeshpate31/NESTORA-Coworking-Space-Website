# Case Study No. 13 — NESTORA Brand Style Guide Implementation

## 1. Aim
To apply a supplied brand style guide consistently to a coworking-space website using CSS3 syntax, selectors, colour values, font stacks, text properties and one external stylesheet.

## 2. Scenario and problem statement
NESTORA is a coworking space in Navi Mumbai. Its website had inconsistent presentation. The solution applies a unified visual identity using the supplied brand palette and typography while keeping content structure separate from presentation.

## 3. Brand specifications
| Property | Specification |
|---|---|
| Primary colour | `#1F3A5F` — Deep Navy |
| Secondary colour | `#F4F1EA` — Warm Ivory |
| Accent colour | `#E07A2E` — Creative Orange |
| Heading font | Poppins, Arial, sans-serif |
| Body font | Inter, Arial, sans-serif |
| Base body font size | 16px |
| Body line height | 1.6 |
| Stylesheet | One external file: `css/styles.css` |

## 4. Implementation
- `index.html` contains semantic page structure, navigation, workspace cards, plans, workshops, brand guide, and forms.
- `css/styles.css` contains all presentation rules and CSS custom properties.
- `js/script.js` handles booking and subscription modals, validation, closing interactions and date restrictions.
- No React, JSX, Vite, npm or Node.js is required.

## 5. CSS selector categories
1. **Element selector:** `body`, `article`, `h1`.
2. **Class selector:** `.space-card`, `.button-dark`.
3. **ID selector:** `#root`, `#main-content`.
4. **Descendant selector:** `.space-card-body ul li`.
5. **Grouping selector:** `h1, h2, h3, h4`.
6. **Attribute selector:** `input[required]`, `input[type="email"]`.
7. **Pseudo-classes:** `a:link`, `a:visited`, `a:hover`, `a:focus-visible`, `a:active`.

## 6. Task-wise evidence
### Task 1 — Move inline styles to stylesheet
The main page styling is located in `css/styles.css`; HTML is used for content and structure. The HTML contains no `style` attributes; swatches and footer presentation are also controlled by named CSS classes.

### Task 2 — Label selector types
The stylesheet starts with a selector coverage index and comments identifying the selector categories. Search for `Selector` in `css/styles.css`.

### Task 3 — Colour contrast
Use Chrome DevTools:
1. Open the website in Chrome.
2. Right-click a text/link element and select Inspect.
3. In the Styles/Computed panel, inspect foreground and background colours.
4. Use the colour picker contrast-ratio indicator or the Accessibility pane.
5. Record the measured ratios for body text and links against their actual backgrounds in the final submission. Do not report an unmeasured value.

### Task 4 — Disable stylesheet
In Chrome DevTools press `Cmd + Shift + P`, search for `Disable CSS`, and activate it. The page should retain its headings, paragraphs, navigation, cards and forms as semantic HTML, while the visual design disappears. This demonstrates separation of content from presentation.

## 7. Analytical questions
### Q1. Why is the order of link pseudo-classes important?
The link states can overlap. A link may be visited and hovered at the same time. CSS rules with equal specificity follow the cascade, so later rules can override earlier ones. The conventional LVHFA order (`:link`, `:visited`, `:hover`, `:focus-visible`, `:active`) keeps interactive states predictable and ensures hover, keyboard focus and active feedback can be applied.

### Q2. What happens if Poppins fails to load, and how does the font stack help?
The browser tries the next font in the stack. If Poppins is unavailable, Arial is used; if Arial is unavailable, the generic sans-serif font is used. This prevents the page from becoming unreadable when a web font cannot load.

### Q3. Convert the primary colour to RGB and HSL. When is HSL more convenient?
For `#1F3A5F`, RGB is `rgb(31, 58, 95)`. HSL is approximately `hsl(215deg, 51%, 25%)`. HSL is convenient when adjusting lightness or saturation while keeping the hue consistent, for example when creating lighter or darker brand variations.

## 8. JavaScript functionality
The desk-booking and subscription forms open in modal dialogs. Required fields and email/phone formats are validated by the browser. The demo displays a confirmation message but does not submit data to a backend or process payment.

## 9. Conclusion
The NESTORA website demonstrates a consistent brand identity using a single external CSS stylesheet, multiple CSS selector categories, responsive layouts and vanilla JavaScript interactions. HTML content remains separate from visual presentation.
