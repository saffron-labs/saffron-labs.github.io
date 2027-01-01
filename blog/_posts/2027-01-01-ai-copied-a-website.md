---
title: AI copied a website from one screenshot. Here's what it got wrong
description: Our test on a real product page, with the free tool, the exact prompt we used and a checklist of what a screenshot can't show.
date: 2027-01-01
reel: V2
source: The real page | Nothing's Headphone (1) Pro page, India store | https://in.nothing.tech/products/headphone-1-pro
source: The free tool | screenshot-to-code by Abi Raja, on GitHub | https://github.com/abi/screenshot-to-code
---

## The test

On 1 January 2027 we gave Claude one screenshot of Nothing's headphone page and one try. It had no photos and couldn't open the website. About six minutes later it had built a working page.

**We tested with Claude, not with the tool below.** It was one run on one page, so another try can turn out better or worse. We have no link to Nothing, and the copy stays unpublished.

## What it got right

- **The first screen:** nearly identical, with the headphones drawn in code.
- **The colour menu:** it opens, and you can pick a colour.

## What it got wrong

- **Motion:** the real headphones turn, and split open when you scroll. The copy's picture doesn't.
- **Colour:** the real second colour is white. The copy guessed silver.
- **Battery and price:** the copy wrote "Not shown in the screenshot". That's honest, but it isn't a product page.
- **Everything below the first screen:** it made up its own sections, and added a bag button that the real page didn't show us.

## The free tool

[screenshot-to-code](https://github.com/abi/screenshot-to-code) turns a screenshot into code, in HTML, React or Vue. It's open source under the MIT licence.

The code is free, but you need your own AI key from OpenAI, Anthropic or Google, and they may charge for what you use. The setup steps are on its GitHub page. Its maker also links a hosted website, so check the price there before you use that one.

## The exact prompt we used

These are our words. The square brackets mark three places where we cut file names and a sentence about our own setup.

```prompt
Turn the screenshot at [file name] into a working web page that looks and behaves as close to it as you can. Save it as one self-contained file: [file name] (HTML, CSS and JavaScript in the one file, nothing loaded from the internet).

Look only at that one picture. Don't open any website, search the web, or read other files. No image files are available, so build everything you see, including the product, in code. Two things to leave out: where the company's logo is, write the plain word BRAND; and don't draw any recognisable person in the small thumbnails.

Anything that looks clickable should do something sensible. This is a single attempt: write the file, and finish. [One sentence about our setup.] When done, reply in under 120 words with what you built, what you had to guess because a screenshot doesn't show it, and what doesn't really work.
```

The last line is worth keeping. It makes the AI tell you what it guessed.

## The checklist: tell it what a screenshot can't show

Each point comes from something our copy missed. We haven't run a second test with the checklist yet, so treat it as a starting point.

- **Colours:** list every option by name, and say what changes when someone picks one.
- **Battery and other facts:** give the real battery life, weight and anything else you want shown.
- **Price:** give the price and the currency, or say to leave it out.
- **Hidden sections:** list what comes below the first screen, in order. Add a screenshot of each if you can.
- **Motion:** say what moves, and when. For example, "the product splits open as you scroll".
- **Buttons:** say what each one does, and which ones not to add.
- **Gaps:** ask it to list every guess at the end.

Use this for your own page or your own idea. Copying another company's page and putting it online can get you into trouble.

**Try today:** take a screenshot of a page you made, write the seven points for it, and compare the result with your real page.
