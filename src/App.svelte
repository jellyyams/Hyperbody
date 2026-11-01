<script>
  import Map from "./lib/components/Map.svelte";

  let width, height;
</script>

<main bind:clientWidth={width} bind:clientHeight={height}>
  <svg {width} {height} id="chart-container"> </svg>

  <Map />
</main>

<style>
  main {
    width: 100vw;
    height: 100vh;
    overflow: hidden;
  }
</style>
