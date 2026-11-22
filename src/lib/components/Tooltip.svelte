<script>
  import { geoMercator, geoPath, json } from "d3";
  import { select, selectAll } from "d3-selection";
  import { onMount } from "svelte";

  let props = $props();

  onMount(() => {
    let tooltip = select("#tooltip")
      .style("pointer-events", "none")
      .style("display", "none");

    // tooltip
    //   .append("text")
    //   .attr("fill", "white")
    //   .attr("x", 0)
    //   .attr("y", 0)
    //   .text("Hello");
  });
</script>
