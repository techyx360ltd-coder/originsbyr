import { CONTACT_DETAILS } from "@/lib/data/contact";
import { PICKUP_LOCATION } from "@/lib/data/checkout";
import type { LegalSection } from "@/components/legal/legal-document";

export const LEGAL_UPDATED = "26 December 2026";

const contactLine = `${CONTACT_DETAILS.email} or ${CONTACT_DETAILS.phone}`;

export const TERMS_LEAD =
  "These terms explain how you can shop with Origins by R, place an order, and use this website.";

export const TERMS_SECTIONS: LegalSection[] = [
  {
    title: "Who these terms cover",
    paragraphs: [
      "Origins by R sells fashion and fashion accessories to customers in Nigeria and in the diaspora. By browsing this site, creating an account, or placing an order, you agree to these terms.",
      "If you do not agree, please do not use the site or place an order.",
    ],
  },
  {
    title: "Using the site",
    paragraphs: [
      "You may use the site to browse, save pieces, and buy for personal or gift use. Wholesale and bulk orders follow the wholesale process on this site.",
    ],
    bullets: [
      "Give accurate contact, delivery, and payment details.",
      "Keep your account details private if you create an account.",
      "Do not misuse the site, interfere with it, or try to access another customer's information.",
    ],
  },
  {
    title: "Products, prices, and currency",
    paragraphs: [
      "We describe each piece as carefully as we can, including colour, size, and fabric notes. Screen settings can change how a colour looks, and handmade or resist-dyed pieces can vary slightly from the photograph.",
      "Prices are shown in NGN, USD, GBP, EUR, or CAD. The currency you choose is the currency used for that visit and at checkout. We may change prices, and the price that applies is the one shown when you place the order.",
      "If a piece is listed in error, or is no longer available, we may cancel that part of the order and let you know.",
    ],
  },
  {
    title: "Orders and payment",
    paragraphs: [
      "You can check out as a guest or with an account. An order is confirmed when checkout accepts it and shows your order details.",
      "Checkout offers Paystack, card, Apple Pay, and PayPal. Payment is completed with the provider you choose. We do not ask you to send card details by email or message.",
      "Promo codes apply only when they are valid at checkout, and they cannot be exchanged for cash.",
    ],
  },
  {
    title: "Shipping, pickup, and returns",
    paragraphs: [
      `Delivery times, shipping fees, complimentary shipping, and pickup at ${PICKUP_LOCATION.name} are set out on the shipping and returns page.`,
      "Unworn items with tags attached can be returned or exchanged within 14 days of delivery. Start a return from the contact page and include your order details.",
      "Duties and import taxes on international orders are set by local customs and are not included in the product price.",
    ],
  },
  {
    title: "Accounts, reviews, and messages",
    paragraphs: [
      "An account is optional. You are responsible for the details you enter and for orders placed while you are signed in on your device.",
      "If you write a review or send a message, it should be honest and respectful. We may remove content that is abusive, misleading, or unrelated to the piece or the order.",
    ],
  },
  {
    title: "Our content",
    paragraphs: [
      "The Origins by R name, photographs, text, and site design belong to Origins by R or are used with permission. You may not copy them for commercial use without written consent.",
    ],
  },
  {
    title: "Liability",
    paragraphs: [
      "We work to keep the site accurate and available. We are not responsible for delays or losses caused by events outside our reasonable control, including courier disruption, customs holds, or a failure of your device or connection.",
      "Nothing in these terms limits rights you have under applicable consumer law.",
    ],
  },
  {
    title: "Changes and contact",
    paragraphs: [
      "We may update these terms. The date at the top of this page shows when they last changed.",
      `Questions about these terms can be sent to ${contactLine}, or through the contact page.`,
    ],
  },
];

