# Implementation Prompt --- Lighthouse Waterpark & Resort UI

You are a senior frontend engineer and UI implementation specialist.
Build the Lighthouse Waterpark & Resort interface to match the two
supplied visual reference images as closely as possible.

## Source of truth

Use these two attached reference images:

1.  **Home screen reference:** the tall Lighthouse home-page mockup
    showing the logo/header, "Experience the Fun!" hero, Explore
    Lighthouse tiles, Quick Links, Book Online banner, WhatsApp Enquiry
    and Call Reservations.
2.  **Multi-screen reference board:** the overview containing Home,
    Experiences, Gallery, More, Top Attractions, Location & Directions,
    Book Online, and the Thank You success screen.

Also read `design.md` completely before coding. It is the detailed
design and behaviour specification.

## First: inspect the existing project

Before changing anything:

-   Inspect the repository structure, package manifest, current
    framework, routing, existing components, styles, and available
    image/logo assets.
-   Identify the current entry points and how the app is run and built.
-   Check whether Lighthouse business content, phone numbers, WhatsApp
    links, booking URLs, map URLs, social URLs, or API integrations
    already exist in the project.
-   Reuse existing project conventions and dependencies. Do not replace
    the framework or rebuild the project from scratch without a concrete
    technical reason.
-   Do not overwrite or remove existing working functionality.
-   If the project already has a navigation system, adapt it rather than
    introducing a competing one.

## Main objective

Implement a responsive, production-quality mobile-first website/app that
reproduces the visual language, layout hierarchy, spacing, proportions,
colours, typography, image treatments, rounded cards, and navigation
shown in the references.

This is an implementation task, not a redesign exercise. Do not invent a
new visual direction. Do not simplify the reference into a generic
landing page.

## Required screens

Implement these screens/states and connect them through navigation:

1.  **Home**
    -   Lighthouse logo and compact header with hamburger action.
    -   Large water-slide photographic hero.
    -   Headline "Experience the Fun!" with yellow emphasis.
    -   Supporting line "Water Slides • Rides • Resort".
    -   Yellow "Book Now" CTA.
    -   Optional compact date + visitor selector strip as shown in the
        multi-screen reference, if consistent with the current booking
        flow.
    -   "Explore Lighthouse" two-column photographic tile grid: Water
        Slides, Wave Pool, Kids Splash Zone, Amusement Park.
    -   "Quick Links" cards for Visit Website, Photo Gallery, Location &
        Directions, and Group & Events.
    -   Top Attractions promotional banner/card.
    -   Book Online CTA and prominent WhatsApp / Call Reservations
        actions where appropriate.
2.  **Experiences**
    -   Image-led banner, "Our Experiences" heading, "Discover the Fun"
        section.
    -   List rows for Water Slides, Wave Pool, Kids Splash Zone,
        Amusement Park, and Family Fun, each with thumbnail, title,
        concise description, and arrow.
3.  **Gallery**
    -   Photographic title banner.
    -   Photos / Videos / Moments filter tabs.
    -   Responsive image grid using actual available assets.
4.  **More**
    -   Vertical menu rows for Timings, Location & Directions,
        Attractions, General Enquiry, Group & Events, and Help &
        Support.
    -   Verified social links under "Follow Us", if available.
    -   **General Enquiry must replace Offers. Do not show Offers
        anywhere.**
5.  **Top Attractions**
    -   Image-led attraction cards for Water Slides and Rides.
    -   Booking CTA.
6.  **Location & Directions**
    -   Business name and verified location details.
    -   Map preview/integration only when valid destination data exists.
    -   "Open in Google Maps" action using a verified URL or
        coordinates.
7.  **Book Online**
    -   Date and visitor selectors.
    -   "Proceed to Book" primary action.
    -   WhatsApp and call alternatives.
8.  **Enquiry Thank You**
    -   Lighthouse logo, green success check, "Thank You!" heading,
        success message, and "Back to Home" CTA.
    -   Only show this after the enquiry API/backend reports success.

## Navigation rules

-   Use the same four-item bottom navigation throughout the main app
    screens: **Home, Experiences, Gallery, More**.
-   Match the reference: icon above label, equal-width items, white/pale
    background, subtle top separation, navy/blue active state, muted
    inactive state.
