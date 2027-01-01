---
title: Robot football, a giant AI model from 4 people, and a doubled bill
description: Three AI stories from 31 December and 1 January, with the original source for each and one thing to check today.
date: 2027-01-01
reel: V1
image: /blog/images/v1.png
image_alt: Line drawings of a football, the number 2.66T, and a price line that doubles from $0.75 to $1.50
source: Tesla Optimus | Tesla's post on X | https://x.com/Tesla/status/2138675713834365309
source: River-1-Base | River AI's announcement | https://river.ai/river-1-base
source: Gemini price | Google's post, see footnote 1 | https://blog.google/innovation-and-ai/models-and-research/gemini-models/3-8-flash-and-3-8-flash-cyber/
---

## Tesla's new Optimus plays football

On 31 December, Tesla posted a video of Optimus Gen 3. Robots play one-on-one football, and two of them carry a sofa together. Tesla says "everything you see is autonomous & no teleop", which means nobody was steering them from somewhere else.

**Why it matters:** balancing, kicking and lifting as a pair are hard for a robot. But this is Tesla's own edited video. The post doesn't say how many tries each scene took, and [nobody outside Tesla has confirmed the claim](https://www.humanoidsdaily.com/news/tesla-reveals-optimus-gen-3-video-soccer).

**Check today:** before you share any robot demo, ask who was controlling it, how many tries it took, and who tested it besides the company.

## River AI says 4 people built a 2.66 trillion parameter model

River AI released River-1-Base on 31 December. River says a team of 4 built it from start to finish in about 60 days. Anyone can [download the weights](https://huggingface.co/riverai-org/River-1-Base).

**Why it matters:** the team is tiny, but the computers weren't cheap. River puts the training run at about $7.5 million, using an example market price.

**Check today:** it's a base model, so it continues text and isn't trained to chat or follow instructions. The files are 5.32 TB, far too big for a laptop. River allows commercial use, but a model you make from it must have "River" in its name, so read the licence first.

## Gemini 3.8 Flash now costs double

From 1 January 2027, Google's paid API charges more for Gemini 3.8 Flash, per million tokens:

- **Input:** $0.75 before, $1.50 now
- **Output:** $3.75 before, $7.50 now

Google said this at launch on 2 September, in a footnote: the lower price was introductory and ended on 31 December.

**Why it matters:** your code didn't change, but your bill does. An app that uses 10 million input and 2 million output tokens a month goes from $15 to $30.

**Check today:** find out which model your app uses. Keep its name in one setting, so switching later means changing one line and testing it.
