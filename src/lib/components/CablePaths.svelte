<script>
  import { geoPath, json } from "d3";
  import { select } from "d3-selection";
  import { onMount } from "svelte";
  import terrestrial_url from "../data/trx_geocatalogue.geojson?url";

  let { projection } = $props();
  let features = $state([]);

  onMount(() => {
    json(terrestrial_url)
      .then((data) => {
        features = data.features;
      })
      .catch((error) => console.error("Could not load GeoJSON:", error));
  });

  $effect(() => {
    if (!projection || features.length === 0) return;

    const svg = select("#chart-container");
    const tooltip = select("#tooltip");
    const geoGenerator = geoPath(projection);

    svg
      .selectAll("path.land_visible")
      .data(features)
      .join("path")
      .attr("d", geoGenerator)
      .attr("id", (d) => d.id)
      .attr("class", (d) => {
        const status = d.properties.status;
        if (status === "Planned") {
          return "land_visible_planned";
        } else if (status === "Under Construction") {
          return "land_visible_construction";
        } else {
          return "land_visible_built";
        }
      })
      .attr("fill", "none")

    svg
      .selectAll("path.land_hidden")
      .data(features)
      .join("path")
      .attr("d", geoGenerator)
      .attr("class", "land_hidden")
      .attr("stroke", "white")
      .attr("fill", "none")
      .attr("opacity", 0)
      .attr("stroke-width", 3)
      .on("mouseover", function (e, d) {})
      .on("mousemove", function (e, d) {})
      .on("mouseout", function (e, d) {});

    return () => {
      svg.selectAll("path").remove();
      tooltip.style("display", "none");
    };
  });
</script>