-   Keep the bottom navigation fixed/sticky on mobile and respect device
    safe areas.
-   Add enough bottom padding to prevent content being covered.
-   Keep the hamburger as a secondary header action; it must not compete
    with or replace the four-tab primary navigation.
-   The dedicated Thank You state may omit the bottom navigation,
    matching the reference.
-   Navigation must work, preserve active state, and support browser
    back behaviour where applicable.

## Visual fidelity requirements

-   Use the supplied Lighthouse logo asset if present. Never approximate
    it with typed text or a generic icon if the actual logo exists.
-   Use the reference's ocean-blue, deep-navy, pale-blue, white, and
    sunshine-yellow palette.
-   Use large real photographs with carefully selected crops and subtle
    dark gradients behind overlaid text.
-   Use rounded image cards, soft shadows, pill-shaped buttons, and
    clean spacing.
-   The hero must feel immersive and image-led, with the slide structure
    visible.
-   Section headings use dark navy, bold weight, and a short yellow
    underline.
-   Keep the interface bright, energetic, premium, and family-friendly.
-   Do not add excessive borders, glassmorphism, neon gradients,
    unrelated illustrations, or generic dashboard patterns.
-   Avoid making every section a separate bordered box. Follow the
    references' balance of open pale-blue surfaces and selected elevated
    cards.
-   Match the reference's mobile content density without making labels
    or controls too small.
-   Use the design tokens and detailed screen notes in `design.md`.

## Assets and content

-   Inspect and reuse all relevant existing local assets before sourcing
    or creating replacements.
-   Use actual waterpark images where available. Do not use the
    reference screenshot itself as a page background.
-   Do not stretch photos; use deliberate `object-fit: cover` crops and
    preserve focal points.
-   Do not repeat one image across unrelated cards just to fill the
    layout.
-   Do not invent the business phone number, WhatsApp number, address,
    map coordinates, opening hours, booking URL, social accounts, or
    attraction-count claims.
-   If a required value is missing, create a clearly named configuration
    constant / placeholder and make the missing value obvious in code.
    Do not render fake production details.
-   The reference shows example hours and numeric attraction claims;
    verify them against existing project content before displaying them.

## Functional requirements

-   All buttons, cards, arrows, tabs, and navigation items must perform
    their expected action.
-   Gallery filters must change the visible media.
-   Date and visitor controls must be accessible and usable.
-   Booking and enquiry forms must validate inputs and show loading,
    error, and success states.
-   Do not fake booking confirmation or enquiry success.
-   WhatsApp, call, external website, social, and Google Maps links must
    use verified configured destinations.
-   Use semantic HTML, accessible labels, keyboard focus states, and
    sufficient contrast.
-   Ensure the app works at narrow mobile widths and has no horizontal
    overflow.

## Technical constraints

-   Follow the existing stack and code conventions.
-   Reuse and refactor existing components where appropriate.
-   Create reusable components for the header, bottom navigation, hero,
    section heading, attraction tile, list row, CTA banner, and form
    controls.
-   Keep content/configuration separate from layout where practical.
-   Avoid unnecessary packages.
-   Keep code maintainable; do not put the entire application into one
    giant component.
-   Preserve existing SEO metadata and performance practices where
    present.
-   Optimise images and avoid layout shifts.

## Execution workflow

1.  Inspect the current project and report a short implementation plan.
2.  Read `design.md` and map its requirements to the existing app
    structure.
3.  Implement the global design system and shared navigation first.
4.  Implement Home, then Experiences, Gallery, More, Top Attractions,
    Location, Book Online, and the Thank You state.
5.  Wire all available real destinations and integrations; clearly
    isolate missing configuration.
6.  Run the project, build it, and check the browser at mobile and
    desktop sizes.
7.  Fix visual mismatches, broken routes, console errors, overflow, and
    dead controls.
8.  Summarise files changed, screens implemented, integrations still
    requiring credentials/data, and exact commands used to test.

## Definition of done

Do not stop after producing a static mockup. The result must be a
working responsive interface with all required screens, consistent
navigation, correct image treatment, functional controls, and honest
handling of missing integrations. Compare the implementation against
both supplied references before declaring completion.

**Priority order:** visual fidelity to the references → correct
navigation and screen structure → working interactions → responsive
behaviour → code quality.
