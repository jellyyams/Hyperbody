<script>
  import { geoMercator, geoPath, json } from "d3";
  import { select, selectAll } from "d3-selection";
  import { onMount } from "svelte";
  // import * as data from "../data/trx_geocatalogue"

  const geojsonPath = "../data/trx_geocatalogue.geojson";
  let geojson = {}; 

  onMount(() => {
    let svg = select("#chart-container");

    json(geojsonPath).then((data) => (geojson = data))

    console.log(geojson)

  

    const projection = geoMercator();
    let geoGenerator = geoPath(projection);


  });
</script>
