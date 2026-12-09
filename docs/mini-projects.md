# Mini-project showcase — maintainer notes

These instructions are for maintaining the portfolio. This file is not rendered as a section on the website.

## Where screenshots go

Put mini-project screenshots in:

`public/images/projects/mini-projects/`

Use PNG only. The filename must match the mini-project's displayed `name` exactly, followed by `.png`:

- `Photo Booth.png`
- `Flixly.png`
- `Weather Buddy.png`

The showcase loads each image automatically from:

`/images/projects/mini-projects/<name>.png`

For example, the Photo Booth card loads `/images/projects/mini-projects/Photo Booth.png`.

If an image has not been uploaded yet, the existing colored initials artwork remains visible. Uploading the PNG later does not require another code change.

## How to add another mini-project

1. Open `src/App.jsx`.
2. Find the `miniProjects` array (search for `const miniProjects = [`).
3. Add one object to that array. Keep the same fields:

```js
{
  name: "New Project",
  kind: "PROJECT TYPE / CATEGORY",
  copy: "A short, accurate description of what the project does.",
  mark: "NP",
  tone: "photo"
}
```

4. Set `name` to the exact title you want displayed. The image filename must be that exact title plus `.png`, for example `New Project.png`.
5. Upload the PNG to `public/images/projects/mini-projects/`.
6. Commit/push both the code change and image.

## Field notes

- `name`: visible project title and image filename stem. Keep it unique.
- `kind`: short category label shown above the title.
- `copy`: concise, factual project description.
- `mark`: 1–3 character fallback artwork if the screenshot is missing.
- `tone`: existing visual fallback class, such as `photo`, `flix`, or `weather`.

Do not add image extensions to the `name` field. The component appends `.png` automatically.

## Current mini-projects

- Photo Booth
- Flixly
- Weather Buddy
