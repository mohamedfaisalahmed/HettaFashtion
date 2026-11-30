HETTA FASHION V6.1 — FRONTEND DEVELOPMENT BUILD


V6.1 updates requested:
1. Bilingual Arabic/English switch remains available in the header and is also in the account three-dot menu.
2. The three-dot account menu now includes account/profile, orders, wishlist, order tracking, sign-in/register for guests, sign-out for signed-in demo users, and language switching. The admin dashboard is not linked from customer navigation.
3. Navigation dropdowns are hover/focus-only and close when the pointer leaves; the account menu opens on click.
4. Search suggestions and shop results now match all query words across product name, description, category, keywords, color, material, sizes, tags and features, not only the exact product title.
5. Product detail pages include a WhatsApp order action. Configure the store WhatsApp number in Admin > Store Settings; the order message includes product, quantity, price and product link.
6. Admin interface customization remains form-based (sections, images and text), as requested; no drag-and-drop editor is selected.

What's updated in this V6 build:
1. Customer account UI:
   - Login accepts a username OR email address.
   - Registration collects a separate username and email address.
   - Username and email duplicate checks in the local demo data.
   - Password confirmation and show/hide for both password fields.
   - Clear validation and error messages.
2. Product admin:
   - Add and edit products.
   - Show/hide products on the storefront.
   - Duplicate and delete products with confirmation.
   - Multiple image uploads (up to 5 new images, 1 MB per image).
   - Search products and JSON import/export.
   - Product metadata includes colors, material, sizes, descriptions and stock.
3. Storefront:
   - Hidden admin products are filtered out of storefront product results.
   - Existing V5 pages, visual design, navigation and demo features are retained.

IMPORTANT LIMITATIONS — NOT PRODUCTION READY:
- This package is still a static frontend prototype. Customer accounts, passwords,
  product changes, orders and design settings are stored in browser localStorage.
- LocalStorage is per browser/device and is NOT a central database. Products added
  on one device will not automatically appear on another device.
- Demo passwords are stored in browser storage and are NOT secure.
- Admin page access uses a client-side demo session marker and can be bypassed. The unified login page is only a navigation convenience, not production security.
- Image uploads are stored as data URLs in localStorage and are subject to browser
  storage limits.
- No real backend, database, server-side authentication, employee roles, payments,
  shipping integration, or secure audit log is included yet.
- Do not use real customer data or real passwords and do not launch this package
  as a live commerce site until a backend and secure authentication are connected.

Run:
Open index.html using VS Code Live Server or another local web server.
Do not open the files directly with file:// because product fetch requires a server.

Unified login (customer and admin): open login.html.
Admin demo username: admin
Admin demo password: HF-Admin-2026!
The admin is redirected to admin.html; normal customers are redirected to their customer account.
The old admin-login.html address redirects to the unified login page.
Replace this training credential with server-side authentication before deployment.


V6.2 UI UPDATE
- Added luxury black/white/gold/silver visual system with dark/light mode.
- Added custom Hetta logo variants, animated loading screen and shipping ticker.
- Added five-image animated homepage hero, expanded category cards, glass-effect benefits and About section.
- Store design and general settings remain browser-local (localStorage) in this frontend demo. Cross-device/live updates require a backend/CMS; existing backend integration points were not changed.
