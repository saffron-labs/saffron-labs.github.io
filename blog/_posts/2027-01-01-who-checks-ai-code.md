---
title: Who checks the code AI writes? Two new languages, and a prompt you can use today
description: Rattle wants proof before it builds. Blood throws random inputs at your code. Neither is ready for real products, so here is a checking prompt for the language you already use, with our honest test result.
date: 2027-01-01
reel: V3
source: Rattle | Anthropic's repository and README, on GitHub | https://github.com/anthropics/rattle
source: How Rattle's build stops | The New Stack | https://thenewstack.io/anthropic-rattle-verified-language/
source: Blood | the official site | https://blood-lang.org
source: Blood's release and limits | The New Stack | https://thenewstack.io/opencode-blood-web-framework/
---

## The prompt

Paste this into the AI you code with, together with your code. It works best in a tool that can run code, because it asks the AI to run tests and not just read.

```prompt
Check this code for me before I ship it. Don't rewrite it yet.

1. Write down what each function promises: what goes in, what must always be true of what comes out, and what must never happen. Use plain sentences. If a promise isn't written in the code or the comments, mark it GUESS.

2. Turn each promise into a test that runs on at least 1,000 random inputs. Always include the awkward ones: zero, one, negative, empty, very large, duplicates, and values exactly on a limit.

3. Run the tests. Don't tell me something passes unless you ran it.

4. For every failure, shrink it to the smallest input that still breaks the promise. Show me the input, what came out, and what should have come out.

5. End with three lists: BROKEN (with the smallest input), HELD (with how many inputs you tried), and NOT CHECKED (every GUESS, and anything you couldn't test). Put the GUESS items to me as yes or no questions.

Passing these tests is not proof. Say so if I treat it like proof.
```

Steps 1 and 5 borrow the idea behind Rattle: say what the code promises. Steps 2 and 4 borrow the idea behind Blood: attack it with random inputs, then find the smallest one that breaks it.

## How it did in our test

On 1 January 2027 we wrote a small Python file with five shop functions and planted four mistakes in it. Then a fresh Claude session got the prompt and the file, with no hint that anything was wrong. We ran it once.

**It caught three of the four.**

- **Splitting a bill:** rounding lost money. 1 paisa between 2 people came out as 0 and 0.
- **Joining bookings:** a short booking inside a long one cut the long one short, so booked time looked free.
- **Free delivery:** the comment said free from 500 rupees, but exactly 500 was still charged.

**It couldn't catch the fourth.** The shop's refund limit was meant to be 7 days and the code said 14, but nothing in the file said so. The test for it passed. What the prompt did do was mark 14 as a guess and ask, "Is 14 days your real policy?"

It also found a problem we hadn't planted: very large bills lose accuracy. And it asked 17 questions, which is a lot for five small functions.

This was one run on one small program, with mistakes we made ourselves. We haven't tried it on a big project or with other AIs.

## The two languages

**Rattle**, from Anthropic, appeared on GitHub on 17 December 2026.

- **The idea:** you write what a function needs and what it guarantees. By default, a failed proof stops the build.
- **The limits:** it's a research preview and isn't maintained. Its README says it has known holes and asks people not to use it in production. Proofs can be switched off, and then it guarantees nothing. It only runs on 64-bit x86 Linux.

**Blood**, from Anomaly, the team behind OpenCode, was released on 22 December 2026.

- **The idea:** it goes for speed, and it has checking built in. Its tests run on random inputs and look for a smaller input that still fails. It also has a model checker, which goes through the states a program can reach and shows the shortest path to a broken rule.
- **The limits:** it's early pre-alpha, so it will change a lot. The New Stack reports that its memory checker still accepts some unsafe programs. The speed numbers on its site are its own.

**Which one should you use?** For a real product, neither yet. Read them for the ideas, and use the prompt on the code you have.

This post and its reel were made with Claude, which is made by Anthropic, the company behind Rattle.

**Try today:** pick one function that handles money, dates or limits, and run the prompt on only that one.
