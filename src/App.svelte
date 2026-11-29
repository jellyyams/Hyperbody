<script>
  import CablePaths from "./lib/components/CablePaths.svelte";
  import { geoMercator, json } from "d3";
  import { onMount } from "svelte";
  import Tooltip from "./lib/components/Tooltip.svelte";
  import Submarine from "./lib/components/SubmarineCables.svelte";
  import DataCenters from "./lib/components/DataCenters.svelte";
  import submarine_url from "./lib/data/submarine_cables.geojson?url";
  import PlannedSubmarineCables from "./lib/components/PlannedSubmarineCables.svelte";
  import Legend from "./lib/components/Legend.svelte"; 
  import Zoom from "./lib/components/Zoom.svelte";
  import data from "./lib/data/story.json";
  import collage from "./assets/collage.png";

  let width = $state(0);
  let height = $state(0);
  let mapData = $state(null);
  let activeStep = $state(0);
  const padding_leftright = 10;
  const padding_topbottom = 50;
  const storySteps = data.storySteps;
  let storyPanel;

  let projection = $derived.by(() => {
    if (!mapData || width <= 0 || height <= 0) return null;

    return geoMercator().fitSize(
      [
        Math.max(1, width - padding_leftright),
        Math.max(1, height - padding_topbottom),
      ],
      mapData,
    );
  });

  onMount(() => {
    json(submarine_url)
      .then((data) => {
        mapData = data;
      })
      .catch((error) =>
        console.error("Could not load submarine GeoJSON:", error),
      );

    const observer = new IntersectionObserver(
      (entries) => {
        const currentStep = entries
          .filter((entry) => entry.intersectionRatio >= 0.5)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (currentStep) {
          activeStep = Number(currentStep.target.dataset.step);
        }
      },
      { threshold: 0.5 },
    );

    storyPanel.querySelectorAll("[data-step]").forEach((step) => {
      observer.observe(step);
    });

    return () => observer.disconnect();
  });
</script>

<main>
  <div class="main">
    <div class="map" bind:clientWidth={width} bind:clientHeight={height}>
      {#if activeStep < 1}
        <div class="images-step0">
          <img id="collage" src={collage} alt="hi" />
        </div>
      {/if}

      {#if projection && activeStep >= 1}
        <svg {width} {height} id="chart-container">
          <g id="map-layers">
            <CablePaths {projection} />
            <Tooltip />
            {#if activeStep >= 2}
              <Submarine projection={projection} allowHover={activeStep === 2} />
            {/if}
            {#if activeStep >= 3}
              <PlannedSubmarineCables projection={projection} allowHover={activeStep === 3}/>
            {/if}
            {#if activeStep >= 4}
              <DataCenters projection={projection}/>
            {/if}
          </g>
          <Zoom />
        </svg>
        <div id="tooltip" class="tooltip"></div>
        <svg id="legend" class="legend"></svg>
        <Legend include_data_center={activeStep >= 4} include_subplanned = {activeStep >= 3} />
      {/if}
    </div>

    <aside class="info_panel" bind:this={storyPanel}>
      {#each storySteps as step, index}
        <section
          class="story-step"
          class:active={activeStep === index}
          data-step={index}
          aria-current={activeStep === index ? "step" : undefined}
        >
          <h2>{step.title}</h2>
          {#each step.paragraphs as p}
            <p>{p}</p><br />
          {/each}
          <p class="notice">{step.notice}</p>
        </section>
      {/each}
    </aside>
  </div>
</main>
