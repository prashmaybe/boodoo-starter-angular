# Boodoo Angular Starter - Agent Guidelines

- Use `boodoo@^1.4.7` CSS (`node_modules/boodoo/dist/css/boodoo.min.css`) configured in `angular.json`.
- Use standalone Angular components (`standalone: true`) and Angular signals.
- Wrap text in semantic elements (`<p>`, `<span>`, `<h1>`–`<h6>`, `<label>`), never raw inside `<div>`.
- Every form `<input>`, `<select>`, and `<textarea>` must include an `id` or `name`.
- Run `npm run typecheck` and `npm run build` after changes.

- **Icons**: Always use `haticons` (`<i class="hi-..." aria-hidden="true"></i>`, https://www.npmjs.com/package/haticons) instead of inline `<svg>` or other icon libraries.
