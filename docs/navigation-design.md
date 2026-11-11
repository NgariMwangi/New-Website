# Navigation design

The navbar uses the original company SVG unchanged, with #005EEB for active links and the quotation action. Desktop has a slim utility strip with verified regional coverage, email and telephone, followed by a larger logo, compact navigation and a split-arrow quote button. Services and Products open full-width menus with grouped links and contextual introductory text.

The primary product label is shortened to Products for desktop readability; the dropdown retains Products & Spare Parts. All service links and all eight existing catalogue categories are available. Links route to real public pages or category-filtered catalogue URLs.

At 1100px and below the navigation becomes a scrollable mobile panel with service/product accordions, quotation action and verified contact details. The menu locks body scrolling, traps keyboard focus, restores focus on Escape, closes on selection, and resets when moving back to desktop width. Desktop menus close on Escape, outside pointer interaction or focus leaving the header.

Header heights are shared through --header-height: 96px desktop, 82px tablet and 76px phone. The hero uses the same variable to avoid overlap. Styles live in frontend/src/app/navigation.css; behavior lives in frontend/src/components/header.tsx.

Verified at 1440px, 1080px and 390px through the browser smoke script, including automated homepage accessibility checks, desktop mega menus, category navigation, mobile service routing, focus loops, Escape restoration and scroll locking. Preview images are in docs/navbar-services-desktop.png, docs/navbar-tablet.png and docs/navbar-mobile.png.
