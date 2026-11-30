# Shiven Goomer — Shopify Store

A native Shopify Online Store 2.0 theme built with Liquid, JSON templates, CSS, and vanilla JavaScript. Created by **Shiven Goomer**. Theme source code only; no storefront has been hosted or deployed.

## Included

- Editable announcement, header, navigation, footer, hero, collection cards, featured products, brand story, and newsletter sections.
- Product pages with native variant selection, quantity, add-to-cart, product media, structured data, and accelerated checkout.
- Collections with sorting and pagination; collection directory; search; cart with quantity updates, removal, order notes, discounts, and Shopify checkout.
- Standard content pages, contact form, blog, articles, comments, password page, and 404 page.
- Shopify customer-account links when enabled, native newsletter signup, responsive navigation, and accessible form labels.

## Use the code

Upload the supplied theme ZIP through Shopify admin → Online Store → Themes → Import theme → Upload ZIP file when you choose to use it. The archive contains theme folders at its root.

Or install Shopify CLI and run `shopify theme dev --store your-store.myshopify.com` from this folder for a development preview. This connects to a Shopify store; it has not been run for this task.

Set the store name, logo, and colors in the theme editor. Defaults use **Shiven Goomer**. Add real products and collections in Shopify admin, select collections in homepage sections, and configure navigation. Create a Contact page and assign the `page.contact` template. Enable customer accounts and configure shipping, taxes, and payments in Shopify admin. Empty stores show placeholders, not invented products or reviews.

Shopify supplies catalog data, customer records, form processing, cart, and checkout. These Liquid files require Shopify to render; they are not a standalone HTML application. No API keys, dependencies, build output, or WordPress/React code are included.

## Source assets

Three supplied banner images are retained from the original `codewithsadee/anon-ecommerce-website` project. Its original README described the project as free to use with no license file. The old static site, popups, simulated purchase notifications, social links, demo screenshots, and unused assets have been removed; the original Git history is preserved. Theme code and storefront branding were rebuilt for Shiven Goomer.

## Validation

No Shopify store connection, deployment, hosting, or browser test was performed. Theme code has not been validated against a live Shopify store.
