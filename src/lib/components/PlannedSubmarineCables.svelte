<script>
  import { geoPath, group, json } from "d3";
  import { select, selectAll } from "d3-selection";
  import { onMount } from "svelte";
  // import waterworth_url from "../data/waterworth_schematic.geojson?url";
  import planned_submarine_url from "../data/planned_submarine_cables.geojson?url";

  let { projection } = $props();

  onMount(() => {
    let svg = select("#chart-container");
    let tooltip = select("#tooltip");

    let mapBounds = svg.node().parentElement.getBoundingClientRect();

    Promise.all([json(planned_submarine_url)])
      .then(([planned_data]) => {
        let geoGenerator = geoPath(projection);
        const cables = group(planned_data.features, (d) => d.properties.cable);
        const cable_names = Array.from(cables.keys())
        console.log(cables)
        cables.forEach(function (d, i) {
          svg
            .selectAll("#" + cable_names[i])
            .data(d, x => x.segment)
            .join("path")
            .attr("class", "subplanned_visible")
            .attr("d", geoGenerator)
            .attr("id", cable_names[i])
            .attr("stroke", "red")
            .attr("fill", "none")
            .attr("stroke-width", 0.3)
            .attr("pointer-events", "none");
        });

        // svg
        //   .selectAll("path.sub_hidden")
        //   .data(data.features)
        //   .join("path")
        //   .attr("class", "sub_hidden")
        //   .attr("d", geoGenerator)
        //   .attr("stroke", "white")
        //   .attr("fill", "none")
        //   .attr("opacity", 0)
        //   .attr("stroke-width", 3)
        //   .attr("pointer-events", "stroke")
        //   .on("mouseover", function (e, d) {
        //     tooltip.text(d.properties.id).style("display", "block");
        //     svg
        //       .selectAll("path.sub_visible")
        //       .filter(
        //         (visibleData) => visibleData.properties.id === d.properties.id,
        //       )
        //       .attr("stroke", "red")
        //       .attr("stroke-width", 1);
        //   })
        //   .on("mousemove", function (e, d) {
        //     tooltip
        //       .style("top", `${e.clientY - mapBounds.top}px`)
        //       .style("left", `${e.clientX - mapBounds.left}px`);
        //   })
        //   .on("mouseout", function (e, d) {
        //     tooltip.style("display", "none");
        //     svg
        //       .selectAll("path.sub_visible")
        //       .filter(
        //         (visibleData) => visibleData.properties.id === d.properties.id,
        //       )
        //       .attr("stroke", "white")
        //       .attr("stroke-width", 0.5);
        //   });
      })
      .catch((error) => console.error("Could not load GeoJSON:", error));
  });
</script>
