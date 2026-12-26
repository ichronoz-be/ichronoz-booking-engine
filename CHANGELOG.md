# Changelog

All notable changes to the Ichronoz plugin will be documented in this file.

The format is based on Keep a Changelog, and this project adheres to Semantic Versioning when possible.

## [3.1.15] - 2026-12-26

### Added
- Added a single-date **Visit date** search for booking pages filtered to activities, appointments, or both, along with a compact calendar and date-specific empty state.
- Added **Setup → Checkout → Pax details** to show or hide optional guest and participant names across all three booking shortcodes. Hidden fields are omitted from booking requests.
- Added a **Featured offer** above the service tabs for matching `promo` links. The same offer remains visible in its regular category, and the availability request can return other offers.

### Changed
- Unified the selection and checkout pages for `[ichronoz_booking]` and `[ichronoz_booking_multi]`, including payment options, policy review, and the desktop and mobile booking summaries. Service-only bookings from `[ichronoz_booking]` retain the existing ticket request format.
- Updated `[ichronoz_booking]` so selecting a non-accommodation service adds it directly to the cart for the confirmed search date and displays a quantity stepper.
- Updated all booking shortcodes to use `stp` and `stn` from the URL when their corresponding shortcode filters are unset. An unfiltered booking search uses `stp=all`.
- Refined the availability loading panel and skeleton cards for date-range and single-date searches.

### Fixed
- Applied the multi-booking payment policy to each selected item, keeping deposit amounts, balance, and compatible payment methods consistent from the cart through submission.
- Kept availability loading active when a newer search cancels a previous request.

## [3.1.14] - 2026-12-07

### Fixed
- Show payment options for Pay at Hotel bookings; mixed bookings use the payment methods supported by every selected item that requires online payment.

## [3.1.13] - 2026-12-06

### Changed
- Show the booking search panel only when the current results include at least one accommodation item, while keeping promotional suggestions independent.
- Renamed the mixed-service sort option from “Room” to “Name” and updated its accessibility label to describe sorting results rather than rooms.

### Fixed
- Updated multi-booking summaries to use each selected accommodation's own check-in and check-out dates before falling back to the global search dates.
- Raised the mobile date-range calendar above the sticky property header, floating cart, and theme overlays by correcting its parent stacking context while the calendar is open.

## [3.1.12] - 2026-12-04

### Changed
- Refined the booking-detail property card and price summary with clearer venue identity, service-aware context, stronger price hierarchy, and less repetitive information.
- Introduced a consistent modal system: optional experiences, room/rate details, policies, and currency tools use desktop drawers and mobile sheets; image viewers and short confirmations retain purpose-built layouts.
- Unified card, bordered-row, field, and button corner styling under the Appearance corner setting; disabling it now produces square structural UI corners consistently.
- Redesigned desktop service-category tabs as a stronger full-width content header with clear active indicators and overflow controls that appear only when the tabs exceed the available width.

### Fixed
- Replaced accommodation-only room, night, stay, guest, and breakfast wording in non-accommodation booking-page summaries with service-aware labels for experiences, appointments, and other services.
- Moved the optional-experience picker outside result cards so its modal backdrop and panel cover the viewport instead of being clipped by Image card transforms and overflow.

## [3.1.11] - 2026-12-03

### Added
- Added optional booking-list and grouped-layout choices for each service type, while retaining the main layout as the fallback.
- Added per-`serviceTypeFlag` “Item details to show” profiles for `checkin-out`, `activity-date`, and `appointment-date`, with the existing global selection retained as the default fallback.
- Hid accommodation-only meal and nightly-stay detail choices from Activity and Appointment settings.
- Added the `type` filter to `[ichronoz_booking_page]` and `[ichronoz_booking_multi]`, including comma-separated service types.
- Added an Image cards room-list view that displays up to three cards while respecting the configured item details and corner style.

