<script>
  import { geoPath, json } from "d3";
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

    const svg = select("#map-layers");
    const geoGenerator = geoPath(projection).pointRadius(1);
    const featureCollection = {
      type: "FeatureCollection",
      features,
    };

    svg
      .selectAll("path.datacenter")
      .data([featureCollection])
      .join("path")
      .attr("class", "datacenter")
      .attr("d", geoGenerator);

    return () => svg.selectAll("path.datacenter").remove();
  });
</script>
