<script>
  import { geoPath, json } from "d3";
  import { select, selectAll } from "d3-selection";
  import { onMount } from "svelte";
  import terrestrial_url from "../data/trx_geocatalogue.geojson?url";
  import datacenter_url from "../data/datacenters.geojson?url";

  let { projection } = $props();

  onMount(() => {
    let svg = select("#chart-container");
    let tooltip = select("#tooltip");

    let mapBounds = svg.node().parentElement.getBoundingClientRect();

    json(terrestrial_url)
      .then((data) => {
        let geoGenerator = geoPath(projection);

        svg
          .selectAll("path.land_visible")
          .data(data.features, (d) => d.id)
          .join("path")
          .attr("d", geoGenerator)
          .attr("id", (d) => d.id)
          .attr("class", "land_visible")
          .attr("stroke", "white")
          .attr("fill", "none")
          .attr("stroke-width", 0.3);

        svg
          .selectAll("path.land_hidden")
          .data(data.features, (d) => d.id)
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
      })
      .catch((error) => console.error("Could not load GeoJSON:", error));
  });
</script>
