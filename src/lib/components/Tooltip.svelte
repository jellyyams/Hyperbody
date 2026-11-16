<script>
  import { geoMercator, geoPath, json } from "d3";
  import { select, selectAll } from "d3-selection";
  import { onMount } from "svelte";

  let props = $props();

  onMount(() => {
    let tooltip = select("svg").append("g");

    tooltip.append("text")
    .attr("color", "white")
    .attr('x', 0)
    .attr('y', 0)
    .text("Hello")




  });
</script>
