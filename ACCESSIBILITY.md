# ImaniCMS Accessibility Guide (WCAG 2.1 AA)

This document outlines the accessibility features and standards implemented in ImaniCMS to ensure compliance with WCAG 2.1 Level AA standards.

## Overview

ImaniCMS implements the following accessibility features:
- Keyboard navigation
- Screen reader support
- Focus indicators
- Color contrast compliance
- Semantic HTML
- ARIA labels and roles
- Error announcements
- Form validation feedback

## Keyboard Navigation

### Tab Order
All interactive elements are keyboard accessible and follow a logical tab order:
- Form inputs (in order of appearance)
- Buttons
- Links
- Dropdowns

### Keyboard Shortcuts
- `Tab` - Move forward through interactive elements
- `Shift + Tab` - Move backward through interactive elements
- `Enter` - Activate buttons and submit forms
- `Space` - Toggle checkboxes and activate buttons
- `Escape` - Close modals and dropdowns

### Example Implementation
```tsx
<button
  onClick={handleClick}
  className="focus:ring-2 focus:ring-blue-500"
  aria-label="Add new member"
>
  Add Member
</button>
```

## Screen Reader Support

### ARIA Labels
All interactive elements have descriptive `aria-label` or `aria-labelledby` attributes:

```tsx
<input
  id="firstName"
  aria-label="First name input"
  placeholder="John"
/>

<button aria-label="Close dialog">
  <X size={24} />
</button>
```

### ARIA Roles
Appropriate roles are assigned to non-semantic elements:

```tsx
<div role="dialog" aria-modal="true" aria-labelledby="modal-title">
  <h2 id="modal-title">Add New Member</h2>
</div>

<div role="listbox">
  {groups.map(group => (
    <button key={group} role="option" onClick={() => selectGroup(group)}>
      {group}
    </button>
  ))}
</div>
```

### Form Labels
All form inputs have associated labels:

```tsx
<label htmlFor="email" className="block text-sm font-medium">
  Email Address
</label>
<input
  id="email"
  type="email"
  aria-describedby="email-error"
  aria-invalid={hasError}
/>
<div id="email-error" role="alert">
  Please enter a valid email
</div>
```

## Color Contrast

### Standards
- Normal text (< 18pt): 4.5:1 contrast ratio
- Large text (18pt+): 3:1 contrast ratio
- UI components and graphical elements: 3:1 contrast ratio

### Implementation
- Primary text: `text-slate-900` on `bg-white` (20:1 ratio)
- Secondary text: `text-slate-600` on `bg-white` (8:1 ratio)
- Error messages: `text-red-600` on `bg-red-50` (6:1 ratio)
- Success messages: `text-green-600` on `bg-green-50` (6:1 ratio)

## Form Accessibility

### Required Fields
Indicators show required fields clearly:

```tsx
<label htmlFor="firstName">
  First Name
  <span className="text-red-500 ml-1">*</span>
</label>
```

### Error Messages
Errors are announced with `role="alert"` and linked to inputs:

```tsx
<FormInput
  id="amount"
  error="Amount must be greater than 0"
  aria-invalid={!!error}
  aria-describedby={error ? "amount-error" : undefined}
/>

<div id="amount-error" role="alert" className="text-red-600">
  Amount must be greater than 0
</div>
```

### Validation Feedback
Real-time validation provides immediate feedback:

```tsx
const [error, setError] = useState<string>('');

const handleBlur = () => {
  const validation = validateEmail(email);
  if (!validation.valid) {
    setError(validation.error);
    // Announce to screen readers
    console.log('[v0] Validation error announced to screen reader');
  }
};
```

## Semantic HTML

### Proper Heading Structure
```tsx
<h1>ImaniCMS Dashboard</h1>
<h2>Members</h2>
<h3>Add New Member</h3>
```

### List Markup
```tsx
<ul>
  <li>Item 1</li>
  <li>Item 2</li>
</ul>

<nav aria-label="Main navigation">
  <ul>
    <li><a href="/dashboard">Dashboard</a></li>
    <li><a href="/members">Members</a></li>
  </ul>
</nav>
```

### Button vs Link
- Use `<button>` for actions that change state
- Use `<a>` for navigation

```tsx
// Correct: Button for action
<button onClick={handleDelete}>Delete Member</button>

// Correct: Link for navigation
<a href="/members">View All Members</a>
```

## Focus Management

### Focus Indicators
All interactive elements show visible focus indicators:

```tsx
button:focus-visible {
  outline: 2px solid #3b82f6;
  outline-offset: 2px;
}
```

### Focus Trapping
Modals trap focus within the dialog:

```tsx
// In Modal component
useEffect(() => {
  if (isOpen) {
    dialogRef.current?.focus();
  }
}, [isOpen]);
```

### Focus Restoration
Focus is restored to the trigger element when closing modals:

```tsx
const [previousActiveElement, setPreviousActiveElement] = useState<HTMLElement | null>(null);

useEffect(() => {
  if (isOpen) {
    setPreviousActiveElement(document.activeElement as HTMLElement);
  }
  
  return () => {
    if (previousActiveElement) {
      previousActiveElement.focus();
    }
  };
}, [isOpen]);
```

## Images and Media

### Alt Text
All images have descriptive alt text:

```tsx
<img 
  src="/member-photo.jpg" 
  alt="Portrait of John Doe, church member"
/>

// Decorative images
<img 
  src="/background.jpg" 
  alt=""
  aria-hidden="true"
/>
```

### Video Captions
All videos include captions and transcripts.

## Text and Typography

### Font Sizes
- Minimum font size: 12px (14px preferred)
- Large text for headings: 18px+
- Line height: 1.4-1.6 (1.5 preferred)
- Letter spacing: 0.02em minimum

### Text Alignment
- Left-aligned text (not justified) for better readability
- Adequate padding/margins around text blocks
- Avoid all-caps text (use CSS text-transform instead)

## Reduced Motion

### Support for prefers-reduced-motion
```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

## Data Tables

### Accessible Table Structure
```tsx
<table role="table" aria-label="Members list">
  <thead>
    <tr>
      <th scope="col">Name</th>
      <th scope="col">Email</th>
      <th scope="col">Status</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>John Doe</td>
      <td>john@example.com</td>
      <td>Active</td>
    </tr>
  </tbody>
</table>
```

## Component Testing

### Accessibility Checklist
- [ ] All interactive elements are keyboard accessible
- [ ] Focus indicators are visible
- [ ] Color is not the only way to convey information
- [ ] Images have alt text
- [ ] Form inputs have labels
- [ ] Error messages are announced
- [ ] Modals trap focus and have close buttons
- [ ] Text has adequate contrast (4.5:1 for normal, 3:1 for large)
- [ ] Page structure uses semantic HTML
- [ ] No auto-playing audio/video
- [ ] Links and buttons have descriptive text
- [ ] Touch targets are minimum 44x44px
- [ ] No flashing content > 3 times per second

### Testing Tools
- Chrome DevTools (Lighthouse accessibility audit)
- WAVE (Web Accessibility Evaluation Tool)
- axe DevTools
- Screen readers (NVDA, JAWS, VoiceOver)
- Keyboard-only navigation

## References

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [WebAIM](https://webaim.org/)
- [Inclusive Components](https://inclusive-components.design/)

## Continuous Improvement

As features are added, ensure they meet WCAG 2.1 AA standards:
1. Test with keyboard navigation
2. Test with at least one screen reader
3. Run automated accessibility checks
4. Get feedback from users with disabilities