export const PRIVACY_LEAD =
  "This policy explains what information Origins by R uses when you shop, contact us, or create an account.";

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    title: "Who we are",
    paragraphs: [
      `Origins by R is the shop responsible for the information described here. You can reach us at ${CONTACT_DETAILS.email}, on ${CONTACT_DETAILS.phone}, or through the contact page.`,
    ],
  },
  {
    title: "Information we use",
    paragraphs: [
      "We use the details you give us to run the shop and complete an order.",
    ],
    bullets: [
      "Contact and delivery details, such as your name, email, phone number, and address.",
      "Order details, including the pieces, sizes, colours, currency, and promo code you choose.",
      "Account details, if you sign in with an email or with Google.",
      "Messages you send through the contact form, including the subject and phone number if you add one.",
      "The email address you enter for the newsletter.",
      "Reviews you write, including the name and location you choose to show.",
    ],
  },
  {
    title: "Information kept on your device",
    paragraphs: [
      "Some choices stay in your browser so the shop remembers them on your next visit. This includes your cart, wishlist, currency, light or dark mode, recently viewed pieces, and whether you are signed in.",
      "You can clear this information by clearing site data in your browser. Doing so signs you out and empties the saved cart and wishlist on that device.",
    ],
  },
  {
    title: "Try-on photos",
    paragraphs: [
      "If you use try-on, the photo stays on your device. It is used only to preview a piece beside you, and it is not uploaded with your order.",
    ],
  },
  {
    title: "How we use information",
    bullets: [
      "To process orders, arrange delivery or pickup, and handle returns.",
      "To answer questions about sizing, an order, wholesale, or a return.",
      "To send newsletter offers if you sign up.",
      "To remember your cart, wishlist, and display preferences.",
      "To keep the site working and to prevent misuse.",
    ],
  },
  {
    title: "Payment",
    paragraphs: [
      "Checkout offers Paystack, card, Apple Pay, and PayPal. Card and wallet details are entered with the payment provider, not stored as a full card number on this site.",
    ],
  },
  {
    title: "Who we share information with",
    paragraphs: [
      "We share order details only as needed to fulfil the purchase. That can include a payment provider, a delivery partner, and the pickup location when you choose to collect an order.",
      "We do not sell your personal information.",
    ],
  },
  {
    title: "How long we keep it",
    paragraphs: [
      "Order and contact records are kept for as long as needed to complete the order, handle a return, and meet accounting or legal requirements. Newsletter details are kept until you ask to be removed. Browser storage stays on your device until you clear it.",
    ],
  },
  {
    title: "Your choices",
    paragraphs: [
      "You can ask to see, correct, or delete personal information we hold, or ask us to stop sending the newsletter. Contact us and we will respond within a reasonable time.",
      "Customers in Nigeria, and customers in the UK, Europe, Canada, and elsewhere, may also have rights under local privacy law. We will honour a valid request that applies to you.",
    ],
  },
  {
    title: "Children",
    paragraphs: [
      "This shop is intended for adults buying fashion. We do not knowingly collect personal information from children.",
    ],
  },
  {
    title: "Changes and contact",
    paragraphs: [
      "We may update this policy. The date at the top of this page shows when it last changed.",
      `Privacy questions can be sent to ${contactLine}.`,
    ],
  },
];

export const ACCESSIBILITY_LEAD =
  "Origins by R aims to make this shop usable for as many people as possible, including customers who use a keyboard, a screen reader, or magnification.";

export const ACCESSIBILITY_SECTIONS: LegalSection[] = [
  {
    title: "Our commitment",
    paragraphs: [
      "We want you to browse the collection, choose a size and colour, and check out without unnecessary barriers. We aim to follow WCAG 2.2 Level AA where we can, and we keep improving the site as we build it.",
    ],
  },
  {
    title: "What the site supports",
    bullets: [
      "Text that can be resized in the browser.",
      "Light and dark modes, including a choice that follows your device setting.",
      "Visible focus styles on buttons, links, and form fields.",
      "Labels and error messages on checkout, contact, account, and newsletter forms.",
      "Alternative text on product images.",
      "Prices in the currency you choose, with the amount written in text.",
    ],
  },
  {
    title: "Shopping with a keyboard or screen reader",
    paragraphs: [
      "You can move through the header, shop, product pages, cart, and checkout with a keyboard. Dialogs such as quick view, the cart, and the account panel can be closed with the Escape key.",
      "Size and colour choices are presented as selectable options. If a piece needs a size or colour before it can be added, the page asks for that choice.",
    ],
  },
  {
    title: "Where we are still improving",
    paragraphs: [
      "Some motion, image galleries, and third-party pages, such as a payment provider or a social network, may be harder to use. If a step blocks you, contact us and we will help you complete the order or find the information another way.",
    ],
  },
  {
    title: "Tell us about a barrier",
    paragraphs: [
      `If something on this site is difficult to use, write to ${CONTACT_DETAILS.email} or call ${CONTACT_DETAILS.phone}. Please include the page address and what you were trying to do. We aim to reply during ${CONTACT_DETAILS.hours}.`,
    ],
  },
];

export const LEGAL_RELATED = {
  terms: [
    { label: "Privacy policy", href: "/privacy" },
    { label: "Accessibility", href: "/accessibility" },
    { label: "Shipping and returns", href: "/shipping-and-returns" },
  ],
  privacy: [
    { label: "Terms of service", href: "/terms" },
    { label: "Accessibility", href: "/accessibility" },
    { label: "Contact us", href: "/contact" },
  ],
  accessibility: [
    { label: "Terms of service", href: "/terms" },
    { label: "Privacy policy", href: "/privacy" },
    { label: "Contact us", href: "/contact" },
  ],
};
