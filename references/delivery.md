# Delivery

## Preview locally

Work in a separate draft folder outside the skill. Start with the latest approved content. Keep a baseline of the target revision and the exact files shown to the user. For a preview-only request, avoid even remote staging. Prefer local rendering for unpublished text.

From the skill directory, run the optional offline checker with Python 3.9 or later.

```sh
python scripts/check_profile.py path/to/draft
python scripts/check_profile.py path/to/draft --zip path/to/review.zip
python scripts/check_profile.py path/to/staging --compare path/to/review.zip
```

The archive contains README.md and directly referenced local images. Add `--notice assets/LICENSE.txt` to both --zip and --compare when distributing third-party artwork with a local license. Repeat for each notice. Inspect other linked files separately. Do not include source exports, unrelated assets or credentials. Comparison checks uncompressed bytes. Keep the approved archive unchanged. For a requested last-minute edit, review its diff against that archive, then compare staging with the revised snapshot. Do not regenerate the rest of the draft. The checker cannot certify identity, privacy, licensing, prose, rendering or external links.

## Publish only when requested

1. Confirm the authenticated account, target owner, profile repository, default branch and current head. A personal profile normally uses the public repository named after the account. If the repository is missing or private, do not create it or change visibility without authorization.
2. Respect the user's preferred method. For GitHub CLI, inspect the existing session with `gh api user --jq .login` and repository with `gh repo view OWNER/OWNER --json nameWithOwner,visibility,defaultBranchRef`. Reuse an existing login. Never print tokens or ask for one in chat. If authentication is blocked, explain the required local step.
3. Use a clean checkout. Compare upstream changes since preview and preserve unrelated edits, including hidden comments and automation markers. Resolve material conflicts before proceeding. Check the actual branch rules. Avoid writes to unrelated paths.
4. Stage only the intended files by explicit path. Inspect `git diff --cached --stat`, the staged README and asset hashes. Keep required third-party notices. Do not force-push. For a protected branch follow the authorized review workflow. A pull request is not a live profile.
5. Check the remote branch head and file hashes against the intended commit. A successful transfer alone does not prove that the profile page rendered. Give the profile and commit links and distinguish any display check still outstanding. On an uncertain result, inspect remote state before retrying. Do not retry denied writes blindly.
