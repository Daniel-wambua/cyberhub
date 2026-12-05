# 🔄 GitHub → GitLab Mirror Setup

GitHub is now the **primary repository**. GitLab is a read-only mirror so contributors can use the GitHub workflow they already know.

- Primary: `github.com/Daniel-wambua/cyberhub`
- Mirror: `gitlab.com/richie-havoc/cyberhub`

## How it works

`.github/workflows/mirror-to-gitlab.yml` runs on every push to `main` and on tags. It force-pushes `main` and all tags to GitLab.

`.gitlab-ci.yml` only validates the mirror (`npm run check-links -- --no-http` + `npm run build`); it no longer mirrors README files back to GitHub.

## One-time setup

### 1. Create a GitLab token

1. Open GitLab → **Preferences** → **Access Tokens**.
2. Create a token with the `write_repository` scope.
3. Copy it once.

### 2. Add it to GitHub Actions

1. Open the GitHub repository → **Settings** → **Secrets and variables** → **Actions**.
2. Add a repository secret named `GITLAB_TOKEN`.
3. Paste the token.

The workflow references `secrets.GITLAB_TOKEN`; never commit the token.

### 3. Point your local clone at GitHub

If your local clone still has GitLab as `origin`:

```bash
git remote rename origin gitlab
git remote add origin git@github.com:Daniel-wambua/cyberhub.git
git fetch origin
git branch --set-upstream-to=origin/main main
```

Push to GitHub from then on:

```bash
git push origin main
```

The GitHub Actions mirror pushes the same commit to GitLab automatically.

## Verify

1. Push a commit to `main` on GitHub.
2. Open **Actions → Mirror to GitLab** and confirm it is green.
3. Check `gitlab.com/richie-havoc/cyberhub` shows the new commit.

## Troubleshooting

**`remote: HTTP Basic: Access denied`**
- The `GITLAB_TOKEN` secret is missing, expired or lacks `write_repository`.

**GitLab is ahead of GitHub**
- The mirror force-pushes GitHub `main` to GitLab. If the GitLab copy has commits you need, merge them into GitHub first; otherwise they will be overwritten by design.

**Workflow does not run on forks**
- The job is guarded with `if: github.repository == 'Daniel-wambua/cyberhub'` so forks do not push to the upstream mirror.

## Notes

- GitHub is the source of truth for code, data and issues.
- GitLab CI still validates mirrored commits.
- Do not edit files directly on GitLab; changes there will be overwritten by the next mirror push.
