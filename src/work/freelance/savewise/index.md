---
title: Savewise
metaDesc: "How I worked with Savewise’s founder to make shopping rewards easier to understand and use across web, iOS and the browser extension."
product: Freelance
shortcode: Freelance
overview: Savewise helps people get more from their everyday purchases by bringing together shopping portals, cashback, card-linked offers and credit card rewards. It helps people compare offers, understand which rewards they can combine and work out the steps needed to use them, turning information spread across different services into a clearer plan for their next purchase.
tags: ["casestudy", "freelance"]
socialImage: /_/images/work/freelance/savewise/card/phone.png
socialImageAlt: "The Savewise iOS home screen, with favourite stores and deal types"
highlights:
  - width: full
    url: /_/images/work/freelance/savewise/highlights/one.png
    alt: Savewise branding
  - width: full
    url: /_/images/work/freelance/savewise/highlights/two.png
    alt: Savewise homepage on a laptop
  - width: half
    images:
      - url: /_/images/work/freelance/savewise/highlights/three.png
        alt: Savewise homepage with retailer logos around the search field
      - url: /_/images/work/freelance/savewise/highlights/four.png
        alt: Savewise homepage showing a cash-back offer beside the Lululemon logo
  - width: full
    url: /_/images/work/freelance/savewise/highlights/five.png
    alt: Savewise modules for card-linked offers, stacking rewards, and offer history
  - width: full
    url: /_/images/work/freelance/savewise/highlights/six.png
    alt: Nike shopping portal comparison on a laptop
  - width: full
    url: /_/images/work/freelance/savewise/highlights/seven.png
    alt: Nike cash-back rate history across three shopping portals
  - width: half
    images:
      - url: /_/images/work/freelance/savewise/highlights/nine.png
        alt: Card benefits showing how much of each credit has been used
      - url: /_/images/work/freelance/savewise/highlights/ten.png
        alt: Retailer offers listed with their cash-back and points rates
  - width: full
    url: /_/images/work/freelance/savewise/highlights/eleven.png
    alt: Three screens from the Savewise iOS app
  - width: half
    images:
      - url: /_/images/work/freelance/savewise/highlights/twelve.png
        alt: Ride-share credit usage in the Savewise iOS app
      - url: /_/images/work/freelance/savewise/highlights/thirteen.png
        alt: Rakuten cash-back offer and rate history in the Savewise iOS app
responsibilities:
  [
    "Front-End Engineering",
    "Planning",
    "Prototyping",
    "Sketching",
    "UI Design",
    "User Testing",
    "UX Design",
  ]
team:
  - name: Jack Osborne
    role: Product Designer/Design Engineer
  - name: Avneesh Kohli
    role: CEO/Product Manager/Engineer
  - name: Muhammad Usama
    role: Software Engineer (iOS)
platform: iOS, Web & Browser Extension
year: 2026
press:
  - url: https://thepointsguy.com/deals/using-savewise
    publisher: The Points Guy
  - url: https://upgradedpoints.com/news/savewise-wallet-launches/
    publisher: Upgraded Points
---

My initial remit covered the web experience<sup><a href="#fn-1" id="fnref-1" class="footnote">1</a></sup> and later expanded to include onboarding, the browser extension, and Savewise’s first native iOS experience. Working directly with the founder, I explored how we could support people who knew the rewards landscape inside out, as well as those discovering those opportunities for the first time.

<p class="section-label"><span class="mono">01</span>—Discover</p>

## Setting up at Savewise
The founder had been building Savewise from scratch for 18 months before I joined. It already had paying customers and reflected his deep knowledge of rewards. Still, he was running the company alone, balancing product development with marketing, customer feedback, and efforts to build traction. I joined him to look across the experience and work out where design could help next. The founder set the product priorities, and I developed the design explorations, bringing proposals back for us to review and refine together.

We began by reviewing the existing experience alongside behavioural data, surveys, support and community feedback, and conversations the founder was having with users. One recurring theme was the difference in people’s familiarity with rewards.

