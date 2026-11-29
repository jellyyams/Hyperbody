<script>
  import { geoPath, json } from "d3";
  import { select } from "d3-selection";
  import { onMount } from "svelte";
  import submarine_url from "../data/submarine_cables.geojson?url";

  let { projection, allowHover } = $props();
  let features = $state([]);

  onMount(() => {
    json(submarine_url)
      .then((data) => {
        features = data.features;
      })
      .catch((error) => console.error("Could not load GeoJSON:", error));
  });

  $effect(() => {
    if (!projection || features.length === 0) return;

    const svg = select("#map-layers");
    const tooltip = select("#tooltip");
    const geoGenerator = geoPath(projection);

    svg
      .selectAll("path.sub_visible")
      .data(features)
      .join("path")
      .attr("class", "sub_visible")
      .attr("d", geoGenerator)
      .attr("id", (d) => d.properties.id)
      .attr("fill", "none")
      .attr("pointer-events", "none")
      .attr("stroke-width", 0.3)
      .attr("opacity", 0.5)
      .attr("stroke", "white");

    if (allowHover) {
      svg
        .selectAll("path.sub_hidden")
        .data(features)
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
            .attr("stroke-width", 1)
            .attr("opacity", 1);
        })
        .on("mousemove", function (e) {
          const mapBounds = svg.node().parentElement.getBoundingClientRect();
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
            .attr("stroke-width", 0.5)
            .attr("opacity", 0.5);
        });
    }

    return () => {
      svg.selectAll("path.sub_visible, path.sub_hidden").remove();
      tooltip.style("display", "none");
    };
  });
</script>
