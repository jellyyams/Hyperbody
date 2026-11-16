<script>
  import CablePaths from "./lib/components/CablePaths.svelte";
  import Tooltip from "./lib/components/Tooltip.svelte";

  let width, height;
</script>

<main bind:clientWidth={width} bind:clientHeight={height}>
  <div class="titles">
    <h1>Hyperbody</h1>
    <h3>Visualizing the Body of AI</h3>
  </div>

  <div class="map">
    <svg {width} {height} id="chart-container"> <g id="tooltip"></g> </svg>

    <!-- <CablePaths {width} {height} /> -->
    <Tooltip />
  </div>
</main>
