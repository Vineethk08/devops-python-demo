
# DevOps Python Demo — GitLab CI/CD + Docker

A minimal Flask app that renders a live dashboard and ships with:
- Dockerfile (production server via Gunicorn)
- GitLab CI/CD: lint → test → build (Docker) → push (Container Registry) → manual deploy (SSH)
- VS Code config + Makefile
- Unit tests + flake8

## 0) Prereqs (macOS)
- Python 3.12+, Git, Docker Desktop, VS Code
- GitLab account & a blank project (e.g. `devops-python-demo`) with **Container Registry** enabled

Tip: Stuck in a shell "heredoc"? Press **Ctrl+C** (cancel) or **Ctrl+D** (end input).

## 1) Run locally (Python)
```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements-dev.txt
python app.py
# open http://localhost:8000
```

## 2) Run locally (Docker)
```bash
docker build -t devops-python-demo:latest .
docker run --rm -p 8000:8000 devops-python-demo:latest
# open http://localhost:8000
```

## 3) Push to GitLab
```bash
git init
git add .
git commit -m "Initial commit: Flask app + CI/CD"
git remote add origin <YOUR_GITLAB_REPO_SSH_OR_HTTPS_URL>
git branch -M main
git push -u origin main
```
Pushing triggers the pipeline automatically.

### Container Registry notes
The `build` job tags and pushes the image to your project registry:
- `latest`
- `$CI_COMMIT_SHORT_SHA`

GitLab provides `$CI_REGISTRY_USER` and `$CI_REGISTRY_PASSWORD` automatically; no extra setup needed for default runners.

## 4) Optional: one-click Deploy to a VM (via SSH)
Provision any Linux box with Docker installed and set CI/CD variables in **Settings → CI/CD → Variables**:
- `DEPLOY_HOST` (e.g., `1.2.3.4` or `mybox.example.com`)
- `DEPLOY_USER` (e.g., `ubuntu`)
- `DEPLOY_SSH_PRIVATE_KEY` (paste contents of your private key; keep it protected)

Then run the **deploy** job manually in the pipeline. It will pull your latest image and run it on port 8000.

## 5) VS Code
- Open the folder in VS Code
- Use **Run and Debug → "Python: Flask (app.py)"**

## 6) Tests & Lint
```bash
make test
make lint
```

## 7) Dashboard
Visit `http://localhost:8000` (or your server) to see a live-updating dashboard built with Chart.js. Data is synthetic from `/api/metrics`.
>>>>>>> 22e20b6 (Initial commit: Flask app + GitLab CI/CD)
