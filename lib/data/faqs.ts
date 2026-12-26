export type FaqItem = {
  question: string;
  answer: string;
};

export type FaqSection = {
  id: string;
  label: string;
  items: FaqItem[];
};

export const FAQ_SECTIONS: FaqSection[] = [
  {
    id: "orders",
    label: "Orders",
    items: [
      {
        question: "Do I need an account to place an order?",
        answer:
          "No. You can check out as a guest. Enter your contact and delivery details, then complete payment.",
      },
      {
        question: "Which currencies can I shop in?",
        answer:
          "You can view prices and pay in NGN, USD, GBP, EUR, or CAD. Use the currency selector in the header or footer to switch.",
      },
      {
        question: "How do I use a promo code?",
        answer:
          "Enter the code at checkout before you pay. The discount is applied to your order total if the code is valid.",
      },
      {
        question: "Can I change or cancel an order?",
        answer:
          "Contact us as soon as you can with your order details. If the order has not been prepared or shipped, we will help where we can.",
      },
    ],
  },
  {
    id: "shipping",
    label: "Shipping",
    items: [
      {
        question: "Where do you deliver?",
        answer:
          "We deliver across Nigeria and to customers in the diaspora, including the UK, US, Canada, and Europe.",
      },
      {
        question: "How long does delivery take?",
        answer:
          "Lagos is usually 1–3 business days. The rest of Nigeria is usually 3–5 business days. The UK, US, Canada, and Europe are usually 5–10 business days.",
      },
      {
        question: "When is shipping free?",
        answer:
          "Shipping is complimentary on orders over ₦150,000. Below that, the shipping fee is calculated at checkout from your delivery address.",
      },
      {
        question: "Can I pick up my order?",
        answer:
          "Yes. Choose pickup at checkout. Pickup is free, and the order is usually ready in 24 hours.",
      },
      {
        question: "Will I pay duties on an international order?",
        answer:
          "Duties and import taxes may apply, depending on the destination country. These charges are set by local customs and are not included in the product price.",
      },
    ],
  },
  {
    id: "returns",
    label: "Returns",
    items: [
      {
        question: "What is your return window?",
        answer:
          "Unworn items with tags attached can be returned within 14 days of delivery.",
      },
      {
        question: "Can I exchange for another size?",
        answer:
          "Yes. Contact us within 14 days of delivery with the piece, the size you received, and the size you need. The item should be unworn, with tags attached.",
      },
      {
        question: "How do I start a return?",
        answer:
          "Send a message from the contact page with the subject Returns and exchanges. Include your order details and we will guide you through the next step.",
      },
    ],
  },
  {
    id: "sizing",
    label: "Sizing",
    items: [
      {
        question: "What sizes do you offer?",
        answer:
          "Most apparel is available from S to 3XL. Some caps, purses, and watches are one size.",
      },
      {
        question: "How do I choose my size?",
        answer:
          "Check the size guide on the product page, or open the full size chart for garment and body measurements in inches and centimetres.",
      },
      {
        question: "What if I am between sizes?",
        answer:
          "If you prefer a closer fit, choose the smaller size. If you prefer more ease, choose the larger size. Contact us with your measurements if you would like help.",
      },
    ],
  },
  {
    id: "wholesale",
    label: "Wholesale",
    items: [
      {
        question: "Do you take wholesale orders?",
        answer:
          "Yes. Boutiques, events, and groups can order in bulk. The minimum is 10 pieces per collection.",
      },
      {
        question: "How do I request a wholesale quote?",
        answer:
          "Send the styles, quantities, sizes, and colours you want from the wholesale page or the contact form. We will confirm availability and send a quote.",
      },
    ],
  },
];
