# Atelier Spaces portfolio website

## Build
- Replace the placeholder at `/` with a complete, editorial interior-design studio experience, including the requested hero, six featured projects, studio story, services, process, principles, testimonials, enquiry form, contact details, and footer.
- Add dedicated projects, services, about, and contact pages, plus individual project detail pages with unique metadata and image galleries.
- Create a responsive shared navigation/footer and reusable project, service, process, and enquiry elements; use the existing semantic design tokens and accessible controls.
- Use distinct, high-quality interior photographs stored through the project asset flow. Clearly mark the studio, project stories, testimonials, and contact methods as portfolio concepts/placeholders.
- Implement client-side enquiry validation and a clear success state without sending or storing enquiries; build a replaceable WhatsApp link that does not imply a real contact number.

## Technical notes
- Keep the experience frontend-only with React, TypeScript, Tailwind v4, TanStack file routes, and existing shadcn controls.
- Use route-level metadata for every content page and responsive, optimized image loading.
- Add focused tests for the form's required field and validation rules, then verify navigation, project details, and the enquiry success state in the running preview.
