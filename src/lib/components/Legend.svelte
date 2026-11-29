<script>
  import { select } from "d3-selection";

  let { include_data_center = false, include_subplanned = false } = $props();

  const cableTypes = [
    { label: "Existing Cable", class: "legend_land_visible_built" },
    {
      label: "Planned/Under Construction - Terrestrial",
      class: "land_visible_planned",
    }
  ];

  $effect(() => {
    const legend = select("#legend");
    const spacing= 25;
    const top_padding = 30; 

    legend.selectAll("*").remove();

    const entries = legend
      .selectAll("g.legend-entry")
      .data(cableTypes)
      .join("g")
      .attr("class", "legend-entry")
      .attr(
        "transform",
        (_cableType, index) => `translate(0, ${top_padding + index * spacing})`,
      );

    entries
      .append("line")
      .attr("class", "legend-line")
      .attr("x1", 12)
      .attr("x2", 48)
      .attr("y1", 0)
      .attr("y2", 0)
      .attr("class", (cableType) => cableType.class);

    entries
      .append("text")
      .attr("class", "legend-label")
      .attr("x", 58)
      .attr("y", 4)
      .text((cableType) => cableType.label);

    if (include_subplanned) {
      const subPlannedEntry = legend
        .append("g")
        .attr("class", "legend-entry")
        .attr("transform", `translate(0, ${top_padding + 2 * spacing})`);

      subPlannedEntry
        .append("line")
        .attr("class", "legend-line")
        .attr("x1", 12)
        .attr("x2", 48)
        .attr("y1", 0)
        .attr("y2", 0)
        .attr("class", "subplanned_visible");

      subPlannedEntry
        .append("text")
        .attr("class", "legend-label")
        .attr("x", 58)
        .attr("y", 4)
        .text("Planned/Under Construction - Submarine");
    }

    if (include_data_center) {
      const dataCenterEntry = legend
        .append("g")
        .attr("class", "legend-entry")
        .attr("transform", `translate(0, ${top_padding + 3 * spacing})`);

      dataCenterEntry
        .append("circle")
        .attr("class", "datacenter")
        .attr("cx", 30)
        .attr("cy", 0)
        .attr("r", 3);

      dataCenterEntry
        .append("text")
        .attr("class", "legend-label")
        .attr("x", 58)
        .attr("y", 4)
        .text("Data Center");
    }

    return () => legend.selectAll("*").remove();
  });
</script>
