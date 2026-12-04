/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {CrossedRibbons} from './components/CrossedRibbons';
import {EligibilitySection} from './components/EligibilitySection';
import {Hero} from './components/Hero';
import {Navbar} from './components/Navbar';
import {RegistrationSection} from './components/RegistrationSection';
import {RewardsSection} from './components/RewardsSection';
import {RoundsSection} from './components/RoundsSection';
import {StatementsAndFaq} from './components/StatementsAndFaq';
import {TimelineSection} from './components/TimelineSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#ffffeb] text-[#1a1a1a]">
      <Navbar />
      <main>
        <Hero />
        <EligibilitySection />
        <RoundsSection />
        <CrossedRibbons />
        <RewardsSection />
        <TimelineSection />
        <StatementsAndFaq />
        <RegistrationSection />
      </main>
    </div>
  );
}
