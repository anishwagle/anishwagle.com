# Brief: anishwagle.com

Build a one-page personal website for Anish Wagle at https://anishwagle.com/. It is his own story page, part of a biography but not the whole story. It is not a portfolio, not a CV and not a job page.

Anish's goal, in his words: "this website is so i can impress people with how great websites we can make." The main reader is someone who has just met him and looks up his name. The page has to show who he is, and its craft has to impress someone who builds websites.

PRODUCT.md in this folder is the product context. Read it first.

## How to work

- Use the impeccable skill for the whole design flow: direction, build, critique and polish.
- Use the human-prose skill on every line of copy.
- You have full creative freedom over the design and the words.

## Hard rules

- One page. Plain HTML, CSS and JavaScript, hosted on GitHub Pages. No build step. Libraries from a CDN are allowed (for example GSAP with ScrollTrigger and SplitText, Lenis, three.js or raw WebGL).
- Files: index.html (CSS and JS inline or next to it), robots.txt, sitemap.xml, a CNAME file containing `anishwagle.com`, and an Open Graph image.
- The only outbound links: https://wagleus.com (his company, Wagle Universal Solutions) and https://prayogsala.com (Prayogsala, his personal projects and experiments). No LinkedIn, GitHub or YouTube links.
- Write in the first person. It is his site, so he speaks as "I". The meta description and the Person JSON-LD may describe him in the third person, because they are for search engines.
- No invented facts: no jobs, dates, places, numbers, events or quotes he never gave.
- Accessibility: honour prefers-reduced-motion (the page must be complete and readable with no motion), semantic HTML, WCAG AA contrast, keyboard friendly, works at 375px and on desktop, and loads fast.
- SEO: someone searching "Anish Wagle" should find this page. Include a title, a meta description, a canonical URL (https://anishwagle.com/), Open Graph and Twitter tags with an image, Person JSON-LD (name "Anish Wagle", alternateName "Wagle D. Anish", sameAs exactly ["https://wagleus.com/", "https://prayogsala.com/"]), sitemap.xml and robots.txt.

## The idea behind it: freedom

Anish gave a reference picture of a lone ship at sea. It is a tribute to a famous pirate manga, and what it stands for is freedom: the free voyage, a life sailed on your own terms. Carry that idea. Do NOT use the picture, its colours or anything from that franchise (no names, characters or art; it is someone else's property). Let the design direction come from the meaning (freedom, no title until it is earned, life as an experiment), not from any photo's palette.

## The story (raw material, not a script)

The text below was written about him by ChatGPT. It is raw material. Keep only the few ideas or lines that sound strong, drop the rest, and write your own short lines around them. Short, spare copy beats full paragraphs. Use your own words, order, structure and headings. Don't write lines no real person would say about themselves (for example "I call myself nobody"); find a natural way to say the idea, or drop it.

What must stay true:
- The facts and the meaning. He has built businesses, experimented with ideas, travelled, documented experiences and questioned beliefs, and none of these fully defines him.
- He is an engineer who doesn't want to spend his life engineering, an entrepreneur not interested in becoming a businessman, and a creator who doesn't measure what he creates by money.
- A title should be earned, not claimed, and even an earned title should never become a limit (a cage).
- He wants to become someone whose life he himself considers worth having lived, not somebody in the eyes of others.
- His influences: Diogenes (living by his principles), Marcus Aurelius (and his humility about philosophical titles), the Bhagavad Gita (action without attachment) and existential thought. He follows no single school blindly, and he wants to test philosophy in real life, not leave it in books.
- His motto must stay recognisable: "I am not an Expert, I am the experiment." Present it however you like.

The raw text:

---
Wagle D. Anish
THE MAN · THE PHILOSOPHY · THE DREAM · THE WILL
An ordinary man. Extraordinary dreams. A glorious purpose.

You will find an engineer who doesn't particularly want to spend his life engineering.
An entrepreneur who isn't particularly interested in becoming a businessman.
A creator who doesn't measure the value of everything he creates by its financial return.
A man who reads philosophers but refuses to call himself one.
He has built businesses, experimented with ideas, travelled, documented experiences and questioned beliefs. Yet none of these activities completely defines him.
He calls himself nobody.
Not because he has nothing to offer, but because he believes a title should be earned rather than claimed. And even when earned, a title should never become a limitation.
You have to understand one thing about Anish: he doesn't want to spend his life becoming somebody in the eyes of others. He wants to become somebody whose life he himself considers worth having lived.
The philosophical mind
You will notice influences from Diogenes, Marcus Aurelius, the Bhagavad Gita and existential thought.
But you won't find a man who blindly follows one school of philosophy.
He admires Diogenes for living according to his principles. He studies Marcus Aurelius while appreciating his humility towards philosophical titles. He explores the Gita's teachings on action without attachment. And he questions the meaning of existence through his own experiences.
He doesn't want philosophy to remain confined to books.
He wants to experiment with it in real life.
And that is why his motto is:
I am not an Expert, I am the experiment.
---

## Images

Images are allowed. The folder images/candidates/ holds photos you may use: some of Anish's own photos and a spread of Unsplash photos. images/candidates/CREDITS.md lists where each one came from. Let impeccable decide which images fit and how to use them (art direction, crops, treatment), or use none. Compress anything you use for the web (WebP or AVIF, sized to how it is shown). Credit every Unsplash photo you use, in a CREDITS.md in the site folder and in a small credit line on the page where it fits.

## Done means

A finished index.html that opens from a static server and looks finished at 1440px and 375px wide, with and without reduced motion, plus robots.txt, sitemap.xml, CNAME and the OG image. Nothing is pushed or deployed.
