# Lighthouse Waterpark & Resort --- UI Design Specification

## 1. Project overview

Create a mobile-first, polished visitor experience for **Lighthouse
Waterpark & Resort**. The supplied references define a connected
multi-screen mobile web app / responsive website, not a generic
waterpark landing page.

There are two visual references:

-   **Reference 1 --- Home-page visual direction:** the tall,
    single-screen composition with a large Lighthouse logo/header,
    immersive water-slide hero, Explore Lighthouse image tiles, Quick
    Links, a Book Online banner, and WhatsApp / Call actions.
-   **Reference 2 --- Multi-screen application structure:** the overview
    board showing Home, Experiences, Gallery, More, Top Attractions,
    Location & Directions, Book Online, and enquiry success screens. It
    also establishes the persistent four-item bottom navigation.

Use both references together. Reference 1 is the stronger guide for the
home screen's large-scale visual treatment; Reference 2 is the guide for
the app's complete information architecture and the other screens.

## 2. Design goals

-   Make the experience feel like a real, premium Indian
    waterpark/resort brand.
-   Keep the interface bright, energetic, family-friendly, and easy to
    use on a phone.
-   Use real photographic imagery as the main visual material; avoid
    illustration-heavy or generic SaaS styling.
-   Make booking, directions, attractions, gallery browsing, and general
    enquiries easy to discover.
-   Maintain one consistent design system across every screen.
-   Prioritise mobile layouts while allowing the content to expand
    naturally on tablet and desktop.

## 3. Brand and visual language

### Brand identity

-   Brand name: **Lighthouse**
-   Descriptor: **WATERPARK & RESORT**
-   Use the supplied Lighthouse logo if available in the project assets.
    Do not redraw, distort, recolour, or replace it with a generic
    lighthouse icon.
-   Brand voice: welcoming, energetic, clear, family-oriented.

### Colour palette

Use these as approximate design tokens and tune them to the supplied
logo/assets:

  Token               Suggested value   Use
  ------------------- ----------------- ----------------------------------------------
  Deep navy           `#063B70`         Primary text, navigation, dark overlays
  Ocean blue          `#087FC5`         Primary brand surfaces and links
  Bright water blue   `#20A9E8`         Highlights, image accents
  Pale ice blue       `#EAF6FF`         Page background and soft panels
  White               `#FFFFFF`         Cards, header, primary text on dark surfaces
  Sunshine yellow     `#FFD600`         Main CTA, underline accents, emphasis
  WhatsApp green      `#08B64B`         WhatsApp enquiry action only
  Muted blue-grey     `#66839D`         Secondary text and inactive icons

Do not use yellow for large background areas. Reserve it for
high-priority actions and small emphasis details.

### Typography

-   Use a clean, modern sans-serif for UI text (e.g. Inter, Manrope, or
    the existing project font).
-   Use bold / extra-bold weights for page titles and section headings.
-   Body copy should be compact and readable, with clear contrast.
-   The wordmark may retain its original serif styling as part of the
    supplied logo.
-   Avoid excessively small text. Ensure mobile body text remains
    comfortably legible.

### Shape, elevation, and spacing

-   Rounded corners are a defining feature: cards and image tiles
    generally use 12--20px radii; primary panels may use 22--30px.
-   Use subtle shadows to lift cards from pale backgrounds. Avoid heavy
    black shadows.
-   Use consistent spacing increments (approximately 4, 8, 12, 16, 20,
    24, 32px).
-   Keep content aligned to a consistent mobile gutter.
-   Use thin pale-blue borders only where they improve separation.

## 4. Global application shell

### Header

-   White or very pale-blue header surface.
-   Lighthouse logo and wordmark aligned left.
-   Circular menu button aligned right, with a navy hamburger icon.
-   Compact header on inner screens; larger visual breathing room on the
    home screen.
-   Keep the logo's aspect ratio intact.
-   The menu button must have an accessible label and a functional
    open/close state if a menu is implemented.

### Bottom navigation

