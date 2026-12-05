# 🔄 GitHub → GitLab Mirror Setup

GitHub is now the **primary repository**. GitLab is a read-only mirror so contributors can use the GitHub workflow they already know.

- Primary: `github.com/Daniel-wambua/cyberhub`
- Mirror: `gitlab.com/richie-havoc/cyberhub`

## How it works

`.github/workflows/mirror-to-gitlab.yml` runs on every push to `main` and on tags. It pushes `main` and all tags to GitLab without force-pushing. The GitLab history is already merged as a parent of the GitHub history, so mirror pushes fast-forward through GitLab's protected `main`.

`.gitlab-ci.yml` only validates the mirror (`npm run check-links -- --no-http` + `npm run build`); it no longer mirrors README files back to GitHub.

## One-time setup

### 1. Create a GitLab token

1. Open GitLab → **Preferences** → **Access Tokens**.
2. Create a token with the `write_repository` scope.
3. Copy it once.

### 2. Add it to GitHub Actions

Fastest path with GitHub CLI:

```bash
gh secret set GITLAB_TOKEN --repo Daniel-wambua/cyberhub
# paste the token when prompted
```

Or use the web UI: **Settings → Secrets and variables → Actions → New repository secret**, name it `GITLAB_TOKEN`, and paste the token.

The workflow references `secrets.GITLAB_TOKEN`; never commit the token.

### 3. Run the mirror immediately

```bash
gh workflow run mirror-to-gitlab.yml --repo Daniel-wambua/cyberhub
gh run watch --repo Daniel-wambua/cyberhub
```

Then confirm the GitLab `main` commit matches GitHub:

```bash
git ls-remote https://github.com/Daniel-wambua/cyberhub.git refs/heads/main
git ls-remote https://gitlab.com/richie-havoc/cyberhub.git refs/heads/main
```

### Option B: GitLab pull mirroring (no GitHub secret)

If you prefer GitLab to pull from GitHub instead of GitHub pushing to GitLab:

1. Create a GitHub fine-grained token with read access to `Daniel-wambua/cyberhub`.
2. Open GitLab → `richie-havoc/cyberhub` → **Settings → Repository → Mirroring repositories**.
3. Add `https://github.com/Daniel-wambua/cyberhub.git`, direction **Pull**, authentication method **Username and password**, username `Daniel-wambua`, password = the GitHub token.
4. Save and trigger an update.

Use one mechanism, not both. The GitHub Actions workflow is already in the repo; Option B is the fallback if you do not want to store a GitLab token in GitHub.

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

**`pre-receive hook declined` / protected branch**
- GitLab protects `main`, but normal fast-forward pushes are allowed for Maintainers/Developers. The mirror no longer force-pushes. Make sure the `GITLAB_TOKEN` belongs to a user with push access to `main`. Do not force-push; if GitLab has diverged, fix it in GitHub first.

**GitLab has commits that GitHub does not**
- The mirror fails instead of overwriting them. Merge those commits into GitHub, then push again. The histories are already unified by a merge commit; do not force-push.

**GitLab is ahead of GitHub**
- The mirror fails fast because it will not overwrite GitLab-only commits. Merge them into GitHub first, then push. The histories are already unified, so a normal push will fast-forward.

**Workflow does not run on forks**
- The job is guarded with `if: github.repository == 'Daniel-wambua/cyberhub'` so forks do not push to the upstream mirror.

## Notes

- GitHub is the source of truth for code, data and issues.
- GitLab CI still validates mirrored commits.
- Do not edit files directly on GitLab; GitLab-only commits make the mirror fail until they are merged into GitHub.
