# 7 Senses Digital Menu — Project and Interview Guide

## 1. Explain it simply

7 Senses is a static digital menu for a multi-cuisine restaurant. It has separate pages for the welcome experience, full menu, signature dishes and a Google review landing page. Customers can search for dishes, filter menu items, switch between English and Telugu display, and browse the signature dishes.

It is a client-side menu and brand experience—not an online ordering, payment, POS or admin-management system.

Interview introduction:

> “I built a static bilingual digital menu for 7 Senses using HTML, CSS and JavaScript. I kept the restaurant menu in a central data file and reused it to render the menu and signature-dish listings. I added search, food filters, theme selection, language preference persistence and responsive page navigation. The site is static, so it does not submit orders or manage restaurant inventory.”

## 2. Customer journey

1. Customer scans a QR code or opens the site.
2. The welcome page introduces the restaurant identity and selected signature dishes.
3. The visitor opens the full menu or signature-dishes page.
4. Menu content is generated from `menu-data.js`, not separately duplicated across pages.
5. Search matches English and Telugu names/categories.
6. Veg/Non-Veg/Spicy filters narrow visible choices.
7. Language and theme preferences are saved in browser local storage.
8. The review page can direct visitors to the official Google review destination when the restaurant supplies the verified link.

## 3. Technology and file roles

| File/technology | Role |
| --- | --- |
| HTML | Separate customer-facing pages |
| CSS | Shared responsive layout and visual themes |
| JavaScript | Menu rendering, search, filtering, navigation, language/theme persistence |
| `menu-data.js` | Canonical category and dish data |
| `menu.js` | Full menu page behavior |
| `specials.js` | Signature dishes extracted from menu markers |
| `app.js` | Homepage category and signature previews |
| `language.js` | Language preference and display behavior |
| `theme.js` / `theme.css` | Four selectable visual themes |
| `review.js` | Review landing-page interactions |
| `assets/` | Brand and food images |

## 4. Design and data decisions

- The menu data is the source of truth for dish names, Telugu labels, prices, categories, food type and special/spicy markers.
- Signature dishes are derived from the menu's special markers, which avoids maintaining a separate list of dish details.
- Search uses both English and Telugu values.
- Missing category or dish images fall back to a branded placeholder.
- Four themes allow the visitor to select Standard, Dark, Saffron or Ocean styling.
- Navigation uses separate pages and regular same-tab links.

## 5. Run and verify

This is a static website; npm is not required. From the repository root:

```bash
python -m http.server 5500
```

Open `http://localhost:5500` in a browser. The implementation audit lists syntax/markup checks already documented and distinguishes those from visual verification on real devices.

## 6. Interview questions

**Why keep one menu data file?**  
It avoids inconsistent prices or names between the menu, homepage preview and signature page.

**How do the signature dishes appear?**  
The site reads the special marker from each menu item and uses those records to render the signature list.

**How does local storage help?**  
It remembers the user's selected language and theme across visits/pages on the same browser. It is not a user account or cloud database.

**Why does the review button remain inactive?**  
The official Google review URL must be supplied and verified by the restaurant. Guessing it could send customers to the wrong business profile.

**Does the site process orders?**  
No. It is a menu-browsing experience. It does not include payment, ordering, billing, inventory or an admin backend.

**How would you add live menu editing?**  
Create an authenticated owner interface and server-side API/database with validation and audit history. Do not expose a database credential in frontend JavaScript.

## 7. Suggested demonstration

1. Show the home page and signature previews.
2. Open the full menu and demonstrate English/Telugu search.
3. Apply Veg/Non-Veg/Spicy filters.
4. Switch language and theme, then refresh to show preference persistence.
5. Open the review page and explain why the official destination requires owner verification.
6. Show how `menu-data.js` controls the pages and explain why the site does not submit orders.

## 8. Launch checklist

Before publication, cross-check every name and price against the latest owner-approved menu. Verify phone/WhatsApp details and social accounts with the restaurant. Add only approved images. Activate the Google review destination only after confirming the exact official review URL. Complete final mobile/desktop visual checks on real browsers.

## 9. Honest limitations

The application is a static catalogue. There is no order-processing backend, online payment, admin editor, live stock check or automatic Google review API integration. Browser storage is local to the visitor's device. A code/syntax check does not replace visual testing on actual phones and desktops.
