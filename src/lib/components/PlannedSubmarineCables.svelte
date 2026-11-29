<script>
  import { geoPath, json, group } from "d3";
  import { select } from "d3-selection";
  import { onMount } from "svelte";
  import planned_submarine_url from "../data/planned_submarine_cables.geojson?url";

  let { projection, allowHover } = $props();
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

    const cableGroups = Array.from(
      group(features, (feature) => feature.properties.cable),
      ([cable, cableFeatures]) => ({
        cable,
        featureCollection: {
          type: "FeatureCollection",
          features: cableFeatures,
        },
      }),
    );

    const geoGenerator = geoPath(projection);
    const svg = select("#map-layers");
    const tooltip = select("#tooltip");

    let paths = svg
      .selectAll("path.subplanned_visible")
      .data(cableGroups, (cableGroup) => cableGroup.cable)
      .join("path")
      .attr("class", "subplanned_visible")
      .attr("d", (cableGroup) => geoGenerator(cableGroup.featureCollection))
      .attr("id", (cableGroup) => cableGroup.cable)
      .attr("pointer-events", "stroke");

    if (allowHover) {
      paths
        .on("mouseover", function (e, d) {
          select(this).attr("class", "subplanned_hovered");
          // tooltip.style("display", "block");
          console.log(d)
          tooltip.text(d.cable).style("display", "block");
        })
        .on("mousemove", function (e, d) {
          select(this).attr("class", "subplanned_hovered");
          const mapBounds = svg.node().parentElement.getBoundingClientRect();
          tooltip
            .style("top", `${e.clientY - mapBounds.top}px`)
            .style("left", `${e.clientX - mapBounds.left}px`);
        })
        .on("mouseout", function (e, d) {
          tooltip.style("display", "none");

          select(this).attr("class", "subplanned_visible");
        });
    }

    return () => svg.selectAll("path.subplanned_visible").remove();
  });
</script>
