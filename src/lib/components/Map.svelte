<script>
  import { geoMercator, geoPath, json } from "d3";
  import { select, selectAll } from "d3-selection";
  import { onMount } from "svelte";
  import geojsonUrl from "../data/trx_geocatalogue.geojson?url";

  let props = $props();
  let width = $derived(props.width); 
  let height = $derived(props.height); 

  onMount(() => {
    let svg = select("#chart-container");

    json(geojsonUrl)
      .then((data) => {
        console.log(data);
        let projection = geoMercator().fitSize(
          [width, height],
          data,
        );
        let geoGenerator = geoPath(projection);

        svg
          .selectAll("path")
          .data(data.features)
          .join("path")
          .attr("d", geoGenerator)
          .attr("stroke", "white")
          .attr("stroke-width", 0.3);
      })
      .catch((error) => console.error("Could not load GeoJSON:", error));
  });
</script>


