# MakeoverByBeula Website

A static bridal makeup and saree styling booking website.

## Run locally

```bash
python3 -m http.server 8000
```

Open: http://localhost:8000/

## Deploy to GitHub Pages (live URL)

This repo includes an automatic deploy workflow at `.github/workflows/deploy.yml`.

### Why the earlier workflow failed
If you saw `Get Pages site failed` / `Not Found`, it means Pages was not enabled yet for the repository.

### One-time setup (fix)
1. Push this repository to GitHub.
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source = Deploy from a branch**.
4. Select branch **`gh-pages`** and folder **`/ (root)`**, then save.
5. Push to `main` (or `work`) branch to trigger deployment.

The workflow will publish static files to `gh-pages` automatically.

### Get your live URL
Your live site URL will be:

- `https://<your-github-username>.github.io/<repository-name>/`

For this repository name (`cv`), it will usually look like:

- `https://<your-github-username>.github.io/cv/`

## Add your real work images
Replace the placeholder gallery items in `index.html` with `<img>` tags and image files in an `images/` folder.
