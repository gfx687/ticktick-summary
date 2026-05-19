# TickTick Summary

TickTick task manager's completion history explorer, featuring GitHub-like heatmap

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

## CSV import

The app imports TickTick CSV backup exports directly in the browser. CSV contents are kept in
browser memory only and are not sent to a backend.

Expected v1 fields:

- `Title`
- `Completed Time`
- `Status`
- `List Name`
- `Tags`
- `Timezone`

TickTick backup metadata lines before the task table are supported. Rows without `Completed Time`
are skipped, and completed timestamps with timezone offsets are converted to the browser's local
date before heatmap grouping.

An anonymized sample export is available at `src/web/src/fixtures/sample-ticktick-export.csv`.
Real personal backups should stay in `.tempfiles/`, which is ignored by git.
