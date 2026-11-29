<script>
  let { activeStep } = $props();
</script>

<div>
  <section
    class="story-step"
    class:active={activeStep === 0}
    data-step="0"
    aria-current={activeStep === 0 ? "step" : undefined}
  >
    <h2>Visualizing the Body of AI</h2>
    <p>
      The material reality of AI is difficult to comprehend. Its infrastructural
      systems are both complex and immense in scale– spanning the entire globe
      and requiring the coordination of thousands of independent actors. To be
      able to meaningfully respond to AI developments, it would be valuable to
      be able to identify and understand its material footprint.
    </p>
    <br />
    <p>
      What do you see when you try to picture AI? What would it look like to
      draw out the body of AI?
    </p>

    <p class="notice"><i>Scroll to continue...</i></p>
  </section>
  <section
    class="story-step"
    class:active={activeStep === 1}
    data-step="1"
    aria-current={activeStep === 1 ? "step" : undefined}
  >
    <h2>Terrestrial Fiber Networks</h2>
    <p>
      Every digital technology relies on the vast network of optical cables and
      microwave links to transmit information. ITU has tracked 2.7 million route
      kilometers based on operator reports alone, meaning the actual global
      total is much larger. Training and using AI models requires reliable
      connections across a range of user and data center sites, which is why
      some sources report that long-haul dark fiber demand doubled between 2024
      and 2025. Manufacturers are moving towards ultra-high-fiber-count cables
      to maximize capacity per fiber. Building out AI means fortifying,
      upgrading, and expanding our physical telecommunication networks.
    </p>
    <br />
    <p>
      Data for terrestrial fiber network cables are sourced from the <a
        href="https://bbmaps.itu.int/geonetwork/srv/eng/catalog.search;jsessionid=252D01F5073D69A34D86A08B8AD4EA44#/metadata/f9af598b-da16-4a7a-a757-6cffc02e9565"
        >ITU Transmission Links Geocatalogue</a
      >. This data was last updated two years ago in 2024.
    </p>

    <p class="notice"><i>Zoom and pan the map to see details </i></p>
  </section>
  <section
    class="story-step"
    class:active={activeStep === 2}
    data-step="2"
    aria-current={activeStep === 2 ? "step" : undefined}
  >
    <h2>Submarine Cable Networks</h2>
    <p>
      1.5 million km of submarine cables connect telecommunication networks
      between continents. <a
        href="https://resources.telegeography.com/how-many-submarine-cables-are-there-anyway"
        >Telegeography</a
      > tracks 600 active and planned submarine cables, each ranging from a few hundred
      to tens of thousands of kilometers in length. To support the growth of AI,
      tech actors have poured billions into the expansion and development of high-bandwidth
      cable infrastructure. 2026 is expected to see one of the highest levels of
      investment in subsea cable infrastructure in more than 20 years.
    </p>
    <br />
    <p>
      Data for the visualization on the left were sourced from Telegeography’s
      2022 open source geojson files.
    </p>

    <p class="notice">
      <i>Hover over the submarine cables to see their names</i>
    </p>
  </section>
  <section
    class="story-step"
    class:active={activeStep === 3}
    data-step="3"
    aria-current={activeStep === 3 ? "step" : undefined}
  >
    <h2>Planned Submarine Cables</h2>
    <p>
      Companies that own and operate Hyperscale data centers are increasingly
      building their own cables. The map to the left highlights 6 planned or
      under construction submarine cable projects. The map is by no means
      comprehensive– as of September 2026, Telegeography tracks 102 planned
      projects.
    </p>
    <br />
    <!-- <h3>Project Waterworth</h3>
    <p><strong>Owned by:</strong> Meta</p> -->

    <p class="notice">
      <i>Hover over the submarine cables to see their names</i>
    </p>
  </section>
  <section
    class="story-step"
    class:active={activeStep === 4}
    data-step="4"
    aria-current={activeStep === 4 ? "step" : undefined}
  >
    <h2>Data Centers</h2>
    <p>
      Data centers sit at the nodes of these fiber optic networks. While
      traditional data centers have served as the key infrastructure for digital
      technologies since the mid 20th century, developing AI calls for
      specialized data centers that feature high power and compute density,
      high-bandwidth network fabrics, liquid cooling, and fine-grained thermal
      management. Global data center capacity and investments continue to surge,
      with <a
        href="https://www.bain.com/insights/ai-data-center-boom-can-we-build-it-if-they-come-technology-report-2026/"
      ></a>Bain and Company projecting that global data center capacity will
      triple over the next five years.
    </p>
    <br />
    <p>
      Data for this map was sourced from the open source <a
        href="https://github.com/Ringmast4r/Global-Data-Center-Map/tree/main"
        >Global Data Center Map</a
      >
      project. The data was last updated in 2026.
    </p>
  </section>
  <section
    class="story-step"
    class:active={activeStep === 5}
    data-step="5"
    aria-current={activeStep === 5 ? "step" : undefined}
  >
    <h2>Terraforming Earth</h2>
    <p>
      The body of AI spans continents, crosses oceans, and webs into every
      corner of the planet. <strong
        >Building the project of AI and continuing the work of digitalization is
        no less than a terraforming endeavor</strong
      >.
    </p>
    <br />
    <p>
      Even still, what we draw in this visualization serves merely as a snapshot of a
      much bigger, much more complex, story.
    </p>
  </section>
</div>
