import type { CategorySlug, OccasionSlug } from "./data";

/** Search titles, descriptions and longer copy. Keys for products are backend product ids. */
export const productSeo: Record<string, { title: string; heading: string; text: string }> = {
  tshirts_v_neck: { title: "Custom V-Neck T-Shirt Printing with Name in Pakistan", heading: "Custom V-neck T-shirt", text: "Put a name, a joke or your own artwork on the front of a V-neck T-shirt. It works for birthdays, friend groups and matching family shirts. Check the size of a T-shirt they already wear before you choose." },
  tshirts_polo: { title: "Custom Polo Shirts with Name or Logo in Pakistan", heading: "Custom polo shirt", text: "A polo with a small print on the chest. Use a name or initials for a gift, or upload a logo for a team, shop or event. Short text reads best at this size." },
  mugs: { title: "Custom Name Mug Printing in Pakistan", heading: "Custom name mug", text: "A white mug printed with a name, a short message or your own picture. An easy gift for a colleague, a teacher or anyone who starts the day with chai." },
  keychains: { title: "Custom Name Keychains in Pakistan", heading: "Custom name keychain", text: "A round keychain with a name or a small design. Good for a new car or house, party favours, or a small extra inside a bigger gift. Keep the text to one or two words so it stays readable." },
  name_plates: { title: "Custom Name Plates for Doors and Desks in Pakistan", heading: "Custom name plate", text: "A framed name plate for a front door, a child's bedroom or an office desk. Add a family name, a job title or a welcome message, in English or Urdu." },
  caps: { title: "Custom Caps with Name or Logo in Pakistan", heading: "Custom cap", text: "A cap printed on the front with a name, a team or your own logo. Short names and simple designs look strongest from a distance." },
  tea_coasters: { title: "Personalised Tea Coasters in Pakistan", heading: "Personalised tea coaster", text: "A coaster with a name or a line of text for the chai drinker in the family. Give one on its own, or match it with a printed mug." },
  hoodies: { title: "Custom Hoodies with Name Printing in Pakistan", heading: "Custom hoodie", text: "A hoodie with a large print on the back. Add a name, a class year or your own artwork. A favourite for winter birthdays, university groups and friends who want to match." },
  tote_bags: { title: "Custom Printed Tote Bags in Pakistan", heading: "Custom tote bag", text: "A tote bag printed with a name and a cute design, handy for university, groceries or a day out. It can also replace the gift wrap: put the rest of the present inside." },
  diaries: { title: "Personalised Diaries with Name in Pakistan", heading: "Personalised diary", text: "A diary with their name on the cover. A thoughtful gift for students, teachers and anyone starting the new year with a plan." },
};

export const categorySeo: Record<CategorySlug, { title: string; heading: string; text: string }> = {
  apparel: { title: "Custom T-Shirts, Hoodies, Polos & Caps in Pakistan", heading: "Custom T-shirts, hoodies and caps", text: "Clothes printed with a name, a design or your own artwork. Order one for a birthday or a set for the whole group. Tell us each size and name on WhatsApp and we will check the list with you before printing." },
  drinkware: { title: "Custom Mugs & Coasters with Name in Pakistan", heading: "Custom mugs and coasters", text: "Mugs and coasters with a name, a message or your own picture. Useful every day, easy to post, and right for almost anyone on your list." },
  accessories: { title: "Custom Name Keychains Online in Pakistan", heading: "Custom keychains", text: "Small gifts with a name on them. Order a single keychain, or one for every guest at a birthday or wedding." },
  home: { title: "Custom Name Plates for Home & Office in Pakistan", heading: "Custom name plates", text: "Name plates for front doors, bedrooms and desks. A good gift for a new home, a new baby or a new job." },
  "bags-diaries": { title: "Custom Tote Bags & Diaries with Name in Pakistan", heading: "Custom tote bags and diaries", text: "Totes and diaries printed with a name and a cute design, for students, teachers and anyone who is always carrying something." },
};

export const occasionTips: Record<OccasionSlug, { q: string; a: string }[]> = {
  "new-year": [
    { q: "What is a good personalised New Year gift?", a: "A diary with their name is the classic choice. Mugs and coasters with a New Year print suit colleagues and neighbours." },
    { q: "When should I order for New Year?", a: "Delivery usually takes 3 to 7 working days after you approve the design. If you are close to the date, message us first and we will tell you what is possible." },
  ],
  birthday: [
    { q: "What can I print for a birthday?", a: "A name with an age or a nickname always works. You can also use a private joke, or upload a drawing or picture." },
    { q: "Which gift is best if I don't know their size?", a: "Choose a mug, tote bag, diary, keychain or cap. None of them need a clothing size." },
  ],
  "love-wedding": [
    { q: "What do couples like to have printed?", a: "Both names and the wedding date is the most popular idea. Matching mugs or a name plate for their new home work well." },
    { q: "Can I order small gifts for wedding guests?", a: "Yes. Keychains and coasters are easy to hand out. Send us the quantity and names on WhatsApp for a price." },
  ],
  "eid-ramadan": [
    { q: "What are good personalised Eid gifts?", a: "Mugs with a moon or lantern design, name plates for the family home, and small keychains for children to go with their Eidi." },
    { q: "How early should I order for Eid?", a: "Couriers get busy in the last week of Ramadan and close over the holiday. Try to approve your design at least two weeks before Eid." },
  ],
  family: [
    { q: "What can I give parents who say they need nothing?", a: "Something they already use, with a name on it: a chai mug, a coaster or a name plate for the front door." },
    { q: "Can we order matching family T-shirts?", a: "Yes. Send us each person's name and size, and we will confirm the full list with you before printing." },
  ],
};

