# Project architecture decisions

- Keep subscription state and billing rules in `SubscriptionContext`; expose subscription plan controls only through `FeaturedShop` so current entitlements remain stable while the shop becomes the sole management interface.
- Keep the Solar System's astronomy catalogues and exploration state local to its viewer experience, with schematic positions and approximate or uncertain distances explicitly labeled, so educational views do not imply precision ephemerides.
- Keep the Night Sky Observatory catalogue and selection state local to its viewer, map objects from fixed RA/Dec coordinates, and label approximate distances or visual scaling so the sky is not mistaken for a precision ephemeris.
- Keep Staminac Olympiad presentation and registration controls in a self-contained homepage section; only present registration as submitted when an explicit organizer destination receives it.
