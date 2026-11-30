HETTA FASHION FRONTEND - UPDATED RELEASE

Open index.html through VS Code Live Server or another local web server.

Updates included:
- Arabic/English toggle with RTL/LTR switching and persisted language preference.
- Expanded Shop, Categories and Help menus; admin is removed from customer navigation.
- Smart product search matches name, description, category, color, material and keywords in Arabic/English.
- Richer product metadata fields in assets/products.json.
- Product-level WhatsApp order CTA. Configure the WhatsApp number in localStorage key hf_whatsapp_number (international digits only, e.g. Egypt 20...).
- Separate admin-login.html and session gate for admin pages. Demo password: HF-Admin-2026!
- Improved registration form with confirm-password, phone, show-password and Google/Facebook OAuth placeholders.

IMPORTANT PRODUCTION NOTES:
This is still a frontend prototype. The demo admin gate and localStorage accounts are NOT secure authentication. Never deploy as a live shop until admin/customer authentication, sessions, product data, orders, payment, WhatsApp number and authorization are moved to a secure backend. Google/Facebook require OAuth credentials and server callbacks. WhatsApp order opens a prefilled message; the merchant phone must be configured.


Hetta Fashion V3 updates:
- Navigation dropdowns open on hover/focus and close on mouse leave.
- Added quick hamburger menu beside account actions with shopping, account, orders, tracking, wishlist, cart, language and conditional sign-out links.
- Sign-out is shown only when a local demo customer session exists.
- Customer auth remains demo/localStorage only; implement secure backend authentication before production.

Hetta Fashion V4 fixes:
- Keeps only one quick-menu trigger.
- Login/register appears only when signed out; sign out appears only with a valid demo account session.
- CSS now respects the hidden attribute for menu options.

Hetta Fashion V5:
- Removed the injected redundant hamburger/three-line quick-menu control from the customer toolbar.
- Kept the main navigation dropdowns hover/focus based.
- Admin login now requires BOTH username "admin" and the configured training password.
- Admin dashboard pages require the exact admin session marker created only after successful admin login.
- This remains a frontend training gate; production security requires server-side authentication and authorization.
