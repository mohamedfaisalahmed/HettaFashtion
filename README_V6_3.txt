Hetta Fashion V6.3
=================

Updates
-------
- Loader now displays the logo only.
- Replaced the home category symbols with high-resolution editorial image tiles.
- Added compact icon-first navigation and smaller footer logo.
- Refined light-mode contrast and responsive mobile layouts.
- Product cards now have favorite toggle and product-details shortcut.
- Product details use the saved product description, color variants, stock-aware quantity controls, and sale-price display.
- Removed the WhatsApp product-order button.
- Cart now includes related products, free-shipping progress, premium gift-wrap option, and admin-created discount codes.
- Checkout supports Cash on Delivery and manual e-wallet proof submission.
- E-wallet submissions are marked Under Review and displayed in Admin > Orders for verification.
- Admin can confirm or reject wallet payment submissions and inspect uploaded receipt images.
- Admin settings now include store wallet number, free-shipping threshold, shipping fee, and premium gift-wrap code.

Important prototype limitations
-------------------------------
This project is still a front-end/localStorage demo. Orders, coupons, settings, and uploaded payment receipts are stored in the visitor's browser only. They are NOT shared with the admin on another device and are NOT secure or persistent across browsers/devices.

For real launch, connect a backend/database and secure file storage. Payment status must only be marked Paid after independently verifying that the funds arrived in the merchant wallet. Never rely on the uploaded receipt image alone.
