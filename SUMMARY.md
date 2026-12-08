# Harsha Designs: summary, design spec, wireframe
## Business summary
- Business: home-based saree blouse tailoring in Barshi, owned by Harshala.
- Goals: show designs, explain pricing, receive orders by email.
- Audience (assumed, confirm with owner): women in Maharashtra wanting custom blouses.
- Features: gallery with front/back view, pricing, order form, free shipping note.
- Branding: no logo, so the name is set in plain type. Paithani-inspired traditional look.
- Tools: HTML, CSS, vanilla JavaScript; GitHub Pages or Vercel.
- Owner permission: [to be obtained]. Interview date and notes: [to be filled].

## Design spec
Couture-style direction from general knowledge; no designer website was inspected or copied.
- Layout: hero, ticker, gallery, Hindi statement, pricing, order call, footer. Max width 1180px; spacing about 8/24/32/88px. Fixed header, transparent to solid after 40px.
- Type: Cormorant Garamond 500/700 headings (48-104px, line height 1.1); Jost 500 body 18px/1.7; Rozha One for Hindi (32-58px). Normal letter spacing.
- Colour: plum #520A30, deep #37061F, hero #2F1B52, gold #D9B56D, ivory #F8EDDC, rose #B9828E, green #17483A. Button hover ivory.
- Imagery: arched frames, 4:5, double gold border, uncropped blouse photos.
- Motion: hero rise 1.4s cubic-bezier(.2,.7,.2,1), parallax, falling petals, 60s ticker, scroll reveal .8s, front/back fade .7s, hover zoom .9s. No cursor effect.
- Responsive: 760px breakpoint; menu button, one-column pricing, wrapped gallery.

## Wireframe
    Home:    [header][hero][ticker][3 designs][tagline][pricing][order][footer]
    Blouses: [header][5 designs][pricing][order][footer]
    About:   [header][story + tagline][order][footer]
    Order:   [header][form + email][footer]
