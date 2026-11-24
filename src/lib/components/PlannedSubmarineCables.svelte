<script>
  import { geoPath, json } from "d3";
  import { select } from "d3-selection";
  import { onMount } from "svelte";
  import planned_submarine_url from "../data/planned_submarine_cables.geojson?url";

  let { projection } = $props();
  let features = $state([]);

  onMount(() => {
    json(planned_submarine_url)
      .then((data) => {
        features = data.features;
      })
      .catch((error) =>
        console.error("Could not load planned cable GeoJSON:", error),
      );
  });

  $effect(() => {
    if (!projection || features.length === 0) return;

    const geoGenerator = geoPath(projection);
    const svg = select("#chart-container");

    svg
      .selectAll("path.subplanned_visible")
      .data(features, (feature) => `${feature.properties.cable}:${feature.segment}`)
      .join("path")
      .attr("class", "subplanned_visible")
      .attr("d", geoGenerator)
      .attr("id", (feature) => feature.properties.cable)
      .attr("stroke", "pink")
      .attr("fill", "none")
      .attr("stroke-width", 0.3)
      .attr("pointer-events", "none");

    return () => svg.selectAll("path.subplanned_visible").remove();
  });
</script>
