---
layout: default
title: "Blog, Reads & Leads"
permalink: /blog/
body_class: journal
---

<section class="page-card journal-hero">
  <div>
    <h1>Blog, Reads &amp; Leads</h1>
    <p>Thoughts, travels, and the occasional life update.</p>
    <p>All research-based updates are now on <a href="https://wasinaqvi.blogspot.com/">wasinaqvi.blogspot.com</a>.</p>
    <nav class="r-toc" aria-label="On this page">
      <a href="#reads">Reads &amp; Leads</a>
      <a href="#turkiye">T&uuml;rkiye</a>
      <a href="#uk">UK</a>
      <a href="#morocco">Morocco</a>
      <a href="#toronto">Toronto</a>
      <a href="#favourite">A Favourite</a>
    </nav>
  </div>
  <img class="reading-photo" src="{{ '/assets/me_reading.jpg' | relative_url }}" alt="Wasi Naqvi reading">
</section>

<section class="journal-section" id="reads">
  <div class="log-header">
    <h2>Reads &amp; Leads</h2>
    <a class="log-all" href="https://docs.google.com/spreadsheets/d/1TZwrx9mKRtqOAVIuBlt1_YybailvxjsmedUklXMdhv4/edit?usp=sharing" target="_blank" rel="noopener noreferrer">My complete reading list &rarr;</a>
  </div>
  <div class="leads-grid">
    <div class="page-card">
      <h3>Currently Reading</h3>
      <ul class="list-plain book-list">
        <li><cite>Mother Mary Comes to Me</cite> <span>Arundhati Roy</span></li>
        <li><cite>The Old Regime and the Revolution</cite> <span>Alexis de Tocqueville</span></li>
        <li><cite>The Question of Palestine</cite> <span>Edward Said</span></li>
        <li><cite>The Wretched of the Earth</cite> <span>Frantz Fanon</span></li>
      </ul>
    </div>
    <div class="page-card">
      <h3>What I'm Up To</h3>
      <ul class="list-plain">
        <li>Writing, writing, and a lot of writing. Working on my Astrobites post and various projects.</li>
        <li>Getting ready for the summer soccer season.</li>
      </ul>
    </div>
    <div class="page-card">
      <h3>Hobbies &amp; Curiosities</h3>
      <ul class="list-plain">
        <li>Calligraphy</li>
        <li>Pokémon Run and Bun</li>
        <li>Weight, plyometrics, and strength training. Taking it seriously enough that it is actually improving my soccer game.</li>
        <li>Currently deep in Turkic literature. Jamal Sorriyeh to be more specific.</li>
      </ul>
    </div>
  </div>
</section>

