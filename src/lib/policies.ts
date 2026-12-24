import { site } from "./site";

export type Policy = {
  slug: string;
  title: string;
  description: string;
  intro: string;
  sections: { heading: string; body: string[] }[];
};

export const policiesUpdated = "24 December 2026";

const contact = `Message or call us on ${site.phoneDisplay}${site.email ? `, or email ${site.email}` : ""}.`;

export const policies: Policy[] = [
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    description: "What information NaamCraft collects when you order a personalised gift, how we use it and how to have it deleted.",
    intro: "This page explains what information we collect when you use our website or order a gift, and what we do with it.",
    sections: [
      {
        heading: "What we collect",
        body: [
          "When you place an order we collect your name, phone number and delivery address, any note you write, and the design you made, including the text and any picture you upload.",
          "If you message us on WhatsApp or call us, we also see your number and what you send us.",
          "We do not ask for bank card details on this website.",
        ],
      },
      {
        heading: "How we use it",
        body: [
          "We use your information to confirm, print and deliver your order, to answer your questions and to sort out any problem with your gift.",
          "We do not sell your information. We will not use your uploaded picture in our advertising unless you agree first.",
        ],
      },
      {
        heading: "Who we share it with",
        body: [
          "We give the courier the name, phone number and address needed to deliver your parcel. Anyone who helps us print your order sees the design.",
          "Our website and order system run on hosting companies' servers, which may be outside Pakistan. WhatsApp messages are also handled by WhatsApp under its own privacy policy.",
          "We may share information if the law requires it.",
        ],
      },
      {
        heading: "Cookies and outside services",
        body: [
          "We do not set advertising or tracking cookies.",
          "Some pictures load from Pexels, and the design studio loads fonts from Google. As with any website, these services receive your IP address when your browser loads their files.",
        ],
      },
      {
        heading: "How long we keep it",
        body: [
          "We keep order details and designs for as long as we need them to complete your order, handle complaints and keep business records.",
          "You can ask us to show, correct or delete your information at any time. We will do so unless we must keep it by law.",
        ],
      },
      {
        heading: "Children",
        body: ["Orders should be placed by an adult. If a child has sent us information, a parent or guardian can ask us to delete it."],
      },
      { heading: "Contact us", body: [contact] },
    ],
  },
  {
    slug: "terms",
    title: "Terms & Conditions",
    description: "The terms for ordering personalised gifts from NaamCraft, including designs, prices, payment and delivery.",
    intro: "These terms apply when you use this website or order from us. Please read them before you order.",
    sections: [
      {
        heading: "Orders",
        body: [
          "Placing an order on the website sends us your request. The order is confirmed once we have agreed the design, price, delivery charge and payment with you.",
          "Please check the spelling, colour, size and address carefully. We print what you approve.",
        ],
      },
      {
        heading: "Prices and payment",
        body: [
          "Prices are in Pakistani rupees. Where no price is shown, we tell you the price before you confirm.",
          "We agree the payment method with you when we confirm the order.",
        ],
      },
      {
        heading: "Previews and colours",
        body: ["The preview shows how your design will look. Printed colours, size and position may differ slightly from your screen."],
      },
      {
        heading: "Your pictures and text",
        body: [
          "Only upload pictures and text you own or have permission to use. You are responsible for the content you send us, and you allow us to use it to make your order.",
          "We may refuse designs that are unlawful, hateful, obscene or that copy someone else's brand or artwork without permission.",
        ],
      },
      {
        heading: "Changes and cancellation",
        body: ["You can change or cancel an order before printing starts. After that we cannot cancel it, because the item is made only for you."],
      },
      {
        heading: "Delivery and refunds",
        body: ["Our Shipping Policy and Refund Policy are part of these terms."],
      },
      {
        heading: "Law",
        body: ["These terms follow the laws of Pakistan. Nothing here takes away rights you have under consumer protection law."],
      },
      { heading: "Contact us", body: [contact] },
    ],
  },
  {
    slug: "refund-policy",
    title: "Refund Policy",
    description: "When NaamCraft replaces or refunds a personalised gift, and how to report a damaged or incorrect item.",
    intro: "Every item is printed for one person, so returns work differently from an ordinary shop. If we make a mistake, we will put it right.",
    sections: [
      {
        heading: "When we replace or refund",
        body: ["We will replace the item or refund you if it arrives damaged or faulty, if it is the wrong product, size or colour, or if the print is different from the design you approved."],
      },
      {
        heading: "How to report a problem",
        body: [
          "Send us your order number and clear photos of the item and packaging on WhatsApp within 7 days of delivery.",
          "If we need the item back because of our mistake, we will cover the return cost.",
        ],
      },
      {
        heading: "What we cannot take back",
        body: ["We cannot accept returns for a change of mind, a spelling mistake in the design you approved, a wrong size you chose, or small differences in colour between the screen and the print."],
      },
      {
        heading: "Cancelling an order",
        body: ["If you cancel before printing starts, we refund anything you have paid. Once printing has started, the order cannot be cancelled."],
      },
      {
        heading: "Refund timing",
        body: ["After we approve a refund, we send it by the method we agree with you, normally within 7 working days."],
      },
      { heading: "Contact us", body: [contact] },
    ],
  },
  {
    slug: "shipping-policy",
    title: "Shipping Policy",
    description: "Delivery times, charges and what happens if a NaamCraft parcel is late or cannot be delivered in Pakistan.",
    intro: "We deliver personalised gifts across Pakistan by courier.",
    sections: [
      {
        heading: "Delivery times",
        body: [
          "Delivery usually takes 3 to 7 working days after you approve the design, depending on your city. The Delivery page lists times for major cities.",
          "These are estimates. Public holidays, weather, busy seasons and remote areas can add time. If you need a gift by a certain date, tell us before you order.",
        ],
      },
      {
        heading: "Delivery charges",
        body: ["The charge depends on the size of the order and the destination. We tell you the amount before you confirm."],
      },
      {
        heading: "Address and phone number",
        body: ["Please give a full address and a working phone number so the courier can reach you. If a parcel comes back because the details were wrong or nobody was available, sending it again may cost extra."],
      },
      {
        heading: "Late, lost or damaged parcels",
        body: ["If your parcel is late, message us and we will check with the courier. If it is lost or arrives damaged, we will replace or refund it under our Refund Policy."],
      },
      { heading: "Contact us", body: [contact] },
    ],
  },
];
