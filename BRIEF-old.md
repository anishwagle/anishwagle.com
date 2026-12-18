# Brief: anishwagle.com

Build a one-page personal website for Anish Wagle at https://anishwagle.com/.
It introduces him as a person, built on his philosophy. It must NOT look like a standard portfolio.
He asked for something "crazy", one of a kind and philosophical.

## Hard rules
- Plain HTML, CSS and JavaScript only. No frameworks, no build step, no npm. It is hosted on GitHub Pages.
- Files: index.html (all CSS and JS may be inline or in separate files next to it), robots.txt, sitemap.xml, CNAME containing `anishwagle.com`, 404.html optional.
- No external requests except web fonts (optional). No analytics, no trackers.
- No photos of Anish are available. Design for zero photos.
- reference/mood-ship.webp is a MOOD reference only (a tall ship sailing alone at sunset on still water, sky from deep navy through orange to gold). Do not put this file on the site; its ownership is unknown. You may draw your own version of the idea with CSS/SVG/canvas.
- Do not invent facts about Anish (no made-up jobs, dates, cities, numbers, quotes). Use only the text below.

## Goals
- Apple.com-level polish: scroll-driven animation, careful typography, a philosophical and creative design that feels like nothing else.
- SEO: someone searching "Anish Wagle" should find this page. Include: <title>, meta description, canonical URL (https://anishwagle.com/), Open Graph and Twitter card tags, Person JSON-LD with name, url, description and sameAs links, sitemap.xml and robots.txt.
- Link out to his other sites:
  - https://wagleus.com/ - his business (Wagle Universal Solutions)
  - https://www.prayogsala.com/ - Prayogsala, his personal projects and experiments
  - sameAs links for JSON-LD: https://wagleus.com/, https://www.prayogsala.com/, https://github.com/anishwagle, https://youtube.com/@PrayogsalaLabs
- Accessibility: honour prefers-reduced-motion (the page must be complete and readable with no motion), semantic HTML, good contrast, keyboard friendly, works on mobile (375px wide) and desktop.
- Load fast: small page, no heavy libraries.

## His philosophy (his text; you may edit for length and rhythm but keep his meaning and his motto exactly)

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

## Done means
A finished index.html that opens straight from disk or from a static server and looks finished at 1440px and 375px wide, with and without reduced motion, plus robots.txt, sitemap.xml and CNAME.

## Correction from Anish (overrides anything above)
In his words: "its not portfolio website its my story page. kinda like biography but not the whole story. its not for finding job so we dont need linked in or github links. company link is wagleus.com and prayogsala link is prayogsala.com."
- This is a story page, a partial biography. Not a portfolio: no project grid, no skills section, no CV-style layout.
- No LinkedIn, GitHub or YouTube links anywhere.
- The only two outbound links: https://wagleus.com (his company) and https://prayogsala.com (Prayogsala).
- Person JSON-LD sameAs: exactly ["https://wagleus.com/", "https://prayogsala.com/"].

## Update 2 from Anish (overrides anything above)
- Purpose, in his words: "this website is so i can impress people with how great websites we can make." The page is a showpiece of craft as well as his story. Anish found the first drafts ugly.
- Main reader: people who have just met him and look up his name.
- Libraries are now allowed, loaded from a CDN (for example GSAP with ScrollTrigger and SplitText, Lenis, three.js or raw WebGL). Still no build step.
- PRODUCT.md in this folder is the product context. Read it first.
- Use the impeccable skill for the whole design flow (direction, build, critique, polish). Any existing index.html is a draft you may throw away.