<section class="journal-section" id="blog">
  <div class="log-header">
    <h2>Blog</h2>
    <a class="log-all" href="https://wasinaqvi.blogspot.com" target="_blank" rel="noopener noreferrer">Research log &rarr;</a>
  </div>

  <article class="page-card blog-entry" id="turkiye">
    <span class="log-date">August 2026</span>
    <h3>T&uuml;rkiye</h3>
    <p>Istanbul. A photo essay, because the place does not need my commentary.</p>

    {% include photo.html class="photo-feature" src="Turkey_2026/hagia_sophia_interior.jpg" w="2572" h="2581" alt="Inside the Hagia Sophia" caption="The Aya Sofia. Fifteen centuries of people standing exactly here, looking exactly up. History intertwined. The Names above me say it all." %}

    <div class="photos photos-2">
      {% include photo.html src="Turkey_2026/hagia_sophia_mihrab.jpg" alt="The mihrab of the Hagia Sophia" caption="The mihrab, set slightly off the axis of a Church that was not originally pointed at Mecca." %}
      {% include photo.html src="Turkey_2026/calligraphy_dome.jpg" alt="Calligraphic medallion in a dome" caption="A dome you have to lie back to read." %}
      {% include photo.html src="Turkey_2026/blue_mosque_night.jpg" alt="The Sultan Ahmed Mosque at night, with a mahya strung between its minarets" caption='Sultanahmet after dark. The <em>mahya</em> strung between the minarets reads <span class="ar" lang="ar" dir="rtl">مُحَمَّدٌ رَسُولُ اللّٰه</span> &mdash; <em>Muhammadun Rasulullah</em>, &ldquo;Muhammad is the Messenger of God.&rdquo; Someone strings those lamps by hand, letter by letter, so the whole square can read it from the tea tables below.' %}
      <figure class="photo">
        <video controls playsinline preload="metadata" poster="{{ '/Website_Pictures/Turkey_2026/blue_mosque_poster.jpg' | relative_url }}">
          <source src="{{ '/Website_Pictures/Turkey_2026/blue_mosque_interior.mp4' | relative_url }}" type="video/mp4">
        </video>
        <figcaption>Inside the Blue Mosque. The tiles are the reason for the name &mdash; tens of thousands of them, and no photograph gets the blue right.</figcaption>
      </figure>
      {% include photo.html src="Turkey_2026/golden_horn.jpg" alt="The Golden Horn and the old city skyline seen from the water" caption="The Golden Horn from the water &mdash; S&uuml;leymaniye on the hill, the New Mosque at the bridgehead, and half the city commuting by ferry. I can&rsquo;t believe there used to be a chain here." %}
      {% include photo.html src="Turkey_2026/bosphorus_sunset.jpg" alt="Sunset over the Bosphorus from the promenade" caption="Sunset on the Bosphorus. Two continents, one strait, and everybody out walking." %}
      {% include photo.html src="Turkey_2026/lantern_street.jpg" alt="A street strung with coloured lanterns above cafe tables" caption="Lanterns over the tables. Dinner takes as long as you want it to here." %}
      {% include photo.html src="Turkey_2026/kilim_cat.jpg" alt="A cat sitting on a stack of kilims" caption="Istanbul belongs to the cats; the rest of us are visiting. This one had claimed the good kilims." %}
    </div>
  </article>

  <article class="page-card blog-entry" id="uk">
    <span class="log-date">March 2026</span>
    <h3>UK</h3>
    <p>Went to Bath, London, Salisbury, and Oxford. Saw the sun rise at Stonehenge.</p>
    <div class="photos photos-3">
      {% include photo.html class="wide" src="Wasi_Stonehenge.jpeg" alt="Sunrise at Stonehenge" %}
      {% include photo.html src="Stonehenge.jpeg" alt="Stonehenge" %}
      {% include photo.html src="Londonlol.jpeg" alt="London" %}
      {% include photo.html src="magna_carta_salisbury.jpeg" alt="Magna Carta, Salisbury" %}
      {% include photo.html src="ariel.jpeg" alt="UK trip" %}
    </div>
  </article>

  <article class="page-card blog-entry" id="morocco">
    <span class="log-date">March 2026</span>
    <h3>Morocco</h3>
    <p>Went backpacking through Morocco. Visited Fes, Tangier, Meknes, Rabat, and Casablanca. Here is a video of me nutmegging a kid at 2 AM in Fes!</p>
    <div class="photos photos-4">
      {% include photo.html src="Fes_Morocco.jpeg" alt="Fes, Morocco" %}
      {% include photo.html src="Fes_2.jpeg" alt="Fes medina" %}
      {% include photo.html src="Tangier_Backpacking.jpeg" alt="Tangier, Morocco" %}
      {% include photo.html src="Qarawiyyin.jpeg" alt="University of al-Qarawiyyin, Fes" %}
    </div>
    <figure class="photo photo-feature">
      <video controls playsinline preload="metadata">
        <source src="{{ '/Website_Pictures/Nutmegging_Morocco_Soccer.mp4' | relative_url }}" type="video/mp4">
      </video>
      <figcaption>This was during Ramadan in Fes, the street adjacent to Masjid Al Qarawiyyin. It was so heartening to see that Ramadan soccer culture transcends continents!!</figcaption>
    </figure>
  </article>

  <article class="page-card blog-entry" id="toronto">
    <span class="log-date">February 2026</span>
    <h3>Toronto</h3>
    <p>Went to see Hawraa, Safi, Sanaa, and Hamza in Toronto. I had the illusion of being back in Tehran and Karachi at the same time!!!</p>
    <div class="photos photos-3">
      {% include photo.html src="toronto_visit.jpeg" alt="Toronto visit" %}
      {% include photo.html src="toronto_safi.jpeg" alt="Toronto with Safi" %}
      {% include photo.html class="wide" src="toronto_2.jpeg" alt="Toronto" %}
      {% include photo.html src="toronto_3.jpeg" alt="Toronto" %}
      {% include photo.html src="toronto_4.jpeg" alt="Toronto" %}
    </div>
  </article>

  <article class="page-card blog-entry" id="favourite">
    <h3>A Favourite</h3>
    {% include photo.html class="photo-feature" src="Hussein.jpeg" w="1204" h="1600" alt="Who is this Hussain the world is crazy about? by Charles-Hossein Zenderoudi" caption="My favourite piece of art: <em>&ldquo;Who is this Hussain the world is crazy about?&rdquo;</em> by Charles-Hossein Zenderoudi." %}
  </article>
</section>

<script src="{{ '/assets/lightbox.js' | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>
