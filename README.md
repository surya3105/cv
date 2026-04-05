# MakeoverByBeula Website

A static bridal makeup and saree styling booking website.

## Run locally

```bash
python3 -m http.server 8000
```

Open: http://localhost:8000/

## Deploy to GitHub Pages (live URL)

This repo includes a workflow at `.github/workflows/deploy.yml`.

### One-time setup
1. Push this repository to GitHub.
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, choose **GitHub Actions** as source.
4. Push to `main` (or `work`) branch.

### Get your live URL
After the workflow completes, your live site URL will be:

- `https://<your-github-username>.github.io/<repository-name>/`

For this repository name (`cv`), it will usually look like:

- `https://<your-github-username>.github.io/cv/`

## Add your real work images
Replace the placeholder gallery items in `index.html` with `<img>` tags and image files in an `images/` folder.