Reference 2 shows a persistent bottom navigation on the main application
screens:

1.  Home
2.  Experiences
3.  Gallery
4.  More

Requirements: - Fixed or sticky at the bottom of the viewport,
respecting mobile safe-area insets. - White / pale surface, subtle top
border or shadow. - Four equal-width items with icon above label. -
Active item uses stronger navy/blue emphasis; inactive items use muted
blue-grey. - Keep labels visible and readable. - Main content must
include bottom padding so it is never hidden behind the navigation. -
The standalone thank-you state may omit the bottom navigation, matching
the reference.

**Resolve the two references consistently:** the first home mockup has a
hamburger-only header treatment, while the multi-screen board shows the
four-tab bottom navigation. Implement the four-tab bottom navigation as
the primary app navigation, and retain the hamburger as a secondary
header action if it fits the existing project structure. Do not allow
the two navigation patterns to compete visually.

## 5. Screen specifications

### 5.1 Home

The home screen should combine the strongest parts of both references.

**Order of content:**

1.  Global header with logo and hamburger.
2.  Large photographic hero.
3.  Optional quick booking strip (date and visitor selector) directly
    below the hero, as shown in Reference 2. Keep it compact and
    visually connected to the hero.
4.  "Explore Lighthouse" section.
5.  "Quick Links" section.
6.  "Top Attractions" promotional card / banner.
7.  "Book Online" CTA section where appropriate.
8.  Persistent bottom navigation.

**Hero:** - Full-width, edge-to-edge within the page content. - Use a
high-quality photograph of the actual water slides / waterpark. - Apply
a deep-blue gradient overlay on the left/bottom so white text remains
readable. - Main headline: "Experience the Fun!" with "the Fun!"
highlighted in yellow. - Supporting line: "Water Slides • Rides •
Resort". - Yellow pill-shaped "Book Now" CTA with a right arrow. - Add
small carousel pagination indicators near the lower edge if the hero is
a carousel. - Keep the main attraction visible; do not cover the slide
structure with text.

**Quick booking strip:** - Two clear controls: date selector and visitor
/ guest selector. - White rounded pill/card with subtle shadow. - Use
realistic placeholder values only; do not hard-code a date that looks
like a live booking. - Controls should be interactive if the project has
booking functionality. Otherwise present them as clearly designed entry
points without pretending a booking has been made.

**Explore Lighthouse:** - Section heading "Explore Lighthouse" with a
short yellow underline. - Two-column grid of photographic tiles: - Water
Slides - Wave Pool - Kids Splash Zone - Amusement Park - Use image crops
that keep the attraction recognisable. - Add a subtle dark gradient at
the bottom of each tile and bold white title text. - Whole tile should
be a usable navigation target when a destination exists.

**Quick Links:** - Four equal cards in one row on wider phones, wrapping
only when necessary: - Visit Website - Photo Gallery - Location &
Directions - Group & Events (Reference 2) / Attractions (Reference 1) -
Use simple navy icons, centered labels, pale-blue/white cards, fine
border, and rounded corners. - Prefer the Reference 2 label "Group &
Events" if that route is part of the app. Attractions is also accessible
through the dedicated More / Top Attractions content.

**Top Attractions promo:** - Dark-blue photographic banner/card. - Use
clear promotional hierarchy, e.g. "15+ Water Slides" and "10+ Rides",
only if these claims are confirmed by the business. - Include a small
arrow or CTA. - Do not invent numeric claims if they are not verified.

**Booking and contact CTAs:** - "Book Online --- Plan Your Visit Today!"
as a prominent dark-blue photographic banner or card. - WhatsApp Enquiry
and Call Reservations as two separate high-visibility actions. -
WhatsApp is green; call action is white with navy icon/text. - Use
actual configured business contact details and booking destinations;
never fabricate phone numbers or URLs.

### 5.2 Experiences

-   Standard compact header.
-   Large photographic banner showing visitors enjoying an attraction
    (e.g. a raft / water ride).
