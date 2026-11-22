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

    json(datacenter_url)
      .then((data) => {
        let geoGenerator = geoPath(projection);

        svg
          .selectAll("circle")
          .data(data.features)
          .join("circle")
          .attr("className", "datacenters")
          .attr("cx", function (d) {
            return projection(d.geometry.coordinates)[0];
          })
          .attr("cy", function (d) {
            return projection(d.geometry.coordinates)[1];
          })
          .attr("r", 1)
          .attr("stroke-width", 1)
          .attr("fill", "red");
  
      })
      .catch((error) => console.error("Could not load GeoJSON:", error));
  });
</script>
