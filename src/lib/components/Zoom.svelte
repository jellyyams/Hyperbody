<script>
  import { zoom as d3Zoom } from "d3";
  import { geoScaleBar } from "d3-geo-scale-bar";
  import { select } from "d3-selection";
  import { onMount } from "svelte";

  let { projection, width, height } = $props();

  onMount(() => {
    const chart = select("#chart-container");
    const mapLayers = select("#map-layers");
    const scaleBar = geoScaleBar()
      .projection(projection)
      .zoomClamp(false)
      .distance(500)
      .size([width, height])
      .tickSize(2)
      .tickPadding(4)
      .left(0.02)
      .top(0.05);

    const bar = chart.append("g").call(scaleBar);

    const zoomBehavior = d3Zoom()
      .scaleExtent([1, 8])
      .on("zoom", (event) => {
        const t = event.transform;
        mapLayers.attr("transform", t);
        scaleBar.zoomFactor(t.k)
        bar.call(scaleBar)
      });

    chart.call(zoomBehavior);

    return () => chart.on(".zoom", null);
  });
</script>