<figure class="img breakout">
  <div class="multi col">
    <div class="multi row">
    <div class="media-surface">
      <img
      src="{{ '/_/images/work/freelance/savewise/content/old-homepage.png' | url }}"
      width="1252"
      alt="Screenshot of old Savewise home and merchant pages" />
    </div>
  </div>
  </div>
  <figcaption>
 The existing homepage and merchant experience provided the starting point for the work.
  </figcaption>
</figure>

Experienced users were already looking for ways to combine cashback, points, and offers to get more from their spending. Podcasts, Facebook groups, and blogs were part of that routine, so they arrived at Savewise knowing what to look for and how to use the information available.

As the founder expanded Savewise's reach through affiliate marketing and partnerships, other visitors were discovering these opportunities for the first time. Their questions started earlier: What is a shopping portal? Which offers can work together? Is the potential return worth the effort?

We needed to show newcomers how Savewise could help with a purchase, from understanding an offer to knowing what to do next, while preserving a direct route for experienced users who were ready to act.

We focused on three connected parts of that journey. The homepage could explain the value of Savewise while keeping search prominent; onboarding could introduce that value to people arriving directly at sign-up and give them a useful starting point on their dashboard. The merchant page was where those preparations led: the core experience for comparing offers and deciding how to use them.

<p class="section-label"><span class="mono">02</span>—Define</p>

## Making sense of rewards
I shared much of the newcomers' starting point. The rewards landscape was new to me, and I needed to understand both Savewise and the services it brought together. Take something as familiar as buying a pair of trainers from Nike. If the price on the website was $100, how much could you earn back on that purchase?

<figure class="img">
<ul class="reward-stack">
<li>
<svg aria-hidden="true" focusable="false" width="40" height="40" viewBox="0 0 40 40">
<rect x="3" y="6" width="34" height="28" rx="4"/>
<path d="M3 14h34M8 10h1m4 0h1m4 0h1M15 28l9-9m-8 0h8v8"/>
</svg>
<strong>Shopping portal</strong>
<span class="reward-stack__amount">$10</span>
<p>Following a link from TopCashback to Nike could earn you 10% cashback.</p>
</li>
<li>
<svg aria-hidden="true" focusable="false" width="40" height="40" viewBox="0 0 40 40">
<rect x="3" y="8" width="34" height="24" rx="4"/>
<path d="M3 15h34M3 19h34M8 26h8m4 0h3"/>
</svg>
<strong>Credit card rewards</strong>
<span class="reward-stack__amount"><span class="reward-stack__plus">+</span> $1</span>
<p>Paying with your card could earn you 100 points, worth an estimated $1.</p>
</li>
<li>
<svg aria-hidden="true" focusable="false" width="40" height="40" viewBox="0 0 40 40">
<path d="M5 8a3 3 0 0 1 3-3h12l15 15a3 3 0 0 1 0 4L24 35a3 3 0 0 1-4 0L5 20Z"/>
<circle cx="12" cy="12" r="2.5"/>
<path d="M16 25l12-4m-9-2v1m6 6v1"/>
</svg>
<strong>Card-linked offer</strong>
<span class="reward-stack__amount"><span class="reward-stack__plus">+</span> $10</span>
<p>Your card issuer might offer another 10% back at Nike if you activate the offer before checkout.</p>
</li>
<li class="reward-stack__total">
<p>Estimated total</p>
<span class="reward-stack__amount">$21</span>
</li>
</ul>
<figcaption>
On a $100 purchase, assuming all three rewards apply.
</figcaption>
</figure>

Combining rewards on a single purchase is known as stacking. Adding up the rewards was straightforward. The harder part was knowing where to look for them in the first place.

You could go straight to Nike, pay with your usual card and earn $1 in points without ever knowing about the other $20. To find those offers, you’d need to check the shopping portal and your card issuer’s offers, then work out whether the trainers qualified, when the offers expired and which steps to take before paying.