-   Overlay title: "Our Experiences".
-   Section title: "Discover the Fun".
-   Short supporting copy: "A perfect blend of adventure and
    relaxation".
-   Vertical list of experience cards:
    -   Water Slides --- "Thrilling slides for all ages"
    -   Wave Pool --- "Feel the waves of excitement"
    -   Kids Splash Zone --- "Safe & fun zone for little ones"
    -   Amusement Park --- "10+ Rides for endless fun" (only if
        verified)
    -   Family Fun --- "Create memories together"
-   Each row has a thumbnail on the left, title and short description in
    the middle, and a circular arrow affordance on the right.
-   Keep row heights consistent and touch targets generous.

### 5.3 Gallery

-   Compact header.
-   Photographic header/cover with "Gallery" title and a short yellow
    accent stroke.
-   Filter tabs: Photos, Videos, Moments.
-   Active filter is a blue filled pill; inactive filters are
    light/white pills.
-   Responsive image grid with rounded corners and consistent gaps.
-   Use actual gallery assets. Do not use the same image repeatedly to
    fake a full gallery.
-   If videos are supported, show a clear play affordance.
-   Images should open in a lightbox / viewer if the existing app
    supports it.

### 5.4 More

-   Compact header with "More" visual banner.
-   A clean vertical list of actionable rows with left icon, title,
    optional secondary text, and right chevron:
    -   Timings --- "9:00 AM -- 6:00 PM" (confirm actual hours before
        displaying)
    -   Location & Directions --- "Mansar, Near Nagpur"
    -   Attractions --- "15+ Water Slides \| 10+ Rides" (confirm claims)
    -   General Enquiry --- "Have a Query?"
    -   Group & Events --- "Plan Your Group Visit"
    -   Help & Support --- "We're Here to Help"
-   Add "Follow Us" and social links near the bottom, only for official
    verified accounts.
-   General Enquiry replaces any Offers item. Do not add an Offers
    section or offers navigation.
-   Keep rows compact but easy to tap.

### 5.5 Top Attractions

-   Large photographic header titled "Top Attractions".
-   Two prominent photographic feature cards:
    -   Water Slides
    -   Rides
-   Each card includes a clear title and short supporting line.
-   A booking CTA follows the attraction cards.
-   Keep text over images readable with a dark gradient overlay.

### 5.6 Location & Directions

-   Photographic header with "Location & Directions".
-   Information card containing:
    -   Lighthouse Waterpark & Resort
    -   Mansar, Near Nagpur
    -   Short practical directions / visit note, if confirmed
-   Show an embedded map or static map preview only if a valid map
    integration / destination is configured.
-   Provide a clear "Open in Google Maps" external link using the
    verified destination URL or coordinates.
-   Do not invent coordinates, addresses, or route information.

### 5.7 Book Online

-   Header/banner with "Book Online" and "Plan Your Visit Today!"
-   Form controls in a clear vertical stack:
    -   Select Date
    -   Select Visitors
-   Primary yellow CTA: "Proceed to Book".
-   Separate alternatives:
    -   "Chat on WhatsApp"
    -   "Call Reservations"
-   Show validation and loading states where functionality exists.
-   Do not imply a reservation is confirmed until the real booking
    system confirms it.
-   If no booking backend exists, implement the UI and clearly keep the
    submit action as a configured integration point rather than a fake
    confirmation.

### 5.8 Enquiry success / Thank You

-   Dedicated confirmation screen, matching the final panel in Reference
    2.
-   Lighthouse logo near the top.
-   Large green check icon.
-   Heading: "Thank You!"
-   Message: "Your enquiry has been sent successfully. Our team will get
    back to you soon."
-   Yellow "Back to Home" CTA.
-   Show this screen only after a successful enquiry response. Do not
    show it on a failed request.

## 6. Interaction and behaviour

-   All visible navigation items must navigate to the correct screen.
-   All card arrows and CTAs must have real destinations or working
    actions.
