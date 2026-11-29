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

    const svg = select("#map-layers");
    const geoGenerator = geoPath(projection);
    const groups = [
      {
        className: "land_visible_built",
        features: features.filter(
          (feature) =>
            feature.properties.status !== "Planned" &&
            feature.properties.status !== "Under Construction",
        ),
      },
      {
        className: "land_visible_planned",
        features: features.filter(
          (feature) => feature.properties.status === "Planned",
        ),
      },
      {
        className: "land_visible_planned",
        features: features.filter(
          (feature) => feature.properties.status === "Under Construction",
        ),
      },
    ].filter((group) => group.features.length > 0);

    svg
      .selectAll("path.land_visible")
      .data(
        groups.map((group) => ({
          type: "FeatureCollection",
          features: group.features,
          className: group.className,
        })),
      )
      .join("path")
      .attr("class", (group) => `land_visible ${group.className}`)
      .attr("d", geoGenerator)
      .attr("fill", "none");

    return () => {
      svg.selectAll("path.land_visible").remove();
    };
  });
</script>