### Changed
- Refined Image cards and grouped Promo cards with integrated media, tighter supporting details, right-aligned pricing, and a more compact professional presentation.
- Reorganized settings into focused Setup, Appearance, Promotions & Widgets, Analytics, Advanced, and Help tabs.
- Aligned the `[ichronoz_booking]` checkout visit-date header and price summary with the multi-booking checkout design.
- Matched grouped ticket headers in `[ichronoz_booking]` with the sticky room-type header behavior used by multi-booking.
- Applied the Appearance card layout and item-detail choices to Activity and Appointment cards in `[ichronoz_booking]`.
- Replaced the plain empty ticket message with the guided booking-summary empty state used by multi-booking.
- Matched the multi-booking checkout progress spacing with the single booking page.
- Updated the mobile “Complete booking” action to use the same validation and submission as “Proceed to Booking”.
- Made the mobile booking action guide guests to the first incomplete required field before submission.
- Added the same guided mobile completion action to the multi-booking checkout.
- Moved the multi-booking price summary above personal details on mobile while preserving the desktop columns.
- Removed the redundant checkout header from the multi-booking form; selection remains accessible from the progress steps.
- Set booking application surfaces to white with no horizontal container padding.
- Restored bottom spacing below multi-booking summary totals.
- Moved “Connection and booking page” to the top of the Setup page.
- Kept service-specific item-detail choices hidden until the user chooses to configure a service type separately.
- Added `visiting_date=1` to visit-date availability requests from `[ichronoz_booking_page]` and `[ichronoz_booking_multi]` so the API can distinguish them from regular availability searches.
- Hid selected-date confirmation and remaining-availability labels for services with `serviceTypeNeedSearch=0` because those services do not perform an availability search.
- Aligned `[ichronoz_booking]` with the shared booking design system through a consistent page header, search panel, loading and feedback states, ticket cards, responsive layout, and checkout language.
- Added contextual guidance for disabled selection and checkout actions instead of relying on generic validation errors.
- Added the multi-booking sticky-header pattern to `[ichronoz_booking]`, including configurable site-header offsets, WordPress admin-bar handling, and a sticky desktop price summary.
- Updated `[ichronoz_booking_multi]` so every non-`checkin-out` service uses a visit-date picker; `serviceTypeNeedSearch` now controls only whether availability must be rechecked before selection.
- Moved visit-date availability checks ahead of the Add action, with debouncing, stale-request cancellation, short-lived result caching, visible status feedback, retry support, and quantity controls enabled only after confirmation.
- Updated visit-date availability to use a single request with both `stp` (`serviceTypeFlag`) and `stn` (`serviceTypeName`), match the selected service locally with stable references, and report sold-out, removed-rate, and unavailable-service conditions separately.
- Limited the visit-date “N remaining” and per-item “N available” urgency messages to availability below five items.

### Fixed
- Prevented Setup help text from being clipped by the settings card boundary.
- Scoped the ticket booking font-size utility to the plugin container to prevent it from affecting unrelated WordPress content.
- Removed an artificial one-day offset when parsing text-formatted visit dates in the multi-booking service picker.
- Fixed visit dates shifting to the previous day in positive UTC time zones by formatting date-only values from local calendar components instead of converting them through UTC.

## [3.1.10] - 2026-12-02

### Added
- Added an optional `service_type` filter to `[ichronoz_booking_page]` and `[ichronoz_booking_multi]`, forwarded to the availability API through the `stn` parameter.
- Added support for comma-separated `serviceTypeName` values in the booking shortcode filter.
- Added the `service_type` filter to `[ichronoz_booking]`, allowing `stp` and `stn` to filter ticket availability independently.

## [3.1.9] - 2026-12-02

### Changed
- Updated ticket availability checks to track the selected visit date and show an accessible checking status while availability is being refreshed.
- Reset selected ticket quantities, payment selection, and checkout state when the visit date changes.
- Disabled checkout until availability has been confirmed for the current visit date and at least one valid ticket or service is selected.

### Fixed
- Prevented ticket bookings from continuing with stale availability after the visit date changes.
- Clarified the empty state when no services are available for the selected visit date.

## [3.1.8] - 2026-11-22

### Changed
- Improved the multi-room checkout flow, booking summary, policy presentation, and optional-service selection experience.
- Refined booking results with clearer room grouping and responsive room-detail interactions.
- Improved modal behavior and layouts on mobile devices.

## [3.1.7] - 2026-11-18

### Added
- Added configurable optional-service presentations with reusable service selectors, professional quantity controls, collapsible headings, and a view-all flow.
- Added a responsive booking progress stepper for room, multi-room, and ticket checkout flows.
- Added configurable Rooms Carousel component visibility, urgency messaging, and editable neutral availability messages.

### Changed
- Redesigned Personal Detail forms with a single Full Name field while preserving separate first-name and last-name API fields, shared phone validation, integrated returning-guest email search, and improved accessible form controls.
- Redesigned title, bedding, smoking, payment, preference, and special-request controls for clearer selection states and better mobile usability.
- Updated the Rooms Carousel to use real allotment and recent-booking signals, show one availability message per room, and follow the configured control corner rounding.
- Added configurable automatic calendar search while preserving manual search as the default behavior.

## [3.1.6] - 2026-10-05

### Changed
- Prevented `to` from being earlier than or equal to `from` by deriving a valid checkout date automatically.

## [3.1.5] - 2026-10-05

### Changed
- Updated booking URL handling to use the WordPress site date when `from` is missing.
- Normalized past `from` dates against the server-provided WordPress site date.
- Added support for both `nite` and `night` URL parameters when specifying the stay duration, with a one-night default.

## [3.1.4] - 2026-10-02

### Changed
- Updated the two-stage search and booking funnel to preserve the `journey_id` returned by the availability search and send it back with single-room and multi-room booking submissions.

## [3.1.3] - 2026-09-28

### Changed
- Updated booking result tabs to prioritize accommodation types with `serviceTypeFlag="checkin-out"`, then activate the option with the lowest valid nightly price by default, including after a new search.

### Fixed
- Updated eligible room promo badges to respect the configured minimum searches, minimum time on page, and delay after search while remaining independent from popup dismissal and session-frequency rules.
- Fixed the collapsed rooms carousel launcher stretching across the viewport or using the wrong edge when configured for a left or top position.
- Fixed promo badges remaining hidden because searches initiated from the standalone search form were not included in the session search count.