Working through purchases like this with the founder helped me see where Savewise could make a difference. How could we bring those offers together, help someone decide whether the extra return was worth the effort and show them what to do next?

<p class="section-label"><span class="mono">03</span>—Ideate</p>

## Making the value visible
We began with the logged-out homepage, where search already gave people a direct route to a store’s offers. We kept it prominent and developed the explanation around it, showing what Savewise could help someone do and how to get started.

A person considering a pair of Nike trainers should be able to understand how Savewise could help with that purchase, even if they had never used a shopping portal before. From there, we could introduce the different ways to use the product: through the website, browser extension, or iOS app.

<figure class="img wide">
<div class="multi col">
  <div class="multi row">
    <div class="media-surface">
      <img
      src="{{ '/_/images/work/freelance/savewise/content/homepage-new.png' | url }}"
      width="1252"
      alt="New logged out Savewise homepage" />
    </div>
  </div>
</div>
<figcaption>
 Search stayed prominent for people who came with a store in mind. The surrounding content explained how to get started with rewards.
</figcaption>
</figure>

## Designing in code
I started in Figma, sharing designs with the founder for implementation. As the interactions became more involved, we spent more time discussing what might happen between screens. The founder was already using AI coding tools to build Savewise and, with my background in front-end development, I suggested using them to build a local prototype we could work through together.<sup><a href="#fn-2" id="fnref-2" class="footnote">2</a></sup>

The offer tables were a good example. With several portals, rates, bonuses and actions competing for space, a row that looked comfortable on a wide screen could quickly become difficult to scan as the window narrowed. It was often quicker to build the table, fill it with realistic data and resize the browser together than to keep adjusting layouts in Figma. If we disagreed about what needed to stay visible, we could try another arrangement there and then.

Working through the prototype also exposed gaps in the screens I’d drawn. I could ask the AI tools to help me identify combinations I’d missed, then try them for myself. What should happen, for instance, when someone asks Savewise which card to use before they’ve told us which cards they own?

## Giving the first session a purpose
When an iOS engineer joined, our focus shifted towards the app, where onboarding took shape ahead of its planned launch. Savewise didn’t yet have an onboarding flow, allowing us to explain its value as someone joined. We developed the flow for iOS first, then carried what we learned into the web experience. By introducing the stores they shopped at, the credit cards they owned, and the shopping portals they used, we could show how those pieces related to a purchase and use their choices to shape the first session.

Our first exploration drew on an existing animation of the Savewise logo surrounded by pulsing rings. We both liked its calming quality and saw an opportunity to retain a familiar part of the existing brand as the wider experience evolved. We imagined the logo at the centre of someone’s rewards universe, with their selected stores, cards, and portals appearing on the surrounding rings.<sup><a href="#fn-3" id="fnref-3" class="footnote">3</a></sup>

<figure class="img">
  <div class="multi col">
      <div class="multi row">
        <div class="media-surface">
          <img
          src="{{ '/_/images/work/freelance/savewise/content/onboarding-test.png' | url }}"
          width="640"
          alt="Selected stores, cards and shopping portals orbit the Savewise logo." />
        </div>
      </div>
    </div>
  <figcaption>
 The orbit concept showed someone’s selections but left their relationship to a purchase unclear.
</figcaption>
</figure>

Trying the prototype together and reviewing feedback on recordings we shared internally exposed a gap: the orbit showed someone’s selections without explaining enough about why they mattered, how they could work together or where they would appear later.

I developed a simpler, linear flow for us to review. An introductory purchase example explained how different rewards could contribute to a combined return before we asked about someone’s stores, cards, and portals, giving those questions a clearer purpose.

<figure class="img breakout">
  <div class="multi col">
    <div class="multi row">
      <div class="media-surface">
        <img
            src="{{ '/_/images/work/freelance/savewise/content/onboarding-collage.png' | url }}"
            width="1252"
            alt="Four iOS onboarding screens showing a rewards example and favourite store selection" />
      </div>
    </div>
  </div>
  <figcaption>
 Developed for iOS first, the revised flow explained how rewards could combine before asking for personal selections.
