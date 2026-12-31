# Ananay Chaudhry | Portfolio

A personal engineering portfolio with dark and light themes, selected projects, work experience, credentials, and a Web3Forms contact form. Built with Next.js 16, React 19, TypeScript, and CSS. Fonts are self hosted: Bricolage Grotesque for headings and Geist for body text and labels.

## Development

Requires Node.js 20.9 or newer.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open [localhost:3000](http://localhost:3000). Set your own Web3Forms access key in `.env.local` to use the contact form locally. The page works without it; a submission will show a helpful error without clearing the visitor’s message.

```sh
npm run lint
npm run build
npm start
```

## Updating content

Edit **`app/content/portfolio.ts`**. This is the starting point for most updates:

| Export          | Content                                                                                 |
| --------------- | --------------------------------------------------------------------------------------- |
| `profile`       | Introduction, role labels, location, social links                                       |
| `flagship`      | Featured project, policy RAG capabilities, repository, technologies, evaluation results |
| `projects`      | Additional project cards                                                                |
| `experience`    | Work history and achievements                                                           |
| `skills`        | Toolkit groups                                                                          |
| `credentials`   | Certifications and scholarship                                                          |
| `contributions` | Published open source work                                                              |

### Add a project

Add an entry to `projects`. Use a unique `id` and at least one `live` or `repository` link. A new card is generated automatically.

```ts
{
  id: "my-project",
  name: "My project",
  category: "Developer tool",
  description: "What it does and the problem it solves.",
  technologies: ["Python", "FastAPI"],
  repository: "https://github.com/ZelWolf/my-project",
  live: "https://example.com",
  note: "A short result or useful detail.",
  // Optional: place a screenshot in public/projects/.
  image: {
    src: "/projects/my-project.webp",
    alt: "Describe what the screenshot shows.",
  },
}
```

Cards without an image receive a simple typographic cover. The three existing projects have custom covers in `ProjectVisual` in `app/page.tsx`.

### Add an open source contribution

The section and navigation link stay hidden until `contributions` contains an entry. Add only published work with a real URL:

```ts
{
  title: "Describe the contribution",
  repository: "owner/repository",
  href: "https://github.com/owner/repository/pull/123",
  summary: "Explain what changed and why.",
  date: "January 2027",
  type: "Pull request", // or "Issue" or "Documentation"
}
```

### Add a credential

Add an entry to `credentials`. `featured: true` places it in the highlighted row. An optional `href` links to a verification page or certificate. Supported issuer marks are `microsoft`, `aws`, `astronomer`, `google`, and `datacamp`. Both Astronomer credentials use the same official logo asset.

## Contact form

The form lives at **[ananay.me/contact](https://ananay.me/contact)**. The homepage and navigation link to this dedicated page. Its layout and metadata are in `app/contact/page.tsx`; the shared form implementation remains in `app/components/contact-form.tsx`.

Set `CONTACT_FORM_KEY` in Vercel for the deployment environments that should accept submissions. The name matches the existing setting; no `NEXT_PUBLIC_` prefix is required. Redeploy after changing Vercel environment settings.

The browser requests the form configuration from `/api/contact/config` when someone submits, then sends the form directly to Web3Forms. The route reads the environment setting at request time and uses `Cache-Control: no-store`. The key is never committed or placed in a build time client constant.

Web3Forms access keys are **public form identifiers**, not secret API credentials. The key is visible to the submitting browser by design. Web3Forms recommends browser submissions; server proxies require a paid plan and server IP configuration. See the [API reference](https://docs.web3forms.com/getting-started/api-reference) and [access key FAQ](https://docs.web3forms.com/getting-started/faq).

The form includes native validation, length limits, a honeypot, duplicate submission prevention, request timeouts, success feedback, and retry handling. Failed submissions preserve the form fields. Contact tests should intercept the Web3Forms endpoint to avoid sending unsolicited test email.

## Interface files

- `app/page.tsx`: page layout, project covers, reusable section and card markup.
- `app/globals.css`: theme tokens, responsive layouts, and motion preferences.
- `app/components/theme-toggle.tsx`: persisted theme preference and system theme handling.
- `app/components/interactive.tsx`: navigation, mobile menu, and scroll reveals.
- `app/components/gateway-workbench.tsx`: Sentinel scenarios, inspection stages, and JSON output.
- `app/components/contact-form.tsx`: contact form interaction and delivery feedback.
- `app/components/brand-logo.tsx`: consistent credential issuer marks.
- `app/layout.tsx`: local fonts, metadata, and theme initialization before paint.

Sentinel’s walkthrough runs preset examples locally. It does not scan arbitrary prompts or make model calls. Its reported metrics come from the project evaluation suite. No open source contribution claims are shown until entries are added.

## Project references

- [Sentinel AI Trust Gateway](https://github.com/ZelWolf/ai-trust-gateway)
- [ZelTrail live site](https://zeltrailfocus.vercel.app/) and [repository](https://github.com/ZelWolf/zeltrailfocus)
- [SentimentScope](https://github.com/ZelWolf/movie_sentiment_analysis)
- [ZelWolf tools](https://zelwolf.com)

The ZelTrail illustration is from its live site. Font licenses are included in `app/fonts/`.
