<script setup>
  useHead({ title: 'Company Landing' })
</script>

<template>
  <main id="main">
    <!-- HERO -->
    <section class="hero">
      <article class="hero-content">
        <header>
          <div class="article-info">
            <p><time datetime="2025-06-21">15/15 21.06.2025</time></p>
            <span>#Technologie</span>
          </div>
          <h1 id="hero-title">Cybertruck-Fiasko: Elon Musk kauft seine Autos selbst</h1>
        </header>

        <p><a href="#" class="btn">Link-medium</a></p>
      </article>
      <footer aria-label="Author" class="hero-footer">
        <img src="/img/profile-pic1.png" alt="Esma Sakalli">
        <div class="author-info">
          <h3>Medium 15/18 Autor:<br/></h3>
          <span rel="author">Esma Sakalli</span>
        </div>
      </footer>
    </section>

    <!-- MAIN CONTENT AREA -->
    <section>

      <!-- Main articles -->
      <section>

        <!-- Light Article With Image -->
        <article>
          <figure>
            <img src="/img/article-pic1.png" alt="Article lead image">
          </figure>

          <header>
            <p><time datetime="2025-06-21">15/15 21.06.2025</time></p>
            <span>#Technologie</span>
            <h3>26/35 SemiBold HKCM-Wochenvorschau: Zentrale Wirtschaftsdaten aus Deutschland, Eurozone und Übersee im Fokus</h3>
          </header>

          <p>In der laufenden Woche vom 20. bis 27. Oktober 2025 stehen zentrale Wachstums-, …</p>

          <p><a href="#">Link-17-17-medium</a></p>
        </article>

        <!-- Dark Article Without Image -->
        <article>
          <header>
            <p><time datetime="2025-06-21">15/15 21.06.2025</time></p>
            <span>#Technologie</span>
            <h3>26/35 SemiBold Keine Gefahr für Taiwan? …</h3>
          </header>

          <p>Donald Trump spielt das Risiko …</p>
          <p><a href="#">Zum Artikel</a> · <span>Autor: <span rel="author">Esma Sakalli</span></span></p>
        </article>

        <!-- Light Article With Image -->
        <article>
          <figure>
            <img src="/img/article-pic2.png" alt="Article lead image">
          </figure>

          <header>
            <p><time datetime="2025-06-21">15/15 21.06.2025</time></p>
            <span>#Technologie</span>
            <h3>26/35 SemiBold HKCM-Wochenvorschau …</h3>
          </header>

          <p>In der laufenden Woche vom 20. bis 27. Oktober 2025 …</p>
          <p><a href="#">Link-17-17-medium</a></p>
        </article>
      </section>

      <!-- Schlagzeilen -->
      <aside>
        <header>
          <h3 id="schlagzeilen-heading">Schlagzeilen</h3>
          <a href="#">Link-17-17-medium</a>
        </header>

        <ul role="list">
          <li>
            <article>
              <p><time datetime="2025-06-21">21.06.2025</time></p>
              <h4 id="hl-1">Europas Starlink: Airbus, Thales und Leonardo …</h4>
              <p>In der laufenden Woche vom 20. bis 27. Oktober 2025 …</p>
            </article>
          </li>
          <li>
            <article>
              <p><time datetime="2025-06-21">21.06.2025</time></p>
              <h4 id="hl-2">Europas Starlink: Airbus, Thales und Leonardo …</h4>
            </article>
          </li>
          <li>
            <article>
              <p><time datetime="2025-06-21">21.06.2025</time></p>
              <h4 id="hl-3">Europas Starlink: Airbus, Thales und Leonardo …</h4>
            </article>
          </li>
          <li>
            <article>
              <p><time datetime="2025-06-21">21.06.2025</time></p>
              <h4 id="hl-4">Europas Starlink: Airbus, Thales und Leonardo …</h4>
            </article>
          </li>
        </ul>
      </aside>
    </section>

    <!-- Small Teasers  -->
    <section>
      <ul role="list">
        <li>
          <article>
            <img src="/img/small-card-picture.png" alt="" width="96" height="54">
            <div>
              <p><time datetime="2025-06-21T10:00:00">Vor 31 Minuten</time></p>
              <h5>Low-Budget-MacBook: So viel kostet Apples neuer Billig-Laptop</h5>
            </div>
          </article>
        </li>
        <li>
          <article>
            <img src="/img/small-card-picture.png" alt="" width="96" height="54">
            <div>
              <p><time datetime="2025-06-21T10:00:00">Vor 31 Minuten</time></p>
              <h5>Low-Budget-MacBook: So viel kostet Apples neuer Billig-Laptop</h5>
            </div>
          </article>
        </li>
        <li>
          <article>
            <img src="/img/small-card-picture.png" alt="" width="96" height="54">
            <div>
              <p><time datetime="2025-06-21T10:00:00">Vor 31 Minuten</time></p>
              <h5>Low-Budget-MacBook: So viel kostet Apples neuer Billig-Laptop</h5>
            </div>
          </article>
        </li>
        <li>
          <article>
            <img src="/img/small-card-picture.png" alt="" width="96" height="54">
            <div>
              <p><time datetime="2025-06-21T10:00:00">Vor 31 Minuten</time></p>
              <h5>Low-Budget-MacBook: So viel kostet Apples neuer Billig-Laptop</h5>
            </div>
          </article>
        </li>
        <li>
          <article>
            <img src="/img/small-card-picture.png" alt="" width="96" height="54">
            <div>
              <p><time datetime="2025-06-21T10:00:00">Vor 31 Minuten</time></p>
              <h5>Low-Budget-MacBook: So viel kostet Apples neuer Billig-Laptop</h5>
            </div>
          </article>
        </li>
      </ul>
    </section>
  </main>

  <footer role="contentinfo"></footer>
</template>