export type Guide = { slug: string; title: string; description: string; published: string; image: string; tile: string; sections: { heading: string; body: string[]; links?: { href: string; label: string }[] }[] };

export const guides: Guide[] = [
  {
    slug: "personalised-birthday-gift-ideas-pakistan",
    title: "Personalised birthday gift ideas for everyone on your list",
    description: "Birthday gift ideas for him, her, parents, friends and children in Pakistan, with what to print on each one.",
    published: "2026-12-24",
    image: "/cut/tshirts_v_neck-2.webp",
    tile: "#FFC9DA",
    sections: [
      { heading: "For a best friend", body: ["Friends are the easiest people to print for, because you share jokes nobody else understands. Put one on a hoodie or a mug. If you can't think of a line, use the nickname only your group uses."], links: [{ href: "/gifts/hoodies", label: "Custom hoodie" }, { href: "/gifts/mugs", label: "Custom mug" }] },
      { heading: "For her", body: ["A tote bag or diary with her name is useful every day and needs no clothing size. Choose a design that fits her: a cat, a daisy or a rainbow. Then put a smaller gift inside the bag."], links: [{ href: "/gifts/tote_bags", label: "Custom tote bag" }, { href: "/gifts/diaries", label: "Personalised diary" }] },
      { heading: "For him", body: ["Keep it simple. A cap with a short name or his cricket team's name, or a polo with small initials on the chest, will get worn more often than a loud print."], links: [{ href: "/gifts/caps", label: "Custom cap" }, { href: "/gifts/tshirts_polo", label: "Custom polo" }] },
      { heading: "For parents", body: ["Most parents say they don't need anything. Upgrade something they already use: a chai mug, a coaster beside their chair, or a name plate for the front door."], links: [{ href: "/gifts/name_plates", label: "Name plate" }, { href: "/gifts/tea_coasters", label: "Tea coaster" }] },
      { heading: "For children", body: ["Children love seeing their own name. A name plate for the bedroom door or a keychain for the school bag are both good first choices."], links: [{ href: "/gifts/keychains", label: "Name keychain" }] },
    ],
  },
  {
    slug: "how-to-design-a-custom-gift",
    title: "How to design a custom gift that prints well",
    description: "Simple tips for choosing the text, font, colours and picture for a custom mug, T-shirt or cap.",
    published: "2026-12-24",
    image: "/cut/mugs-5.webp",
    tile: "#C9DEFB",
    sections: [
      { heading: "Use fewer words", body: ["The print area on a mug or keychain is small, so every extra word makes the letters smaller. One name, or a line of up to four words, usually reads best. Hoodies and T-shirts can hold a little more."] },
      { heading: "Pick a font that can be read", body: ["Handwriting fonts look warm with short names. For a longer message or a job title, choose a plain, bold font. Type the real name in the design studio, because some letters look very different from one font to another."] },
      { heading: "Choose strong colours", body: ["Dark or bright text shows up on white products. Pale yellow and light grey can almost disappear. On a coloured T-shirt, check that the text is much lighter or much darker than the fabric."] },
      { heading: "Upload a good picture", body: ["Send the original photo rather than a screenshot or a picture that has been forwarded many times. A PNG with a transparent background is best for a logo. Only use artwork that you own or have permission to print."] },
      { heading: "Check the spelling twice", body: ["Many names have more than one spelling: Ayesha or Aisha, Mohammad or Muhammad. Ask someone in the family if you are not sure. We will show you the details again on WhatsApp before we print."], links: [{ href: "/customise", label: "Open the design studio" }] },
    ],
  },
  {
    slug: "personalised-wedding-gift-ideas-pakistan",
    title: "Personalised wedding gifts for couples and guests",
    description: "Wedding gift ideas for a couple's new home, the wedding party and guests, plus how early to order in Pakistan.",
    published: "2026-12-24",
    image: "/cut/keychains-3.webp",
    tile: "#C3EADB",
    sections: [
      { heading: "For the couple's new home", body: ["A name plate with their shared family name is something they are unlikely to buy for themselves. Two mugs, one for each name, are a lighter choice when you want to spend less."], links: [{ href: "/gifts/name_plates", label: "Name plate" }, { href: "/gifts/mugs", label: "Name mugs" }] },
      { heading: "For the mehndi and dholki", body: ["Matching T-shirts or totes make the group photos and are useful afterwards. Print the couple's names or a line from the family joke of the year. Collect everyone's size in one message before you order."], links: [{ href: "/category/apparel", label: "T-shirts and hoodies" }, { href: "/gifts/tote_bags", label: "Tote bags" }] },
      { heading: "For guests", body: ["Choose something small that fits in a pocket. Keychains and coasters with the names and date are easy to hand out at the door."], links: [{ href: "/gifts/keychains", label: "Keychains" }, { href: "/gifts/tea_coasters", label: "Coasters" }] },
      { heading: "When to order", body: ["Wedding season is busy for printers and couriers. For a single gift, allow two weeks. For guest gifts, start about a month ahead so there is time to agree the design and check every name."], links: [{ href: "/delivery", label: "Delivery times by city" }] },
    ],
  },
];
