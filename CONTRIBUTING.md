# Contributing

Thanks for taking the time to contribute! 🙌 This is an open-source
**Express + TypeScript + Supabase** starter template, and improvements that keep
it **clean, minimal, and beginner-friendly** are very welcome.

## Ways to contribute

- 🐛 **Report a bug** — open an issue with steps to reproduce.
- 💡 **Suggest a feature** — open an issue describing the use case first, so we can
  agree on scope before you build it. This template aims to stay minimal, so not
  every feature belongs in core — but it might make a great example in the docs.
- 📖 **Improve the docs** — typos, clearer explanations, and better examples are
  always appreciated.
- 🔧 **Submit a fix or improvement** — see the workflow below.

## Development setup

```bash
# 1. Fork and clone your fork
git clone https://github.com/<your-username>/express-typescript-supabase-starter.git
cd express-typescript-supabase-starter

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.example .env          # then fill in the values

# 4. Run the dev server
npm run dev
```

## Pull request workflow

1. **Create a branch** off `main`:
   ```bash
   git checkout -b feat/short-description
   ```
2. **Make your change.** Keep PRs focused — one logical change per PR.
3. **Follow the architecture.** Respect the **routes → controllers → handlers**
   flow: controllers never query the DB, handlers never touch `req`/`res`. See the
   README for details.
4. **Run the checks** before pushing:
   ```bash
   npm run lint        # ESLint
   npm run format      # Prettier
   npm test            # Vitest
   npm run build       # TypeScript must compile cleanly
   ```
5. **Add or update tests** for any behavior change.
6. **Open the PR** with a clear title and description of *what* changed and *why*.
   Link any related issue.

## Commit messages

Short, imperative, present tense — e.g. `add refresh-token example`,
`fix rate limiter behind proxy`. [Conventional Commits](https://www.conventionalcommits.org/)
prefixes (`feat:`, `fix:`, `docs:`, `chore:`) are encouraged but not required.

## Code style

- **TypeScript**, no `any` unless genuinely unavoidable.
- Let **Prettier** handle formatting — don't hand-format.
- Match the existing structure and naming; new resources should mirror the
  `items` triplet (route + controller + handler + schema + migration).

## Reporting security issues

Please **do not** open a public issue for security vulnerabilities. Instead,
contact the maintainer directly via their
[GitHub profile](https://github.com/muhammed-mukthar) so it can be addressed
before disclosure.

## Code of conduct

Be respectful and constructive. We want this to be a welcoming project for
developers of all experience levels.

---

By contributing, you agree that your contributions will be licensed under the
[MIT License](LICENSE).
