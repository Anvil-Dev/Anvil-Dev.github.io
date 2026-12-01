# Point of Interest Type Tags

Path: `data/<namespace>/tags/point_of_interest_type/<tag_name>.json`. Multiple data packs can append to the same tag.

`values` is required: an array of registry IDs, `#`-prefixed tag references, or entry objects. Optional boolean `replace` defaults to `false`. Object entries use string `id` and optional boolean `required` (default `true`); set `false` when depending on optional mods.

## Built-in Example

```json
{
  "values": [
    {
      "id": "anvilcraft:jeweler_poi",
      "required": false
    }
  ]
}
```

[Full resource file](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/generated/resources/data/minecraft/tags/point_of_interest_type/acquirable_job_site.json)

## Tag Directory

| Tag ID | Built-in File |
| --- | --- |
| `minecraft:acquirable_job_site` | [View entries](https://github.com/Anvil-Dev/AnvilCraft/blob/72f78afaed4762c1c56ededbdb4d2608281513a3/src/generated/resources/data/minecraft/tags/point_of_interest_type/acquirable_job_site.json) |
