import {AdventureGenerator} from '@/components/adventure-generator';
import {LayoutWrapper} from '@/components/layout-wrapper';

/**
 * The main page of the application.
 * It wraps the AdventureGenerator component with the LayoutWrapper.
 *
 * @returns {JSX.Element} The rendered home page.
 */
export default function Home() {
  return (
    <LayoutWrapper>
      <AdventureGenerator />
    </LayoutWrapper>
  );
}