</figcaption>
</figure>

After onboarding, those selections appeared on the dashboard, making the connection between the setup and the product immediately visible. Someone who had selected Nike while considering a pair of trainers would find it in their favourite stores, giving them a familiar starting point. Selecting Nike opened its merchant page, where they could compare offers for the purchase.

<figure class="img">
  <div class="multi col">
    <div class="multi row">
      <div class="media-surface">
        <img
            src="{{ '/_/images/work/freelance/savewise/content/onboarding-homepage.png' | url }}"
            width="640"
            alt="Nike appears under Favourite Stores on the dashboard after onboarding." />
      </div>
    </div>
  </div>
  <figcaption>
 An onboarding selection became a familiar starting point on the dashboard and a route to available offers.
</figcaption>
</figure>

## Comparing offers in one place
The merchant table compiled Savewise’s offer information: available shopping portals, their rates, estimated values, and bonuses. It also highlighted when an offer matched a portal’s historical high, giving someone more context for judging the current rate.

The existing expandable rows worked for inspecting an individual offer’s historical rates, but comparing portals meant opening several rows, scrolling between them and remembering earlier figures. I proposed bringing their histories into a shared view, moving that comparison from someone’s memory onto the screen.

Someone who had already decided to use TopCashback shouldn’t have to work through an explanation of stacking to get there. Someone new to rewards might look at the same 10% rate and wonder what else they could earn on top of it.

We gave each row two actions. “Get offer” took someone straight to the shopping portal. “Find stack” opened a drawer where they could compare historical rates, explore compatible rewards and see how to use them without losing their place in the table.

<figure class="img breakout">
  <div class="multi col">
    <div class="multi row">
      <div class="media-surface">
        <img
          src="{{ '/_/images/work/freelance/savewise/content/merchant-table.png' | url }}"
          width="1252"
          alt="Nike shopping portals with rates, bonuses and estimated returns" />
      </div>
    </div>
    <div class="multi row">
      <div class="media-surface">
        <img
          src="{{ '/_/images/work/freelance/savewise/content/merchant-table-row.png' | url }}"
          width="1252"
          alt="TopCashback row with Get offer and Find stack actions" />
      </div>
    </div>
  </div>
  <figcaption>
 Each row gave people a choice between taking the offer and exploring what they could combine it with.
</figcaption>
</figure>

On desktop, someone could add several portals to the same graph. Seeing their rates rise and fall together made it easier to judge whether today’s offer was unusual for Nike or whether another portal regularly offered more.

<figure class="img breakout">
  <div class="multi col">
    <div class="multi row">
      <div class="media-surface">
        <img
          src="{{ '/_/images/work/freelance/savewise/content/merchant-table-data-one.png' | url }}"
          width="1252"
          alt="Nike drawer showing 90 days of TopCashback rates above the estimated return" />
      </div>
    </div>
    <div class="multi row">
      <div class="media-surface">
        <img
            src="{{ '/_/images/work/freelance/savewise/content/merchant-table-data-two.png' | url }}"
            width="655"
            alt="The drawer recommends a Chase Sapphire Preferred card from Wallet" />
      </div>
      <div class="media-surface">
        <img
            src="{{ '/_/images/work/freelance/savewise/content/merchant-table-data-three.png' | url }}"
            width="655"
            alt="Card-linked offers and activation options in the Nike drawer" />
      </div>
    </div>
  </div>
  <figcaption>
 As someone scrolled from the rate history to their cards and available offers, the estimated return and next step stayed in view.
</figcaption>
</figure>

For the iOS app, we designed around a quicker check while someone was considering a purchase: what was the current offer, and how did it compare with previous rates? We kept the history view focused on one portal at a time, while the larger desktop view provided room to investigate several portals together.

