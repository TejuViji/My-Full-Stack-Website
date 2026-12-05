# Portfolio Website MVP

## Purpose

Create a small, professional portfolio that can be published quickly and used to share work with hiring managers.

This MVP focuses on accurate content and a clear mobile-friendly layout. Fancy interaction and additional features can be added in later versions.

## MVP Scope

### Page Structure

Build these sections, in this order:

1. Header and navigation
2. Hero
3. Skills
4. Experience and education
5. Projects
6. Contact
7. Footer

### Header and Navigation

- Show the owner's name or a simple wordmark.
- Provide links to the main page sections.
- Use a simple menu on mobile.
- Keep navigation visible while moving through the page or provide a reliable way to return to the top.
- The menu must be usable with touch and keyboard.

### Hero

- Display the owner's portrait photo.
- Show the owner's name.
- Show a short professional description.
- Include a prominent Download Resume button.
- Optionally include one or two approved contact or profile links.

### Skills

- Present the skills confirmed in the CV or by the owner.
- Use clear skill groups or a readable list.
- Do not invent skills that are not supported by the CV or project evidence.

### Experience and Education

Present verified experience and education in reverse chronological order.

Experience entries:

- Job title
- Employer
- Start and end dates
- One or two confirmed responsibilities or achievements

Education entries:

- Qualification or degree
- Institution
- Completion or graduation date, if included
- Relevant details only if confirmed

### Projects

Each project should include:

- Project name
- Short description
- Technologies used
- Live link, source link, or other public proof where available

Project entries must come from the CV or be confirmed separately. Do not add fictional projects or descriptions.

### Contact

- Include approved professional profile links.
- Include a public email address only if the owner has confirmed it.
- Do not display a phone number or home address.
- Keep contact links clear and easy to open.

### Footer

- Display the owner's name or wordmark.
- Include approved navigation and contact links.
- Keep it simple and compact.

## Content Requirements

The CV is the source of factual portfolio content.

Before MVP implementation:

- Replace `docs/cv.pdf` with the owner's real CV.
- Confirm the owner's full name and professional headline.
- Confirm a portrait photo.
- Confirm approved email and social or professional links.
- Confirm the resume download file.
- Confirm project names, descriptions, technologies, and links.
- Remove sample and placeholder CV content.

Do not publish:

- A phone number
- A home address
- Unconfirmed employers or roles
- Unconfirmed education
- Invented projects or achievements
- Placeholder email or profile links

## Responsive Requirements

The first version must work on:

- Mobile phones
- Tablets
- Desktop browsers

For mobile:

- Use a readable text size and line length.
- Use a simple navigation menu.
- Stack sections into a single column.
- Keep buttons and links easy to tap.
- Avoid horizontal page scrolling.
- Keep the portrait, name, description, and resume button easy to find.

For tablet and desktop:

- Use a centered page container.
- Arrange content in simple, readable columns where useful.
- Preserve clear spacing and hierarchy.

## Visual Direction

- Simple and professional
- Light theme only for MVP
- Clear typography
- Consistent spacing
- Minimal decoration
- Strong contrast
- Standard link and button states
- No custom cursor
- No theme toggle
- No complex animation

Basic content transitions between sections are not required. The page should remain fully usable with no motion.

## Accessibility

- Use semantic headings and page landmarks.
- Keep a clear heading order.
- Ensure keyboard navigation works.
- Provide visible focus states.
- Use alternative text for the portrait and project images.
- Use descriptive text for external links.
- Preserve sufficient text and button contrast.
- Use touch targets large enough for mobile use.

## Performance

- Optimize the portrait and project images.
- Keep the initial implementation lightweight.
- Avoid unnecessary libraries and third-party scripts.
- Do not add features that delay the first view.

## What Comes Later

These items are out of MVP scope:

### Version 2

- Subtle entrance animations
- Hover and click transitions
- Smooth section scrolling
- Custom cursor behavior
- Refined micro-interactions

### Version 3

- Dark mode
- Saved theme preference
- Operating-system theme detection
- Smooth theme transitions

### Much Later

- Blog or articles
- Contact form
- Case-study pages
- Testimonials
- Analytics
- Additional visual effects
- Multi-language support

## MVP Completion Checklist

The MVP is done when all of these are true:

### Content

- The real CV is placed in `docs/cv.pdf`.
- The public resume download opens a valid PDF.
- The name and professional description are accurate.
- Skills, experience, education, and projects are verified.
- Placeholder information has been removed.
- The CV phone number and home address are not displayed.
- All public contact links have been confirmed.

### Layout

- The header and section navigation work.
- The hero is clear and prominent.
- The resume download button is easy to find.
- Skills are readable.
- Experience and education are structured clearly.
- Projects are readable and include verified links.
- Contact links are easy to find.

### Responsive Use

- The page works on a phone without horizontal scrolling.
- Navigation works on mobile.
- Buttons and links are touch-friendly.
- The layout works on tablet and desktop.
- Text remains readable at all screen sizes.

### Quality

- The page loads without missing local images or broken links.
- Keyboard navigation and focus states work.
- The page has meaningful image alternative text.
- No unsupported content or invented claims remain.
- The owner has reviewed and approved the public content.
- The site can be deployed under a shareable URL.
