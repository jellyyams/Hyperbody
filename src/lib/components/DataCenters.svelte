<script>
  import { json } from "d3";
  import { select } from "d3-selection";
  import { onMount } from "svelte";
  import datacenter_url from "../data/datacenters.geojson?url";

  let { projection } = $props();
  let features = $state([]);

  onMount(() => {
    json(datacenter_url)
      .then((data) => {
        features = data.features;
      })
      .catch((error) =>
        console.error("Could not load data center GeoJSON:", error),
      );
  });

  $effect(() => {
    if (!projection || features.length === 0) return;

    const svg = select("#chart-container");

    svg
      .selectAll("circle.datacenter")
      .data(features)
      .join("circle")
      .attr("class", "datacenter")
      .attr("cx", (d) => projection(d.geometry.coordinates)[0])
      .attr("cy", (d) => projection(d.geometry.coordinates)[1])
      .attr("r", 1)
      .attr("stroke-width", 1)
      .attr("fill", "red");

    return () => svg.selectAll("circle.datacenter").remove();
  });
</script>