<figure class="img wide">
  <div class="multi col">
    <div class="multi row">
      <div class="media-surface">
        <img
          src="{{ '/_/images/work/freelance/savewise/content/mobile-merchant.png' | url }}"
          width="1252"
          alt="Nike portal list and individual Rakuten rate history on iOS" />
      </div>
    </div>
  </div>
  <figcaption>
 Desktop made room for multi-portal investigation; iOS focused the history view on a quicker check of one portal.
</figcaption>
</figure>

## Turning offers into a purchase plan
The $21 return on the Nike trainers depended on three things happening together. Someone had to follow the link from TopCashback, make sure the Nike offer was active on their Chase Sapphire Preferred card and pay with that card. Missing one of those steps could change what they earned.

Savewise knew the rates but had no way of knowing how much someone intended to spend. I used a $100 purchase to show how the calculation worked, with each contribution alongside the estimated total and the steps to earn it directly underneath.

<figure class="img">
  <div class="multi col">
    <div class="multi row">
      <div class="media-surface">
        <img
          src="{{ '/_/images/work/freelance/savewise/content/merchant-table-data-four.png' | url }}"
          width="1252"
          alt="Estimated $21 return on a $100 Nike purchase with a three-step purchase plan" />
      </div>
    </div>
  </div>
  <figcaption>
 The $21 estimate included $10 from TopCashback, $1 in card points and $10 from the activated Nike offer.
</figcaption>
</figure>

Someone could check the arithmetic at a glance or expand the explanation to see how we valued the points, which purchases qualified and where offer caps applied.

## Working with incomplete information
The example above assumes Savewise knows which cards someone owns. With an empty Wallet, we had no way of knowing whether the shopper qualified for a card offer. Showing $0 would suggest we’d checked and found none.

Without any cards to check, we showed the $10 portal return, left the card contributions open and invited someone to add their cards. With the card added but no eligible Nike offer, we could include the points and show an $11 estimate.

We also explored offers that depended on who was shopping. If a portal rate was only available to new members, we needed to make that condition visible before someone relied on the total.<sup><a href="#fn-4" id="fnref-4" class="footnote">4</a></sup>

<figure class="img wide">
  <div class="multi col">
    <div class="multi row">
      <div class="media-surface">
        <img src="{{ '/_/images/work/freelance/savewise/content/merchant-drawer-empty-collage.png' | url }}" width="640" alt="Empty states within the Merchant page drawer for no credit card linked or no matching offers being available to the user" />
      </div>
    </div>
  </div>
  <figcaption>
    Without card details, Savewise could confirm only the portal rate. Adding a card let us include its points even when there was no matching offer.
  </figcaption>
</figure>

## Designing a home for credit cards
Wallet was the last major feature we designed across web and iOS, and something the founder had been working towards long before I joined. The cards someone chose during onboarding needed a home where they could manage them, and those choices informed the recommendations we made in the merchant drawer.

By then we had a library of components, shared styles and tokens, and a design-system.md file documenting how the components behaved. I could annotate a paper sketch, photograph it and give it to the AI coding tools alongside that documentation.<sup><a href="#fn-5" id="fnref-5" class="footnote">5</a></sup> That gave me a first pass I could try with the same cards, fees and renewal dates across several layouts.

<figure class="img">
  <div class="multi col">
    <div class="multi row">
      <div class="media-surface">
        <img
        src="{{ '/_/images/work/freelance/savewise/content/card-page-sketch.png' | url }}"
        width="1252"
        alt="Pencil sketch of the Wallet overview and card grid" />
      </div>
    </div>
  </div>
  <figcaption>
 Sketches and documented patterns provided a first pass in code that I could assess and refine.
</figcaption>
</figure>

I found myself looking for different things in the same set of cards. To pick out a familiar card, I went straight to its artwork, so I gave the images more room in the main view. To check which annual fee was due next, I wanted the dates and fees to line up. Switching to Renewals put those details in a table where someone could compare and update them.

Someone could add their cards without connecting a bank account or providing credit card credentials. Wallet used the known rewards and benefits associated with those cards to help them understand what was available.