-   Gallery filters must switch the displayed media set.
-   Date and visitor selectors must be keyboard- and touch-accessible.
-   WhatsApp and phone CTAs must use configured contact details.
-   Google Maps CTA must use a verified destination.
-   Enquiry and booking forms must validate required fields and display
    loading, success, and error states.
-   Preserve browser back behaviour and direct-link access for inner
    screens where the current framework supports it.
-   Use semantic buttons/links, visible focus states, accessible names,
    and sufficient colour contrast.
-   Avoid dead buttons, decorative controls that look interactive, and
    fabricated success states.

## 7. Responsive behaviour

### Mobile

-   Mobile-first layout matching the proportions and density of the
    supplied phone references.
-   Full-width hero and image cards.
-   Two-column Explore grid.
-   Four-item bottom navigation.
-   Stack booking form controls vertically.
-   Respect safe-area insets.

### Tablet

-   Increase content gutters and card sizes.
-   Keep the page hierarchy; do not simply stretch phone UI to fill the
    screen.
-   Use a constrained content width where needed.

### Desktop

-   Expand into a centered content container with a sensible maximum
    width.
-   Use a wider hero composition and multi-column grids.
-   Convert bottom navigation to a desktop-appropriate navigation
    treatment if needed, while preserving the same destinations and
    active state.
-   Keep all key actions prominent.

## 8. Imagery and asset direction

Use the two supplied reference images as visual guidance, not as final
page screenshots to be placed as backgrounds.

Prioritise genuine Lighthouse Waterpark & Resort photography: - Water
slides / main slide complex - Wave pool - Kids splash area - Amusement
rides / Ferris wheel - Family and group experiences - Resort / palm-tree
environment

Asset rules: - Reuse existing project assets first. - Preserve image
aspect ratios and choose deliberate `object-fit: cover` crops. - Do not
stretch images. - Avoid duplicate imagery across different attractions
unless the source assets genuinely overlap. - Do not generate fake
business logos, fake social accounts, fake contact information, or fake
map pins. - If an image is unavailable, use a clearly identified
temporary placeholder rather than an unrelated stock image.

## 9. Implementation quality

-   Follow the existing repository's framework, routing, component
    conventions, and styling approach.
-   Reuse existing components and assets where sensible.
-   Build reusable components for header, bottom navigation, section
    headings, image tiles, list rows, CTA banners, and form fields.
-   Keep content/data separate from presentation where practical.
-   Avoid unnecessary dependencies.
-   Ensure no horizontal overflow at common mobile widths.
-   Optimise image loading and use appropriate responsive image sizes.
-   Maintain clean, readable code and test all routes and interactions.

## 10. Content and configuration requiring verification

The visual reference contains details that must be checked against the
live business before launch:

-   Operating hours (reference displays 9:00 AM--6:00 PM).
-   Exact address and map destination.
-   Reservation phone number.
-   WhatsApp number / click-to-chat URL.
-   Booking URL or booking API.
-   Attraction count claims such as "15+ Water Slides" and "10+ Rides".
-   Official social media URLs.
-   Whether "Family Fun", "Group & Events", and each listed attraction
    have dedicated pages.

Do not fabricate missing information. Use existing verified project
content or leave a clearly marked configuration placeholder.

## 11. Acceptance checklist

-   [ ] The home screen closely follows the supplied visual hierarchy
    and palette.
-   [ ] The Lighthouse logo is used without distortion.
-   [ ] Home, Experiences, Gallery, and More navigation is consistent on
    all primary screens.
-   [ ] General Enquiry is present; Offers is absent.
-   [ ] All eight screen/state designs above are implemented or
    intentionally routed.
-   [ ] Real images are used with correct crops and no stretching.
-   [ ] CTAs and navigation have working destinations/actions.
-   [ ] Forms have real validation and honest success/error handling.
-   [ ] No fabricated business details or numeric claims appear.
-   [ ] Mobile, tablet, and desktop layouts are checked.
-   [ ] No content is obscured by the bottom navigation.
-   [ ] Accessibility basics and keyboard interaction are verified.
