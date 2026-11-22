<script>
  import { geoPath, json } from "d3";
  import { select, selectAll } from "d3-selection";
  import { onMount } from "svelte";
  import submarine_url from "../data/submarine_cables.geojson?url";

  let { projection } = $props();

  onMount(() => {
    let svg = select("#chart-container");
    let tooltip = select("#tooltip");

    let mapBounds = svg.node().parentElement.getBoundingClientRect();

    json(submarine_url)
      .then((data) => {
        let geoGenerator = geoPath(projection);

        svg
          .selectAll("path.sub_visible")
          .data(data.features)
          .join("path")
          .attr("class", "sub_visible")
          .attr("d", geoGenerator)
          .attr("stroke", "white")
          .attr("id", (d) => d.properties.id)
          .attr("fill", "none")
          .attr("stroke-width", 0.3)
          .attr("pointer-events", "none");

        svg
          .selectAll("path.sub_hidden")
          .data(data.features)
          .join("path")
          .attr("class", "sub_hidden")
          .attr("d", geoGenerator)
          .attr("stroke", "white")
          .attr("fill", "none")
          .attr("opacity", 0)
          .attr("stroke-width", 3)
          .attr("pointer-events", "stroke")
          .on("mouseover", function (e, d) {
            tooltip.text(d.properties.id).style("display", "block");
            svg
              .selectAll("path.sub_visible")
              .filter(
                (visibleData) => visibleData.properties.id === d.properties.id,
              )
              .attr("stroke", "red")
              .attr("stroke-width", 1);
          })
          .on("mousemove", function (e, d) {
            tooltip
              .style("top", `${e.clientY - mapBounds.top}px`)
              .style("left", `${e.clientX - mapBounds.left}px`);
          })
          .on("mouseout", function (e, d) {
            tooltip.style("display", "none");
            svg
              .selectAll("path.sub_visible")
              .filter(
                (visibleData) => visibleData.properties.id === d.properties.id,
              )
              .attr("stroke", "white")
              .attr("stroke-width", 0.5);
          });
      })
      .catch((error) => console.error("Could not load GeoJSON:", error));
  });
</script>