<figure class="img breakout">
  <div class="multi col">
    <div class="multi row">
      <div class="media-surface">
        <img
          src="{{ '/_/images/work/freelance/savewise/content/wallet-page-cards.png' | url }}"
          width="1252"
          alt="Wallet overview with card artwork, annual fees and upcoming renewals" />
      </div>
    </div>
    <div class="multi row">
      <div class="media-surface">
        <img
          src="{{ '/_/images/work/freelance/savewise/content/wallet-page-cards-zoom.png' | url }}"
          width="1252"
          alt="Renewals table with annual fees and editable renewal dates" />
      </div>
    </div>
  </div>
  <figcaption>
 The card view prioritised recognition; Renewals prioritised detailed review and updates.
</figcaption>
</figure>

## Keeping track of unused benefits
An annual fee was easy to find. Working out how much value someone had received in return was harder. Some benefits reset each month, others quarterly or annually, so a total alone couldn’t tell someone what they were about to lose.

Someone might use $2.50 of a $5 ride-share credit and still have $2.50 left for another trip. A simple “used” checkbox would have written off the rest. We gave people the option to record the full amount or enter exactly how much they’d used, then showed the remaining balance alongside its expiry date.

<figure class="img breakout">
  <div class="multi col">
    <div class="multi row">
      <div class="media-surface">
        <img
          src="{{ '/_/images/work/freelance/savewise/content/wallet-page-benefits.png' | url }}"
          width="1252"
          alt="Wallet benefits grouped by expiry with remaining credits" />
      </div>
    </div>
    <div class="multi row">
      <div class="media-surface">
        <img
          src="{{ '/_/images/work/freelance/savewise/content/wallet-page-benefits-two.png' | url }}"
          width="486"
          alt="Options to mark a benefit fully used or record partial use" />
      </div>
      <div class="media-surface">
        <img
          src="{{ '/_/images/work/freelance/savewise/content/wallet-page-benefits-three.png' | url }}"
          width="486"
          alt="Recording $2.50 of a $5 ride-share credit" />
      </div>
      <div class="media-surface">
        <img
          src="{{ '/_/images/work/freelance/savewise/content/wallet-page-benefits-four.png' | url }}"
          width="486"
          alt="Progress bars showing used amounts and expiry dates" />
      </div>
    </div>
  </div>
  <figcaption>
 Recording $2.50 of a $5 ride-share credit left the other $2.50 visible alongside its expiry date.
  </figcaption>
</figure>

## Meeting people where they shop
So far, our example assumes someone remembers to visit Savewise before buying their trainers. What if they’re already on Nike’s website, have found their size and are ready to pay? By then, even a short detour to compare offers means leaving the purchase halfway through.

The browser extension brought Savewise to the retailer’s website. The challenge was deciding how much of the experience to bring with it. In the collapsed view, a small dot signalled that offers were available while taking up little space on the retailer’s page.

Expanding the extension showed how many offers it had found and gave the leading portal rate a fixed place at the top, with a button to compare it. Someone could switch between shopping portals and card offers, or scroll through the alternatives, without having to find their way back to the offer that caught their attention.

<figure class="img wide">
  <div class="multi col">
    <div class="multi row">
      <div class="media-surface">
        <img
          src="{{ '/_/images/work/freelance/savewise/content/browser-extension-one.png' | url }}"
          width="664"
          alt="Savewise browser extension in collapsed state" />
      </div>
      <div class="media-surface">
        <img
          src="{{ '/_/images/work/freelance/savewise/content/browser-extension-two.png' | url }}"
          width="664"
          alt="Savewise browser extension in expanded state" />
      </div>
    </div>
  </div>
  <figcaption>
    A notification dot signalled available offers. Opening the extension showed the offer count, the leading portal rate and other ways to earn at the same store.
  </figcaption>
</figure>

<p class="section-label"><span class="mono">04</span>—Test</p>

