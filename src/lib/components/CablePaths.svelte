<script>
  import { geoMercator, geoPath, json } from "d3";
  import { select, selectAll } from "d3-selection";
  import { onMount } from "svelte";
  import terrestrial_url from "../data/trx_geocatalogue.geojson?url";
  import submarine_url from "../data/submarine_cables.geojson?url";
  import datacenter_url from "../data/datacenters.geojson?url";

  let props = $props();
  let width = $derived(props.width);
  let height = $derived(props.height);
  let padding = 10; 

  onMount(() => {
    let svg = select("#chart-container");

    Promise.all([
      json(terrestrial_url),
      json(submarine_url),
      json(datacenter_url),
    ])
      .then(([data1, data2, data3]) => {
        console.log(data1);
        let projection = geoMercator().fitSize([(width - padding), (height - padding)], data1);
        let geoGenerator = geoPath(projection);

        svg
          .selectAll("circle")
          .data(data3.features)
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

        svg
          .selectAll("path.land")
          .data(data1.features)
          .join("path")
          .attr("d", geoGenerator)
          .attr("className", "land")
          .attr("stroke", "white")
          .attr("fill", "none")
          .attr("stroke-width", 0.3)
          .on("mouseover", function (d, e) {
            console.log(e.properties);
          });

        svg
          .selectAll("path.sub")
          .data(data2.features)
          .join("path")
          .attr("className", "sub")
          .attr("d", geoGenerator)
          .attr("stroke", "white")
          .attr("fill", "none")
          .attr("stroke-width", 0.3)
          .on("mouseover", function (d, e) {
            console.log(e.properties);
          });
      })
      .catch((error) => console.error("Could not load GeoJSON:", error));
  });
</script>