## [3.1.2] - 2026-09-28

### Changed
- Updated `[ichronoz_rooms_carousel]` to use the configured primary color consistently for its button, launcher, indicators, focus states, and shadows without relying on delayed JavaScript-generated styles.
- Updated `[ichronoz_rooms_carousel]` to remain hidden on pages containing `[ichronoz_booking_page]`, `[ichronoz_booking_multi]`, or `[ichronoz_booking]`.

## [3.1.1] - 2026-09-27

### Added
- Added configurable promotion suggestions for eligible API offers, including per-room promotion badges, session-based display limits, dismissal cooldowns, delayed display, and safe promotional HTML rendering.
- Added the `[ichronoz_rooms_carousel]` shortcode with an independent React mount, availability API service, autoplay controls, dismissible presentation, configurable labels, and viewport positioning.
- Added WordPress settings for promotion suggestions and the rooms carousel, including shortcode preview support.

### Changed
- Redesigned the `[ichronoz_room_list]` carousel with availability counts, loading skeletons, empty and error states, updated room cards, clearer pricing and discount details, and improved navigation and responsive styling.
- Preserved promotion identifiers throughout room and ticket booking URLs.

## [3.1.0] - 2026-09-26

### Added
- Added multi-room booking through the `[ichronoz_booking_multi]` shortcode, including combined checkout, guest details, payment selection, tax, and deposit summaries.
- Added activity, ticket, and appointment booking through the `[ichronoz_booking]` shortcode with product-type filtering, quantities, participant details, promo codes, and payment selection.
- Added a lightweight room carousel through the `[ichronoz_room_list]` shortcode.
- Added four grouped-room presentation options: small image, regular image, compact rate table, and promo cards.
- Added an internal booking analytics dashboard for availability searches, booking funnel events, conversion rate, failed submissions, and optional booking values.
- Added Google Tag Manager and `dataLayer` integration with configurable container installation, page scope, event name, and transaction-value tracking.
- Added a payment-return status page covering paid, pending, failed, cancelled, expired, refunded, and unknown payment states, with retry support.
- Added room galleries, image carousel modals, amenities, expandable descriptions, service details, tax information, booking reassurance, and a mobile booking bar.
- Added reusable fallback images for rooms and products whose images are unavailable.
- Added returning-guest lookup by email to prefill guest details during checkout.
- Added independently configurable scripts for booking and detail pages, including sanitization and CSP nonce support.

### Changed
- Reorganized the WordPress settings page into General, UI Settings, Custom Code, Analytics, and How to Use tabs, with shortcode copy and preview controls.
- Split the React frontend into independently loaded search, booking, room-list, and ticket-booking mounts to reduce unnecessary page initialization.
- Reorganized frontend code into feature, mount, and shared modules for reusable API, pricing, analytics, checkout, form, image, and styling logic.
- Enhanced grouped-room layouts, room cards, booking summaries, currency conversion, promo banners, and mobile responsiveness.

### Fixed
- Improved booking-status response validation and payment-return error handling.
- Improved debug logging without exposing payment tokens or sensitive guest data.
- Fixed guest lookup API handling and promo-banner behavior.

## [3.0.7] - 2026-06-21

### Fixed
- adding promo banner

## [3.0.6] - 2026-06-01

### Fixed
- Fixing version comparation
- Fixing no breakfast option

## [3.0.5] - 2026-05-16

### Fixed
- Fixing calendar placement
- Enhancing calendar UI

## [3.0.4] - 2026-04-15

### Fixed
- Fixing percentage guarantee
- Fixing more then 1 night guarantee

## [3.0.3] - 2026-01-24

### Fixed
- Fixing qty more then 1 bug

## [3.0.2] - 2025-12-20

### Fixed
- Making country origin optional
- Enhance checkin-checkout UI part

## [3.0.1] - 2025-11-08

### Fixed
- Auto select payment option on checkout page if only one payment option is available
- Fixed booking summary card layout on mobile
- Fixed extras layout on mobile

## [3.0] - 2025-10-23

### Added
- New selection for multiple room list view
- Button round customable
- Gradient color customable for header

### Fixed
- Fixed extend night bug

## [3.0-beta.2] - 2025-10-16
- Added color picker for UI colors.
- Added reset all UI colors button.
- Added reset per-field UI colors button.
- Added "How to use" tab to settings page.

## [3.0-beta.1] - 2025-10-15
- Initial release.
- Significant improvements have been made to the search and booking containers, providing a cleaner layout, improved responsiveness, and a more consistent user experience across devices.
- Introduced new admin settings to control layout and color schemes, including integration with WordPress color pickers. This allows site administrators to easily tailor the interface to match their brand identity.
- The booking flow has been simplified from a four-step process to three steps plus a payment step, reducing friction and improving the overall user journey.

---

How to update this changelog:
- Add a new section under `[Unreleased]` for changes you make.
- When releasing, move items from `[Unreleased]` into a new version section: `[x.y.z] - YYYY-MM-DD`.
- Group entries with these tags when possible: Added, Changed, Fixed, Removed.