## Learning throughout the work
We’d spent time working out how to explain Savewise on the homepage. Looking at how people used the site, I was struck by how quickly they moved past those explanations, heading straight for search or picking out a familiar retailer’s logo.

That was exactly the route we’d wanted to preserve for experienced users. The difficulty was that someone discovering rewards for the first time could take precisely the same route and miss the opportunity to combine offers. We couldn’t tell how familiar someone was with rewards from a click, so we added a question to onboarding that let them tell us directly.

It also made me reconsider when to offer help. Someone keen to look up Nike might skip an introduction to the browser extension, only to appreciate a reminder the next time they shopped. We explored how to give people another opportunity to discover those features once they’d started using Savewise.

On the dashboard, we could introduce one task at a time through a series of cards. Someone could try a search, add a favourite store or install the extension, with short video walkthroughs available for anyone who wanted to see how it worked.

<figure class="img breakout">
<div class="multi col">
<div class="multi row">
<div class="media-surface">
  <img
    src="{{ '/_/images/work/freelance/savewise/content/dashboard-onboarding.png' | url }}"
    width="1252"
    alt="Dashboard tutorial cards above favourite stores" />
</div>
</div>
</div>
<figcaption>
 Guidance continued after onboarding through cards that prompted specific actions and linked to visual walkthroughs.
</figcaption>
</figure>

The question we still had was whether people who skipped the initial guidance would discover stacking when they had a purchase in mind. Opening a tutorial could tell us someone was curious. It couldn’t tell us whether they knew which offers to combine at checkout.

On iOS, we started by sharing Figma prototypes and recordings for feedback. As the engineer turned the designs into working screens, we moved to small TestFlight releases so people could try the app on their own devices.

<p class="section-label"><span class="mono">05</span>—Release</p>

## Bringing the work into the product
Savewise’s first iOS app is now available to everyone. On the web, the founder is rolling out the redesign feature by feature, integrating the work into the existing application as he goes. Usage and sign-ups have both grown substantially since the redesign began rolling out.

If I were starting again, I’d agree earlier with the founder on which parts of the web prototype he could reuse directly and which were there to demonstrate how something should behave. Having a working example made it easier to agree on a design, but it still took work to fit that design into an established codebase.

As the web product evolved, we reduced its reliance on overlapping packages. The founder now has a smaller set of shared components and documented interaction patterns to build on when he adds features.

When we started, the founder and I were looking at how to improve a website. The interactions we designed for iOS are now the starting point for Savewise’s Android app, which another developer is building.

<p class="section-label">Footnotes</p>

<ol id="footnotes">
  <li id="fn-1">
    We initially agreed on a set number of hours spread across a month. This gave the founder time to sit with ideas, try things out and come back with questions. One month turned into a few more, with me dipping in and out as needed.
    <a class="data-footnote-backref" href="#fnref-1">↩</a>
  </li>
  <li id="fn-2">
    Earlier in my career, designing and building websites were largely indistinguishable activities. Somewhere along the way, I felt our industry made a conscious effort to separate the two, and that never quite sat right with me. It’s been refreshing to see some of that distance disappear again.
    <a class="data-footnote-backref" href="#fnref-2">↩</a>
  </li>
  <li id="fn-3">
    I’m still particularly fond of this exploration. There’s something quite satisfying about watching your favourite stores and credit cards gradually populate the space around the Savewise logo. Perhaps we’ll find another home for it one day.
    <a class="data-footnote-backref" href="#fnref-3">↩</a>
  </li>
  <li id="fn-4">
    I built a small set of controls into the prototype that allowed us to simulate different combinations of cards, offers and eligibility requirements. Three switches gave us eight possible scenarios to work through without having to create eight separate accounts.
    <a class="data-footnote-backref" href="#fnref-4">↩</a>
  </li>
  <li id="fn-5">
    Despite all the advances in the tools we use to design software, a pen and a piece of paper remain two of my favourites.
    <a class="data-footnote-backref" href="#fnref-5">↩</a>
  </li>
</ol>
