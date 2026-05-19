# TickTick Summary

TickTick Summary is a local completion-history explorer for TickTick backup exports.

The app imports a TickTick CSV backup in the browser and turns completed tasks into a
GitHub-style daily heatmap. Selecting a day shows the completed tasks behind that
date, including task titles, list metadata, completion times, and subtasks.

The app gets all information from the CSV file selected by the user. It does not use
the TickTick API, require a TickTick login, or upload the backup to a server.

## Development

The frontend app lives in `src/web/`.

```sh
cd src/web
npm install
npm run dev
```

Useful checks:

```sh
npm run test
npm run build
```
