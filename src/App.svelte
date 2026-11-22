<script>
  import CablePaths from "./lib/components/CablePaths.svelte";
  import { geoMercator, json } from "d3";
  import { onMount } from "svelte";
  import Tooltip from "./lib/components/Tooltip.svelte";
  import Submarine from "./lib/components/SubmarineCables.svelte";
  import DataCenters from "./lib/components/DataCenters.svelte";
  import PlannedSubmarine from "./lib/components/PlannedSubmarineCables.svelte"; 
  import submarine_url from "./lib/data/submarine_cables.geojson?url";
  import PlannedSubmarineCables from "./lib/components/PlannedSubmarineCables.svelte";

  let width, height, projection;
  const padding_topbottom = 50;
  const padding_leftright = 10; 

  onMount(() => {
    json(submarine_url)
      .then((data) => {
        projection = geoMercator().fitSize(
          [width - padding_leftright, height - padding_topbottom],
          data,
        );
      })
      .catch((error) => console.error("Could not load submarine GeoJSON:", error));
  });
</script>

<main bind:clientWidth={width} bind:clientHeight={height}>
  <div class="titles">
    <h1>Hyperbody</h1>
    <h3>Visualizing the Body of AI</h3>
  </div>

  <div class="map">
    <svg {width} {height} id="chart-container"></svg>
    <div id="tooltip" class="tooltip"></div>

    {#if projection}
      <Submarine {projection} />
      <CablePaths {projection} />
      <DataCenters {projection} />
      <PlannedSubmarineCables {projection} />
    {/if}
    <Tooltip />
  </div>
</main>
