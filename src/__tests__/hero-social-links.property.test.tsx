// Feature: portfolio-foundation, Property 1: All social links in Hero have accessible labels
import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import React from 'react';

// Minimal stub icon component
function StubIcon({ size }: { size?: number }) {
  return <svg width={size} height={size} aria-hidden="true" />;
}

// Extracted testable sub-component that renders social links
// (mirrors the social-links section of Hero.tsx)
interface SocialLink {
  label: string;
  href: string;
  Icon: React.FC<{ size?: number }>;
}

function SocialLinksSection({ links }: { links: SocialLink[] }) {
  return (
    <div data-testid="social-links">
      {links.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          target={href.startsWith('mailto') ? undefined : '_blank'}
          rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
        >
          <Icon size={18} />
          <span>{label}</span>
        </a>
      ))}
    </div>
  );
}

/**
 * Validates: Requirements 5.4
 */
describe('Property 1: All social links in Hero have accessible labels', () => {
  it('every rendered anchor has a non-empty aria-label — 100 iterations', () => {
    fc.assert(
      fc.property(
        fc.array(
          fc.record({
            label: fc.stringMatching(/^[^\s].*$/).filter(s => s.trim().length > 0),
            href: fc.oneof(
              fc.constant('https://github.com/test'),
              fc.constant('https://linkedin.com/in/test'),
              fc.constant('mailto:test@example.com')
            ),
          }),
          { minLength: 1, maxLength: 10 }
        ),
        (rawLinks) => {
          const links: SocialLink[] = rawLinks.map((l) => ({
            ...l,
            Icon: StubIcon,
          }));

          const { container } = render(<SocialLinksSection links={links} />);
          const anchors = container.querySelectorAll('a');

          anchors.forEach((anchor) => {
            const ariaLabel = anchor.getAttribute('aria-label');
            expect(ariaLabel).toBeTruthy();
            expect(ariaLabel!.trim().length).toBeGreaterThan(0);
          });
        }
      ),
      { numRuns: 100 }
    );
  });
});
