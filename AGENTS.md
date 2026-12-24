<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep company telephone and WhatsApp details in `src/data/contact.ts` and reuse them in UI and chatbot prompts to prevent inconsistent contact destinations.
- Keep LanguageProvider in the root shell so regular routes and error/not-found screens share the selected language.

- Keep RFQ submission validation in `src/lib/rfq-submission.ts` and privileged persistence/owner email in the server-only helper; public visitors must never read stored inquiries or private uploads.
