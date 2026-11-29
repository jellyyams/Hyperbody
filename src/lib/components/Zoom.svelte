<script>
  import { zoom as d3Zoom } from "d3";
  import { select } from "d3-selection";
  import { onMount } from "svelte";

  onMount(() => {
    const chart = select("#chart-container");
    const mapLayers = select("#map-layers");

    const zoomBehavior = d3Zoom()
      .scaleExtent([1, 8])
      .on("zoom", (event) => {
        mapLayers.attr("transform", event.transform);
      });

    chart.call(zoomBehavior);

    return () => chart.on(".zoom", null);
  });
</script>
